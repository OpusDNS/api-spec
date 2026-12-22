import json
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent))

import generate_transfer_pages as gen  # noqa: E402

FLOW_DETAIL = "OpusDNS transfers the domain in. Unless it is rejected, the registry completes it within the transfer time."


def step(action, entity, detail):
    return {"action": action, "executing_entity": entity, "execution_method": "automatic", "detail": detail}


def action(entity, detail):
    return {"executing_entity": entity, "detail": detail}


def row(tld, steps, *, lock=True, privacy=True, contacts="opusdns_none", flow_detail=FLOW_DETAIL, policies=None, push=False,
        holder_code=False, approver=None):
    lock_read = action("opusdns", "OpusDNS reads the transfer lock at OpenSRS.") if lock else action(None, f".{tld} has no transfer lock.")
    lock_set = action("opusdns", "OpusDNS changes the lock through the OpenSRS API.") if lock else action(None, f".{tld} has no transfer lock.")
    privacy_read = action("customer", "OpusDNS has no access to WHOIS privacy at OpenSRS yet. Check it at OpenSRS.") if privacy else action(None, f".{tld} has no privacy service.")
    privacy_set = action("customer", "OpusDNS has no access to WHOIS privacy at OpenSRS yet. Change it at OpenSRS.") if privacy else action(None, f".{tld} has no privacy service.")
    remove_contact = (
        action(None, f".{tld} requires every contact it has.")
        if contacts == "opusdns_none"
        else action("customer", "OpusDNS cannot remove a contact from a connected domain. Remove it at OpenSRS.")
    )
    actions = {
        "transfer": {
            "push_transfer_out": {**action(None, ""), "supported_by_registry": push},
            # The registry's layer: only where it rules OpusDNS out does its entity count.
            "read_auth_code": {**action("registrant" if holder_code else "opusdns", ""), "supported_by_registry": not holder_code},
            "approve_transfer_out": {**action(approver or "opusdns", ""), "supported_by_registry": approver is None},
        },
        "status": {"read_transfer_lock": lock_read, "update_transfer_lock": lock_set},
        "dns": {
            "read_nameservers": action("opusdns", "OpusDNS reads the nameservers in each sync."),
            "update_nameservers": action("opusdns", "OpusDNS changes the nameservers through the OpenSRS API."),
        },
        "contacts": {
            "read_contacts": action("opusdns", "OpusDNS reads the contacts in each sync."),
            "update_registrant": action("customer", "OpusDNS cannot change the registrant on connected domains yet. Change it at OpenSRS."),
            "update_contacts": action("customer", "OpusDNS cannot change the other contacts at OpenSRS. Change them at OpenSRS."),
            "delete_contacts": remove_contact,
        },
        "privacy": {"read_privacy": privacy_read, "update_privacy": privacy_set},
    }
    policies = {"authinfo_required": True, "authinfo_set_by_registrar": True, "transfer_ack": "both", **(policies or {})}
    policies["transfer_lock_policy"] = {"supported_by_registry": lock}
    return {"tld": tld, "actions": actions, "specification": {"transfer_policies": policies},
            "flows": {"transfer_to_opusdns": {"steps": steps, "detail": flow_detail}}}


def usual_steps(tld, *, approve="customer", privacy_step=False):
    steps = []
    if privacy_step:
        steps.append(step("update_privacy", "customer", "OpenSRS refuses to remove the lock while WHOIS privacy is on. Turn it off at OpenSRS first."))
    steps += [
        step("update_transfer_lock", "opusdns", "OpusDNS removes the transfer lock at OpenSRS."),
        step("read_auth_code", "opusdns", "OpusDNS reads the auth code at OpenSRS."),
        step("request_transfer", "opusdns", f"OpusDNS sends the transfer to the .{tld} registry."),
        step("approve_transfer_out", approve, "Approve the transfer at OpenSRS." if approve == "customer" else "OpusDNS approves the transfer at OpenSRS."),
        step("complete_transfer", "registry", f"The .{tld} registry moves the domain to OpusDNS."),
    ]
    return steps


def se_steps(tld="se"):
    return [
        step("reset_auth_code", "customer", "Get a new auth code at OpenSRS."),
        step("request_transfer", "opusdns", f"OpusDNS sends the transfer to the .{tld} registry."),
        step("complete_transfer", "registry", f"The .{tld} registry moves the domain to OpusDNS."),
    ]


TYPES = {"com": "gTLD", "net": "gTLD", "org": "gTLD", "se": "ccTLD", "nu": "ccTLD", "xx": "ccTLD", "fr": "ccTLD", "it": "ccTLD", "com.se": "ccTLD", "lv": "ccTLD"}


@pytest.fixture(autouse=True)
def knowledge_base(tmp_path, monkeypatch):
    root = tmp_path / "kb"
    root.mkdir()
    monkeypatch.setattr(gen, "KNOWLEDGE_BASE", root)
    return root


def kb_page(root, tld, registry, site, folder="cctlds"):
    (root / folder).mkdir(exist_ok=True)
    rows = (f"| Registry | {registry} |\n" if registry else "") + (f"| Registry Website | [{site}]({site}) |\n" if site else "")
    (root / folder / f"{tld}.md").write_text(f"# .{tld}\n\n| Property | Value |\n| --- | --- |\n{rows}", encoding="utf-8")


def renamed(found, name):
    """A row with another registrar's name in its sentences."""
    return json.loads(json.dumps(found).replace("OpenSRS", name))


def page(rows):
    return gen.render_registrar("opensrs", rows, TYPES)


def section(text, start, end=None):
    part = text.split(start, 1)[1]
    return part.split(end, 1)[0] if end else part


MATRIX = ("## Steps per TLD", "Until you transfer a domain")


def test_every_tld_is_on_the_registrar_page():
    text = page([row("com", usual_steps("com")), row("net", usual_steps("net")), row("org", usual_steps("org")),
                 row("se", se_steps(), lock=False)])
    assert "At most" not in text and "## The steps at most TLDs" not in text
    matrix = section(text, *MATRIX)
    assert ("This page covers every TLD with a page in the [TLD Knowledge Base](/tld-knowledge-base). Search this page for "
            "the ending of your domain, such as `.co.uk`. If it isn't listed, search for its last part, such as `.uk`. If "
            "neither is listed, it is in the first row.") in matrix
    # The largest pattern stands for every TLD the other rows don't list.
    assert ("| [Every other TLD](/transfers/patterns/unlock-auth-code-approval), such as .com, "
            ".net and .org | ✅ OpusDNS | ✅ OpusDNS | ↗️ You, at OpenSRS, optional |") in matrix
    assert ("| [.se](/transfers/patterns/auth-code-approval) "
            "| ➖ Not needed | ↗️ You, at OpenSRS: a new code | ➖ Not needed |") in matrix
    assert "some steps differ" not in matrix and "WHOIS privacy" not in matrix
    assert matrix.count("Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.") == 1


def test_an_auth_code_you_get_only_at_a_differing_tld_brings_the_auth_code_sentence():
    fr = [{**s, "executing_entity": "customer"} if s["action"] == "read_auth_code" else s for s in usual_steps("fr")]
    matrix = section(page([row("com", usual_steps("com")), row("net", usual_steps("net")),
                           row("org", usual_steps("org")), row("fr", fr)]), *MATRIX)
    main, differing = matrix.split("At these TLDs, some steps differ:")
    assert "↗️ You, at OpenSRS |" not in main and "| ↗️ You, at OpenSRS |" in differing
    assert differing.count("Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.") == 1


def test_a_differing_tld_is_listed_only_under_the_table():
    xx = [step("read_auth_code", "opusdns", "OpusDNS reads the auth code at OpenSRS."), *se_steps("xx")[1:]]
    matrix = section(page([row("com", usual_steps("com")), row("net", usual_steps("net")), row("org", usual_steps("org")),
                           row("se", se_steps(), lock=False), row("nu", se_steps("nu"), lock=False),
                           row("xx", xx, lock=False)]), *MATRIX)
    main, differing = matrix.split("At these TLDs, some steps differ:")
    assert ("| [.nu, .se](/transfers/patterns/auth-code-approval) "
            "| ➖ Not needed | ↗️ You, at OpenSRS: a new code | ➖ Not needed |") in main
    assert ".xx" not in main
    assert ("| [.xx](/transfers/patterns/auth-code-approval) "
            "| ➖ Not needed | ✅ OpusDNS | ➖ Not needed |") in differing


def test_the_first_rows_examples_leave_out_a_differing_tld():
    com = [{**s, "executing_entity": "customer"} if s["action"] == "read_auth_code" else s for s in usual_steps("com")]
    matrix = section(page([row("com", com), row("net", usual_steps("net")), row("org", usual_steps("org")),
                           row("se", se_steps(), lock=False)]), *MATRIX)
    main, differing = matrix.split("At these TLDs, some steps differ:")
    assert "| [Every other TLD](/transfers/patterns/unlock-auth-code-approval), such as .net and .org |" in main and ".com" not in main
    assert "| [.com](/transfers/patterns/unlock-auth-code-approval) |" in differing


def test_the_holder_gets_the_code_by_email_or_from_the_registry():
    def holder(tld, method, detail):
        out = []
        for s in usual_steps(tld):
            if s["action"] == "read_auth_code":
                s = {**step("read_auth_code", "registrant", detail), "execution_method": method}
            out.append(s)
        return out
    matrix = section(page([row("com", holder("com", "email", "At OpenSRS, the auth code goes only to the domain's registrant by email. Request it at OpenSRS.")),
                           row("net", usual_steps("net")), row("org", usual_steps("org")),
                           row("fr", holder("fr", "registry", "At .fr, the holder gets the auth code from the registry."))]), *MATRIX)
    assert "| 👤 The holder, by email |" in matrix
    assert "| 👤 The holder, from the registry |" in matrix
    assert matrix.count("Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.") == 1


def test_a_registrar_with_one_pattern_lists_its_tlds():
    text = page([row("com", usual_steps("com")), row("net", usual_steps("net"))])
    assert "| [.com, .net](/transfers/patterns/unlock-auth-code-approval) |" in section(text, *MATRIX)
    assert "Every other TLD" not in text
    assert "send it as `auth_code` in the transfer request" not in text


def test_the_intro_is_short_and_the_table_explains_itself():
    text = page([row("com", usual_steps("com")), row("net", usual_steps("net"))])
    intro = text.split("\n")[2]
    assert intro == ("To transfer a domain from OpenSRS, [connect](/products/connected-registrars/connect) your OpenSRS account "
                     "and [request the transfer](/products/connected-registrars/transfer-to-opusdns). Through the API, you connect the account "
                     "with `registrar` set to `OPENSRS`, using [`POST /v1/connect/registrars`](/api-reference#tag/connect/POST/v1/connect/registrars).")
    # No symbol legend: every cell says in words who acts, or that the step isn't needed.
    assert " · " not in text.split("## Steps per TLD")[0]
    assert section(text, *MATRIX).split("\n\n")[1].startswith("This page covers every TLD with a page in the")
    assert "takes the ✅ steps" not in text


def test_approval_is_optional_at_gtlds_only():
    text = page([row("com", usual_steps("com")), row("net", usual_steps("net")), row("fr", usual_steps("fr"))])
    differing = section(text, "At these TLDs, some steps differ:", "Until you transfer a domain")
    assert ("| [.fr](/transfers/patterns/unlock-auth-code-approval) "
            "| ✅ OpusDNS | ✅ OpusDNS | ↗️ You, at OpenSRS |") in differing


def test_the_privacy_step_lists_no_tld_and_is_said_under_the_matrix():
    note = "At TLDs with a WHOIS privacy service, OpenSRS refuses to remove the lock while privacy is on."
    privacy = step("update_privacy", "customer", "OpenSRS refuses to remove the lock while WHOIS privacy is on. Turn it off at OpenSRS first.")
    rows = [
        row("com", usual_steps("com", privacy_step=True)),
        row("net", usual_steps("net", privacy_step=True)),
        row("org", usual_steps("org"), privacy=False),
    ]
    matrix = section(page(rows), *MATRIX)
    # .org has no privacy service, so no privacy step: it is no exception to its pattern.
    assert "some steps differ" not in matrix and note in matrix
    # Only a listed TLD has the step: the note still says so.
    rows = [row("com", usual_steps("com")), row("net", usual_steps("net")), row("se", [se_steps()[0], privacy] + se_steps()[1:], lock=False)]
    assert note in section(page(rows), *MATRIX)


def test_tlds_with_the_same_cells_share_a_row():
    rows = [row("com", usual_steps("com")), row("net", usual_steps("net")), row("org", usual_steps("org")), row("se", se_steps(), lock=False), row("nu", se_steps("nu"), lock=False)]
    matrix = section(page(rows), *MATRIX)
    assert matrix.count(": a new code |") == 1
    shared = next(line for line in matrix.splitlines() if ": a new code |" in line)
    assert ".nu" in shared and ".se" in shared


def test_a_pushed_tld_and_a_tld_without_transfers():
    push = [
        step("update_transfer_lock", "opusdns", "OpusDNS removes the transfer lock at OpenSRS."),
        step("request_transfer", "opusdns", "OpusDNS books the domain and has it pushed. The .uk registry gets no transfer request."),
        step("push_transfer_out", "opusdns", "OpusDNS pushes the domain to its tag at OpenSRS."),
        step("complete_transfer", "registry", "The .uk registry moves the domain to OpusDNS's tag."),
    ]
    rows = [row("com", usual_steps("com")), row("net", usual_steps("net")), row("uk", push, push=True),
            row("xx", [], flow_detail=".xx has no transfers.", policies={"supported": False})]
    matrix = section(page(rows), *MATRIX)
    assert "| [.uk](/transfers/patterns/push) | ✅ OpusDNS | ➖ Not needed | ✅ OpusDNS (push) |" in matrix
    # The cell's "(push)" says it: no sentence repeats it.
    assert "instead of approved" not in matrix
    assert ".xx has no transfer at its registry. See [Transfer to OpusDNS](/transfers/overview#steps-per-tld) for what to do instead." in matrix
    assert "[.xx]" not in matrix


def test_a_step_outside_the_matrix_columns_fails_the_run():
    # .se is alone in its row, so only a comparison with the usual steps catches it.
    se = se_steps()
    se[1] = step("request_transfer", "customer", "OpusDNS sends the transfer to the .se registry.")
    with pytest.raises(SystemExit, match="add a column"):
        page([row("com", usual_steps("com")), row("net", usual_steps("net")), row("se", se, lock=False)])


def test_a_missing_registry_step_is_no_error():
    org = [s for s in usual_steps("org") if s["action"] != "complete_transfer"]
    # The registry's steps have no column, so .org stays in the first row.
    assert "some steps differ" not in page([row("com", usual_steps("com")), row("net", usual_steps("net")), row("org", org)])


def test_every_tld_of_a_row_after_the_first_is_listed():
    many = [f"x{i}" for i in range(8)]
    no_approval = {"transfer_ack": "none", "transfer_nack": "none"}
    rows = [row(t, usual_steps(t)) for t in [f"g{i}" for i in range(9)]] + [row(t, se_steps(t), lock=False, policies=no_approval) for t in many]
    matrix = section(gen.render_registrar("opensrs", rows, {**TYPES, **{t: "ccTLD" for t in many}}), *MATRIX)
    assert all(f".{t}" in matrix for t in many)
    assert "[Every other TLD]" in matrix


def test_a_registrar_without_an_answer_for_a_tld_fails_the_run(tmp_path, knowledge_base):
    for tld in ("com", "net"):
        kb_page(knowledge_base, tld, "Verisign", None, folder="gtlds")
    export_file = tmp_path / "export.json"
    export_file.write_text(json.dumps({"tld_types": TYPES, "registrars": {
        "opensrs": [row("com", usual_steps("com")), row("net", usual_steps("net"))],
        "enom": [renamed(row("com", usual_steps("com")), "eNom")]}}), encoding="utf-8")
    with pytest.raises(SystemExit, match="eNom: the export has no answer for \\['net'\\]"):
        gen.main(["--input", str(export_file), "--output", str(tmp_path / "out"), "--config", str(tmp_path / "c.json"),
                  "--tld-pages-file", str(tmp_path / "p.json"), "--managing-page", str(tmp_path / "m.md")])


def test_a_flow_without_steps_needs_a_short_reason():
    with pytest.raises(SystemExit, match="short reason"):
        page([row("com", usual_steps("com")), row("xx", [])])


def managing(rows, more=None):
    return gen.render_managing({"tld_types": TYPES, "registrars": {"opensrs": rows, **(more or {})}})


def test_managing_shows_a_group_only_where_registrars_differ():
    enom = [renamed(row(t, usual_steps(t)), "eNom") for t in ("com", "net")]
    for r in enom:
        r["actions"]["dns"]["update_nameservers"] = action("customer", "OpusDNS cannot change the nameservers at eNom. Change them at eNom.")
    text = section(managing([row("com", usual_steps("com")), row("net", usual_steps("net"))], {"enom": enom}), "## OpenSRS")
    assert [line for line in text.splitlines() if line.startswith("**")] == ["**Nameservers**"]
    assert "| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |" in text
    assert "To transfer a domain from OpenSRS, see [Transfer from OpenSRS](/transfers/registrars/opensrs)." in text


def test_a_managing_difference_is_listed_only_where_opusdns_part_changes():
    rows = [row("com", usual_steps("com")), row("net", usual_steps("net")), row("org", usual_steps("org"), contacts="customer"), row("se", se_steps(), lock=False)]
    text = section(managing(rows), "## OpenSRS")
    # .org lets the customer remove a contact where the others require all: OpusDNS does it at neither.
    assert all(".org" not in part for part in text.split("TLDs where this differs")[1:])
    # .se has no lock, which OpusDNS handles elsewhere: listed, the shared reason said once.
    assert "| ➖ No transfer lock |" in text and "See the transfer lock" not in text.split("TLDs where this differs")[1]


def test_a_reason_is_said_once_only_where_the_whole_group_shares_it():
    def no_lock(tld, entity=None):
        return action(entity, f".{tld} has no transfer lock.")

    customer = action("customer", "OpusDNS cannot change the nameservers at OpenSRS. Change them at OpenSRS.")
    rows = [row("com", usual_steps("com")), row("net", usual_steps("net")), row("org", usual_steps("org"))]
    rows += [row(tld, usual_steps(tld)) for tld in ("xa", "xb", "xc")]
    rows[3]["actions"]["status"]["update_transfer_lock"] = no_lock("xa")  # one of two actions
    rows[4]["actions"]["dns"] = {"read_nameservers": customer, "update_nameservers": customer}  # no reason
    rows[5]["actions"]["status"] = {"read_transfer_lock": no_lock("xc"), "update_transfer_lock": no_lock("xc", "registry")}  # two entities
    text = managing(rows)
    lock, nameservers = section(text, "**Transfer lock**", "**Nameservers**"), section(text, "**Nameservers**", "**Contacts**")
    assert "| .xa | ➖ Set or remove the transfer lock: no transfer lock |" in lock
    assert "| .xb | ↗️ See the nameservers<br>↗️ Change the nameservers |" in nameservers
    assert "| .xc | ➖ See the transfer lock: no transfer lock<br>⚙️ Set or remove the transfer lock: no transfer lock |" in lock


def test_an_action_opusdns_does_at_no_tld_is_the_customers_where_the_tld_allows_it():
    rows = [row("com", usual_steps("com")), row("net", usual_steps("net")), row("org", usual_steps("org"), contacts="customer")]
    # eNom differs in the contacts, so each registrar's section shows them.
    enom = [renamed(r, "eNom") for r in rows]
    for r in enom:
        r["actions"]["contacts"]["read_contacts"] = action("customer", "OpusDNS reads only the contacts' handles at eNom. Check the contacts at eNom.")
    assert ("| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at OpenSRS. "
            "Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |") in managing(rows, {"enom": enom})


def test_the_managing_page_lists_what_is_the_same_everywhere_and_a_matrix_of_the_rest():
    enom = [renamed(row(t, usual_steps(t)), "eNom") for t in ("com", "net")]
    for r in enom:
        r["actions"]["dns"]["update_nameservers"] = action("customer", "OpusDNS cannot change the nameservers at eNom. Change them at eNom.")
    text = managing([row("com", usual_steps("com")), row("net", usual_steps("net"))], {"enom": enom})
    same = section(text, "## At every registrar", "## Depends on the registrar")
    assert "- ✅ See the nameservers" in same and "- ↗️ Change the registrant" in same and "Change the nameservers" not in same
    matrix = section(text, "## Depends on the registrar", "## eNom")
    assert "| Registrar | Change the nameservers |" in matrix
    assert "| [eNom](#enom) | ↗️ |" in matrix and "| [OpenSRS](#opensrs) | ✅ |" in matrix
    assert text.index("## eNom") < text.index("## OpenSRS")
    # A change goes through the ordinary domain update, which OpusDNS passes on.
    assert ("You request a change with [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/"
            "{domain_reference}): the [transfer lock](/products/domains/manage#transfer-lock) or the nameservers, one of them "
            "per request. [Domains at another registrar](/products/domains/external-registrar) has the request, the rules, "
            "the answers and the errors.") in text


def test_the_registrar_page_links_its_section_on_the_managing_page():
    text = gen.render_registrar("realtimeregister", [renamed(row("com", usual_steps("com")), "Realtime Register")], TYPES)
    assert "## Managing a connected domain" not in text
    assert ("See [What OpusDNS can do at Realtime Register](/products/connected-registrars/registrars#realtime-register).") in text
    assert gen.anchor("CentralNic Reseller") == "centralnic-reseller" and gen.anchor("NIC Direct") == "nic-direct"


def test_knowledge_base_links_only_where_the_page_exists(tmp_path, monkeypatch):
    for folder, tld in (("cctlds", "se"), ("gtlds", "com")):
        (tmp_path / folder).mkdir()
        (tmp_path / folder / f"{tld}.md").write_text(f"# .{tld}\n", encoding="utf-8")
    monkeypatch.setattr(gen, "KNOWLEDGE_BASE", tmp_path)
    assert gen.kb_link("se", TYPES) == "[.se](/tld-knowledge-base/cctlds/se)"
    assert gen.kb_link("com", TYPES) == "[.com](/tld-knowledge-base/gtlds/com)"
    assert gen.kb_link("xx", TYPES) == ".xx"


def test_the_overview_explains_gtlds_cctlds_and_the_connected_account():
    rows = [row("com", usual_steps("com")), row("xx", [], flow_detail=".xx has no transfers.", policies={"supported": False})]
    data = {"tld_types": TYPES, "registrars": {"opensrs": rows, "enom": rows}}
    text = gen.render_overview(data, gen.registry_facts(data))
    assert "](/images/transfer-patterns/unlock-auth-code-approval.svg)" in text and "The transfer is pending at the registry." in text
    assert "## ccTLDs" in text and "## With a connected account" in text
    assert ("Your current registrar must notify the domain's holder of the transfer within 24 hours "
            "([section I.A.3.4](https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en#I.A.3.4))") in text
    assert '<scalar-callout type="warning">\n**Some steps stay with you' in text
    assert '<a href="#your-registrar">page for your registrar</a>' in text and "## Your registrar" in text
    assert "Not every step has been tested with a real domain at every registrar yet." in text
    assert "- [eNom](/transfers/registrars/enom)" in text and "- [OpenSRS](/transfers/registrars/opensrs)" in text
    assert "## Steps per TLD" in text and "Most TLDs (1), such as .com, use the [standard transfer](/transfers/patterns/unlock-auth-code-approval)" in text
    assert "These TLDs differ" not in text
    assert ".xx has no transfer at its registry. To transfer such a domain to OpusDNS, contact [OpusDNS support](https://support.opusdns.com/)." in text
    assert "ISNIC" not in text
    assert ";" not in text


@pytest.mark.parametrize(
    "where",
    ["step", "action", "flow"],
)
def test_a_sentence_without_published_wording_fails_the_run(where):
    rows = [row("com", usual_steps("com"))]
    if where == "step":
        rows[0]["flows"]["transfer_to_opusdns"]["steps"][0]["detail"] = "The unlock endpoint answered."
    elif where == "action":
        rows[0]["actions"]["dns"]["update_nameservers"]["detail"] = "Something internal happened."
    else:
        rows[0]["flows"]["transfer_to_opusdns"]["detail"] = "A new flow sentence."
    with pytest.raises(SystemExit, match="add it to"):
        managing(rows) if where == "action" else page(rows)


def test_main_skips_excluded_registrars_and_reports_stale_pages(tmp_path, knowledge_base):
    kb_page(knowledge_base, "com", "Verisign", None, folder="gtlds")
    kb_page(knowledge_base, "xx", "XX Registry", None)
    is_row = row("xx", [], flow_detail=".xx has no transfers.", policies={"supported": False})
    export = {"tld_types": {"com": "gTLD", "xx": "ccTLD"},
              "registrars": {"opensrs": [row("com", usual_steps("com")), is_row], "opusdns": [row("com", usual_steps("com"))]}}
    source = tmp_path / "export.json"
    source.write_text(json.dumps(export), encoding="utf-8")
    config = tmp_path / "scalar.config.json"
    config.write_text(json.dumps({"navigation": {"tabs": [{"to": "/tld-knowledge-base"}], "routes": {}}}, indent=2) + "\n", encoding="utf-8")
    out = tmp_path / "transfers"
    pages = tmp_path / "pages.json"
    swimlanes = tmp_path / "swimlanes"
    args = ["--input", str(source), "--output", str(out), "--config", str(config), "--tld-pages-file", str(pages),
            "--managing-page", str(tmp_path / "managing.md"), "--swimlanes", str(swimlanes)]
    gen.main(args)
    assert sorted(str(p.relative_to(out)) for p in out.rglob("*.md")) == [
        "index.md", "patterns/unlock-auth-code-approval.md", "registrars/opensrs.md"]
    assert json.loads(pages.read_text(encoding="utf-8")) == {"com": {"title": "Unlock, auth code and approval", "path": "/transfers/patterns/unlock-auth-code-approval"}}
    assert sorted(p.name for p in swimlanes.glob("*.svg")) == ["unlock-auth-code-approval.svg"]
    (swimlanes / "gone.svg").write_text("<svg/>\n", encoding="utf-8")
    with pytest.raises(SystemExit, match="gone.svg"):
        gen.main(args)
    (swimlanes / "gone.svg").rename(tmp_path / "gone.svg")
    (out / "registrars" / "gone.md").write_text("old\n", encoding="utf-8")
    with pytest.raises(SystemExit, match="registrars/gone.md"):
        gen.main(args)


def test_config_gets_the_tab_after_tld_info_and_is_idempotent(tmp_path):
    config = {
        "navigation": {
            "tabs": [{"title": "Guides", "to": "/"}, {"title": "TLD Info", "to": "/tld-knowledge-base"}, {"title": "Changelog", "to": "/changelog"}],
            "routes": {"/": {"type": "group"}},
        }
    }
    path = tmp_path / "scalar.config.json"
    path.write_text(json.dumps(config, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    patterns = [gen.PATTERNS[("registrar", "registrar", True)], gen.PATTERNS["push"]]
    assert gen.update_config(path, ["opensrs", "enom"], patterns) is True
    written = json.loads(path.read_text(encoding="utf-8"))
    assert [tab["title"] for tab in written["navigation"]["tabs"]] == ["Guides", "TLD Info", "Transfers", "Changelog"]
    children = written["navigation"]["routes"]["/transfers"]["children"]
    assert list(children) == ["/overview", "/patterns", "/registrars"]
    by_pattern = children["/patterns"]["children"]
    assert list(by_pattern) == ["/unlock-auth-code-approval", "/push"]
    assert by_pattern["/unlock-auth-code-approval"] == {"type": "page", "title": "Unlock, auth code and approval",
                                                        "filepath": "content/transfers/patterns/unlock-auth-code-approval.md", "showInSidebar": True}
    assert list(children["/registrars"]["children"]) == ["/enom", "/opensrs"]
    assert gen.update_config(path, ["opensrs", "enom"], patterns) is False


# --- transfer patterns -------------------------------------------------------


def export(*rows_per_registrar):
    return {"tld_types": TYPES, "registrars": {key: rows for key, rows in zip(("opensrs", "enom"), rows_per_registrar)}}


def test_registrars_must_agree_on_the_registrys_side():
    data = export([row("com", usual_steps("com"))], [row("com", usual_steps("com"), policies={"transfer_ack": "none"})])
    with pytest.raises(SystemExit, match="disagree"):
        gen.registry_facts(data)


def test_a_pattern_without_wording_fails_the_run():
    data = export([row("com", usual_steps("com"), policies={"authinfo_required": False, "transfer_ack": "none", "transfer_nack": "none"})])
    with pytest.raises(SystemExit, match="add it to PATTERNS"):
        gen.registry_facts(data)


def test_patterns_come_most_common_first_and_push_wins_over_the_auth_code():
    no_approval = {"transfer_ack": "none", "transfer_nack": "none"}
    rows = [row("com", usual_steps("com")), row("net", usual_steps("net")), row("se", se_steps(), lock=False, policies=no_approval),
            row("xx", [], push=True), row("zz", [], flow_detail=".zz has no transfers.", policies={"supported": False})]
    facts = gen.registry_facts(export(rows))
    assert [(p.slug, tlds) for p, tlds in gen.ordered_patterns(facts)] == [("unlock-auth-code-approval", ["com", "net"]), ("auth-code", ["se"]), ("push", ["xx"])]
    assert facts["zz"].key is None


@pytest.mark.parametrize(("ack", "nack", "approval"), [("none", "none", None), (None, None, None), ("none", "registrar", None),
                                                     ("registrar", "none", "no-veto"), ("both", "both", "registrar"),
                                                     ("registrant", "none", "holder")])
def test_only_an_approval_counts_and_the_key_says_whose(ack, nack, approval):
    policies = {"transfer_ack": ack, "transfer_nack": nack}
    assert gen.pattern_key(row("xx", usual_steps("xx"), policies=policies)) == ("registrar", approval, True)


def test_the_key_takes_the_holder_and_the_admin_contact_from_the_registrys_layer():
    # .be/.gr/.ro: only the holder gets the code; .lu: the admin contact approves.
    assert gen.pattern_key(row("xx", usual_steps("xx"), holder_code=True, policies={"transfer_ack": "none"})) == ("holder", None, True)
    lu = row("xx", [], lock=False, approver="admin_contact", policies={"authinfo_required": False, "transfer_ack": "registrant"})
    assert gen.pattern_key(lu) == ("none", "admin", False)


def test_a_code_the_registry_sets_is_got_from_the_registrar_too():
    # You get it from your current registrar either way, so the steps are the same.
    registry_sets = row("xx", usual_steps("xx"), policies={"authinfo_set_by_registrar": False})
    assert gen.pattern_key(registry_sets) == gen.pattern_key(row("xx", usual_steps("xx"))) == ("registrar", "registrar", True)


def test_the_pattern_steps_of_the_holders_code_and_of_no_approval():
    assert gen.pattern_steps(("holder", None, True), True, False) == [
        "Remove the transfer lock at your current registrar.",
        "The domain's holder gets the auth code from the registry.",
        "OpusDNS requests the transfer at the registry with the auth code.",
        "The registry completes the transfer without an approval."]
    assert gen.pattern_steps(("none", "admin", False), False, False)[0] == "OpusDNS requests the transfer at the registry."


def test_the_lock_splits_patterns_and_a_pattern_page_shows_the_registrys_side_only(knowledge_base):
    kb_page(knowledge_base, "it", "Registro .it", "https://www.nic.it")
    it_rules = {"authinfo_required": True, "transfer_ack": "registrar", "transfer_nack": "none"}
    rows = [row("com", usual_steps("com")), row("it", usual_steps("it")[1:], lock=False, policies=it_rules),
            row("lv", usual_steps("lv")[1:], lock=False)]
    data = export(rows, rows)
    facts = gen.registry_facts(data)
    assert [(p.slug, tlds) for p, tlds in gen.ordered_patterns(facts)] == [("unlock-auth-code-approval", ["com"]), ("auth-code-waiting-period", ["it"]),
                                                                              ("auth-code-approval", ["lv"])]
    # NIC.LV: the losing registrar approves or denies, and no answer completes the transfer after five days.
    lv = gen.render_pattern(*gen.ordered_patterns(facts)[2], data, facts)
    assert ("Your current registrar can approve or deny the transfer. Without an answer, the registry completes it after "
            "five days. There is no transfer lock to remove.") in lv
    assert ("3. Your current registrar can approve or deny the transfer. Some registrars ask the domain's holder by email "
            "first.\n4. Without an answer, the registry completes the transfer after five days.") in lv and "At gTLDs" not in lv
    pattern, tlds = gen.ordered_patterns(facts)[1]
    text = gen.render_pattern(pattern, tlds, data, facts)
    # Registro .it's rules: a veto only on a notice from the authorities, and the registry approves after one day.
    assert ("Your current registrar can approve the transfer. Without an answer, the registry completes it after one day. "
            "Your current registrar can deny it only on a notice from the authorities about the domain. There is no transfer "
            "lock to remove.") in text
    assert ("3. Your current registrar can approve the transfer. Some registrars ask the domain's holder by email first.\n"
            "4. Without an answer, the registry completes the transfer after one day. Your current registrar can deny it only "
            "on a notice from the authorities about the domain.") in text
    assert "Remove the transfer lock" not in text and "| Registrar |" not in text and "or deny" not in text
    assert "With a connected account, OpusDNS takes some of these steps for you. Which ones depends on your registrar." in text
    assert "## TLD\n" in text and "The TLD's page in the TLD Knowledge Base has its transfer rules" in text
    assert "At gTLDs" not in text  # only ccTLDs here
    assert "## Registry\n\nWho runs the registry of this TLD:\n\n- [Registro .it](https://www.nic.it): [.it]" in text


def test_registries_show_once_each_by_size_then_name_with_their_usual_website(knowledge_base):
    pages = [("aa", "Alpha", "https://other.example"), ("ab", "Alpha", "https://a.example"), ("ac", "Alpha", "https://a.example"),
             ("dd", "beta", None), ("ee", "Delta", None), *[(f"g{i}", "Gamma", "https://g.example") for i in range(7)]]
    for tld, registry, site in pages:
        kb_page(knowledge_base, tld, registry, site)
    types = {tld: "ccTLD" for tld, _, _ in pages}
    types["zz"] = "ccTLD"  # no Knowledge Base page, so no registry to name
    data = {"tld_types": types, "registrars": {"opensrs": [row(t, usual_steps(t)) for t in types]}}
    facts = gen.registry_facts(data)
    pattern, tlds = gen.ordered_patterns(facts)[0]
    assert "zz" in tlds and ".zz" not in section(gen.render_pattern(pattern, tlds, data, facts), "## Registries")
    registries = [line for line in section(gen.render_pattern(pattern, tlds, data, facts), "## Registries").splitlines() if line.startswith("- ")]
    assert [line.split("]")[0].split(":")[0] for line in registries] == ["- [Gamma", "- [Alpha", "- beta", "- Delta"]
    # A list is cut only where that saves more than one name.
    assert registries[0].endswith("[.g4](/tld-knowledge-base/cctlds/g4) and 2 more")
    assert registries[1].startswith("- [Alpha](https://a.example): [.aa]")


def test_a_knowledge_base_page_without_its_registry_fails_the_run(knowledge_base):
    kb_page(knowledge_base, "aa", None, None)
    with pytest.raises(SystemExit, match="names no registry"):
        gen.registry_of("aa", {"aa": "ccTLD"})


def test_a_pattern_page_where_every_tld_has_a_lock_names_many_gtlds_by_example():
    tlds = [f"g{i}" for i in range(21)]
    rows = [row(t, usual_steps(t)) for t in ["com", "net", "org", *tlds]]
    gen_types = {**TYPES, **{t: "gTLD" for t in tlds}}
    data = {"tld_types": gen_types, "registrars": {"opensrs": rows}}
    facts = gen.registry_facts(data)
    pattern, found = gen.ordered_patterns(facts)[0]
    text = gen.render_pattern(pattern, found, data, facts)
    assert "1. Remove the transfer lock at your current registrar.\n" in text
    assert "24 gTLDs, such as .com, .net and .org." in text


def uk_push_rows(push=True):
    steps = [step("update_transfer_lock", "opusdns", "OpusDNS removes the transfer lock at OpenSRS."),
             step("request_transfer", "opusdns", "OpusDNS books the domain and has it pushed. The .uk registry gets no transfer request."),
             step("push_transfer_out", "opusdns", "OpusDNS pushes the domain to its tag at OpenSRS."),
             step("complete_transfer", "registry", "The .uk registry moves the domain to OpusDNS's tag.")]
    return [row("com", usual_steps("com")), row("uk", steps if push else usual_steps("uk"), push=push)]


def test_an_announced_registry_change_shows_until_the_export_has_it():
    data = export(uk_push_rows())
    facts = gen.registry_facts(data)
    pattern, tlds = next((p, t) for p, t in gen.ordered_patterns(facts) if p.slug == "push")
    pattern_page = gen.render_pattern(pattern, tlds, data, facts)
    assert '<scalar-callout type="info">\n.uk: From 11 May 2027, Nominet replaces the push with an auth code.' in pattern_page
    assert '<a href="https://registrars.nominet.uk/registry/dot-uk/faq/">Nominet\'s FAQ</a>.\n</scalar-callout>' in pattern_page
    with pytest.raises(SystemExit, match="remove it from UPCOMING"):
        gen.registry_facts(export(uk_push_rows(push=False)))


@pytest.mark.parametrize(("reason", "count", "expected"), [
    ("no transfers", 1, "[.a] has no transfer at its registry."),
    ("no transfers", 2, "[.a] have no transfer at their registries."),
    ("only on paper", 1, "Only on paper at [.a]."),
])
def test_a_tld_without_transfers_says_so_in_plain_words(reason, count, expected):
    assert gen.no_transfer_line(reason, "[.a]", count) == expected


@pytest.mark.parametrize(
    "key, lock, duration, cells",
    [
        (("registrar", None, True), True, "At once", "Unlock the domain and get the auth code | No | None"),
        (("holder", None, True), True, "At once", "Unlock the domain and have the holder get the auth code from the registry | No | None"),
        (gen.LV_KEY, False, "5 days", "Get the auth code | No, but your current registrar can deny it | Up to 5 days"),
        (("none", "admin", False), False, "12 days", "Nothing | Yes, by the admin contact | Up to 12 days"),
        ("push", True, "At once", "Unlock the domain | No, your current registrar pushes the domain to OpusDNS's tag | None"),
    ],
)
def test_the_overview_sums_up_the_steps_of_a_differing_tld(knowledge_base, key, lock, duration, cells):
    (knowledge_base / "cctlds").mkdir()
    (knowledge_base / "cctlds" / "xx.md").write_text(f"| Transfer Duration | {duration} |\n", encoding="utf-8")
    facts = {"com": gen.RegistrySide(gen.GTLD_KEY, True), "xx": gen.RegistrySide(key, lock)}
    assert f"| [.xx](/transfers/patterns/{gen.PATTERNS[key].slug}) | {cells} |" in gen.steps_per_tld(facts, TYPES)


def test_the_tlds_of_a_row_must_share_their_waiting_period(knowledge_base):
    (knowledge_base / "cctlds").mkdir()
    for tld, duration in (("xx", "5 days"), ("se", "At once")):
        (knowledge_base / "cctlds" / f"{tld}.md").write_text(f"| Transfer Duration | {duration} |\n", encoding="utf-8")
    with pytest.raises(SystemExit, match="no common transfer duration"):
        gen.waiting_period(["se", "xx"], TYPES)


def test_a_page_is_titled_by_its_tlds():
    assert gen.tlds_title("push", ["uk"]) == ".uk"
    assert gen.tlds_title("push", ["ca", "gg", "je", "sk"]) == ".ca, .gg, .je and .sk"
    assert gen.tlds_title("push", ["at", "ch", "de", "eu", "nl"]) == ".de, .nl, .eu and 2 more"


def test_who_approves_gives_each_pattern_its_own_page():
    def no_code(tld, entity, detail, ack, approver=None):
        return row(tld, [step("request_transfer", "opusdns", f"OpusDNS sends the transfer to the .{tld} registry."),
                         step("approve_transfer_out", entity, detail),
                         step("complete_transfer", "registry", f"The .{tld} registry moves the domain to OpusDNS.")],
                   lock=False, approver=approver, policies={"authinfo_required": False, "transfer_ack": ack})
    lu = no_code("lu", "admin_contact", "The administrative contact of the .lu domain approves the transfer.", "registrant", "admin_contact")
    pl = no_code("pl", "registrant", "The holder of the .pl domain approves the transfer.", "registrant", "registrant")
    pl["specification"]["transfer_policies"]["authinfo_required"] = True
    za = no_code("co.za", "customer", "Approve the transfer at OpenSRS.", "both")
    data = export([lu, pl, za])
    facts = gen.registry_facts(data)
    pages = {p.slug: gen.render_pattern(p, tlds, data, facts) for p, tlds in gen.ordered_patterns(facts)}
    assert {facts[t].key for t in ("lu", "pl", "co.za")} == {("none", "admin", False), ("registrar", "holder", False), ("none", "vote", False)}
    assert "The domain's holder approves the transfer through a link the registry emails." in pages["auth-code-holder-approval"]
    assert "The domain's admin contact approves the transfer through a link the registry emails." in pages["no-auth-code-admin-approval"]
    assert pages["no-auth-code-admin-approval"].startswith("# Transfer .lu to OpusDNS\n\nThis TLD needs no auth code.")
    # ZARC: the holder's yes completes it at once, the registrar's alone after five days, no answer rejects it.
    assert ("2. The registry emails the domain's holder, who can approve the transfer. Your current registrar can approve it too.\n"
            "3. If the holder approves, the registry transfers the domain at once. If only your current registrar approves, "
            "the registry transfers it after five days. Without an approval, the registry rejects the transfer after five days.") in pages["no-auth-code-approval"]
    assert "depending on the TLD" not in "".join(pages.values()) and "confirms" not in "".join(pages.values())


def test_a_tld_that_joins_or_leaves_a_worded_pattern_fails_the_run():
    vote = row("xx", [], lock=False, policies={"authinfo_required": False, "transfer_ack": "both"})
    za_with_a_code = row("co.za", [], lock=False, policies={"authinfo_required": True, "transfer_ack": "both"})
    it_with_a_lock = row("it", [], policies={"authinfo_required": True, "transfer_ack": "both"})
    like_lv = row("xx", [], lock=False, policies={"authinfo_required": True, "transfer_ack": "both"})
    for rows in ([vote], [za_with_a_code], [it_with_a_lock], [like_lv]):
        with pytest.raises(SystemExit, match="word their rules in WORDED_FOR"):
            gen.registry_facts(export(rows))


def test_a_pattern_row_takes_the_cells_most_of_its_tlds_have():
    # .aa sorts first but is the exception: the row must not take its cells.
    aa = usual_steps("aa")
    aa[3] = step("approve_transfer_out", "opusdns", "OpusDNS approves the transfer at OpenSRS.")
    text = page([row("aa", aa), row("com", usual_steps("com")), row("net", usual_steps("net"))])
    assert "| ✅ OpusDNS | ✅ OpusDNS | ↗️ You, at OpenSRS, optional |" in section(text, *MATRIX).split("some steps differ")[0]
    assert "| [.aa](/transfers/patterns/unlock-auth-code-approval) | ✅ OpusDNS | ✅ OpusDNS | ✅ OpusDNS |" in section(text, *MATRIX)


def test_a_gtld_says_the_registry_completes_after_five_days():
    data = export([row("com", usual_steps("com")), row("net", usual_steps("net"))])
    facts = gen.registry_facts(data)
    text = gen.render_pattern(*gen.ordered_patterns(facts)[0], data, facts)
    # ICANN Transfer Policy I.A.3.1, I.A.3.4 and I.A.6.2.
    assert ("At gTLDs, it must notify the domain's holder of the transfer within 24 hours. Without an answer, a gTLD "
            "registry completes the transfer after five days.") in text and "At other TLDs" not in text
    # A ccTLD on the page brings the other TLDs' holder email.
    data = export([row("com", usual_steps("com")), row("xx", usual_steps("xx"))])
    facts = gen.registry_facts(data)
    text = gen.render_pattern(*gen.ordered_patterns(facts)[0], data, facts)
    assert "after five days. At other TLDs, some registrars ask the holder by email." in text


def test_the_push_pattern_says_to_unlock_first():
    data = export([row("com", usual_steps("com")), row("xx", [], push=True)])
    facts = gen.registry_facts(data)
    pattern, tlds = next((p, t) for p, t in gen.ordered_patterns(facts) if p.slug == "push")
    assert "There is no auth code and no approval. Remove the transfer lock at your current registrar first." in \
        gen.render_pattern(pattern, tlds, data, facts)


def test_a_null_lock_policy_reads_as_no_lock():
    xx = row("xx", usual_steps("xx"))
    xx["specification"]["transfer_policies"]["transfer_lock_policy"] = None
    assert gen.pattern_key(xx) == ("registrar", "registrar", False)
    assert gen.registry_side(xx).lock is False


def test_a_holders_step_outside_the_matrix_fails_the_run_too():
    se = se_steps()
    se.insert(2, step("approve_transfer_out", "registrant", "The holder of the .se domain approves the transfer.")
              | {"action": "request_transfer"})
    with pytest.raises(SystemExit, match="add a column"):
        page([row("com", usual_steps("com")), row("net", usual_steps("net")), row("se", se, lock=False)])


def test_a_differing_tld_names_its_own_pattern():
    no_approval = {"transfer_ack": "none", "transfer_nack": "none"}
    rows = [row("com", usual_steps("com")), row("net", usual_steps("net")),
            row("se", se_steps(), lock=False, policies=no_approval), row("nu", se_steps("nu"), lock=False, policies=no_approval),
            row("fr", usual_steps("fr")[1:], lock=False, policies=no_approval)]
    rows[4]["flows"]["transfer_to_opusdns"]["steps"] = [step("read_auth_code", "opusdns", "OpusDNS reads the auth code at OpenSRS.")] + se_steps("fr")[1:]
    differing = section(page(rows), "At these TLDs, some steps differ:", "Until you transfer a domain")
    assert "| [.fr](/transfers/patterns/auth-code) |" in differing


def test_the_managing_legend_and_the_same_everywhere_list_count_the_differing_tlds():
    # Only .se's missing lock brings a ➖: every TLD lets the customer remove a contact role.
    rows = [row("com", usual_steps("com"), contacts="customer"), row("net", usual_steps("net"), contacts="customer"),
            row("se", se_steps(), lock=False, contacts="customer")]
    text = managing(rows)
    assert "➖ the TLD doesn't have it" in text.split("\n\n")[3]
    # .se has no lock, so the lock is no "at every registrar" action.
    assert "transfer lock" not in section(text, "## At every registrar", "## Depends on the registrar")


def swimlane(key, lock=True, gtld=False):
    pattern = gen.PATTERNS[key]
    return gen.pattern_swimlane(pattern, key, lock, gtld)


def boxes(svg_text):
    import re
    return re.findall(r'fill="#ffffff">([^<]+)</text>', svg_text)


def test_a_pattern_swimlane_draws_its_steps():
    svg_text, alt = swimlane(("registrar", "registrar", True), gtld=True)
    assert boxes(svg_text) == ["Unlock the", "domain", "Get the", "auth code", "Request", "transfer", "Transfer", "pending",
                               "Approve", "or deny", "Transfer", "the domain", "In your", "account"]
    assert ">within 5 days at gTLDs</text>" in svg_text and alt.startswith("Swimlane in three lanes")
    assert "The transfer is pending at the registry." in alt
    svg_text, alt = swimlane(("registrar", None, False), lock=False)
    assert boxes(svg_text)[:4] == ["Get the", "auth code", "Request", "transfer"] and "pending" not in alt
    assert "Your current registrar</text>" not in svg_text  # no purple box, so not in the legend
    svg_text, alt = swimlane(("registrar", "holder", False), lock=False)
    assert boxes(svg_text)[6:8] == ["Holder", "approves"] and ">You or the domain's holder</text>" in svg_text
    assert "The domain's holder approves it by email." in alt
    svg_text, alt = swimlane(("none", "vote", False), lock=False)
    assert boxes(svg_text)[4:8] == ["Holder can", "approve", "Can", "approve"] and ">either is enough</text>" in svg_text
    assert "Your current registrar can approve it too. Either approval is enough." in alt and "deny" not in alt
    assert "or after five days if only your current registrar does. Without an approval, it rejects the transfer after five days." in alt
    svg_text, alt = swimlane(gen.LV_KEY, lock=False)
    assert boxes(svg_text)[6:8] == ["Approve", "or deny"] and ">or 5 days pass</text>" in svg_text
    assert "Your current registrar approves or denies it." in alt and "or after five days without an answer." in alt
    svg_text, alt = swimlane(gen.IT_KEY, lock=False)
    assert boxes(svg_text)[6:8] == ["Can", "approve"] and ">or a day passes</text>" in svg_text
    assert ("Your current registrar can approve it. The registry transfers the domain once your current registrar "
            "approves it, or after one day without an answer.") in alt
    svg_text, alt = swimlane(("holder", None, True))
    assert "Holder gets" in boxes(svg_text) and "The domain's holder gets the auth code from the registry." in alt
    svg_text, _ = swimlane(("none", "admin", False), lock=False)
    assert ">The domain's admin contact</text>" in svg_text and "You" not in svg_text.split("<desc")[0]
    svg_text, _ = swimlane("push")
    assert boxes(svg_text) == ["Unlock the", "domain", "Record the", "transfer", "Push the", "domain", "Transfer", "the domain",
                               "In your", "account"]


def test_a_pattern_page_shows_its_swimlane():
    data = export([row("com", usual_steps("com")), row("net", usual_steps("net"))])
    facts = gen.registry_facts(data)
    text = gen.render_pattern(*gen.ordered_patterns(facts)[0], data, facts)
    assert "](/images/transfer-patterns/unlock-auth-code-approval.svg)" in text and "![Swimlane in three lanes" in text
    svg_text, alt = gen.pattern_swimlane(gen.PATTERNS[("registrar", "registrar", True)], *gen.pattern_context(["com", "net"], data, facts))
    assert f"![{alt}](" in text and f"<desc id=\"d\">{alt}</desc>" in svg_text
    assert "Your current registrar approves or denies it, within five days at gTLDs." in alt


def test_a_written_tld_links_its_knowledge_base_page_where_it_has_one(knowledge_base):
    kb_page(knowledge_base, "de", "DENIC eG", "https://www.denic.de/")
    text = gen.link_tlds("- `.de` and `.xx` have no transfer lock. Use `auth_code`.", {"de": "ccTLD", "xx": "ccTLD"})
    assert text == "- [.de](/tld-knowledge-base/cctlds/de) and `.xx` have no transfer lock. Use `auth_code`."


def test_the_overviews_written_tlds_link_their_knowledge_base_pages(knowledge_base):
    for tld in ("com", "uk"):
        kb_page(knowledge_base, tld, "Some registry", None, folder="gtlds" if tld == "com" else "cctlds")
    data = {"tld_types": {**TYPES, "uk": "ccTLD"}, "registrars": {"opensrs": [row("com", usual_steps("com"))]}}
    text = gen.render_overview(data, gen.registry_facts(data))
    assert "For gTLDs such as [.com](/tld-knowledge-base/gtlds/com)," in text
    assert "a [.uk](/tld-knowledge-base/cctlds/uk) domain is pushed" in text


def test_the_overview_says_how_a_tld_without_transfers_moves():
    data = export([row("com", usual_steps("com")), row("is", [], flow_detail=".is has no transfers.", policies={"supported": False})])
    text = gen.render_overview(data, gen.registry_facts(data))
    assert (".is has no transfer at its registry. To transfer such a domain to OpusDNS, contact "
            "[OpusDNS support](https://support.opusdns.com/).") in text


def test_the_tlds_of_a_pattern_must_agree_on_the_lock():
    data = export([row("uk", [], push=True), row("xx", [], push=True, lock=False)])
    facts = gen.registry_facts(data)
    with pytest.raises(SystemExit, match="disagree on the transfer lock"):
        gen.pattern_context(["uk", "xx"], data, facts)


def test_a_swimlane_escapes_its_text():
    pattern = gen.Pattern("x", "A & B")
    svg_text, _ = gen.pattern_swimlane(pattern, ("registrar", None, False), False, False)
    assert "<title id=\"t\">A &amp; B: a transfer to OpusDNS</title>" in svg_text


def test_the_managing_page_leaves_out_whois_privacy():
    text = managing([row("com", usual_steps("com")), row("net", usual_steps("net"))])
    assert "WHOIS privacy" not in text


def test_a_cell_that_cant_say_why_gets_its_sentence_under_the_table():
    def unseen(tld):
        return [step("update_transfer_lock", "customer", "OpusDNS doesn't read the lock at OpenSRS, so it leaves it. Remove it at OpenSRS."),
                *usual_steps(tld)[1:]]
    fr = unseen("fr")
    fr[1] = {**step("read_auth_code", "registrant", "At OpenSRS, the auth code goes only to the domain's registrant by email. "
                                                    "Request it at OpenSRS."), "execution_method": "email"}
    text = page([row("com", unseen("com")), row("net", unseen("net")), row("org", unseen("org")), row("fr", fr)])
    # Each sentence follows the table, under the cell it explains.
    assert ("\nWhere *Remove the lock* shows **↗️ You, at OpenSRS**, OpusDNS doesn't read the lock at OpenSRS, so it doesn't "
            "remove it. Remove it at OpenSRS before you request the transfer.\n") in text
    assert "\nWhere *Get the auth code* shows **👤 The holder, by email**, the auth code goes only to the domain's holder. Request it at OpenSRS.\n" in text


def by_email(tld):
    steps = usual_steps(tld)
    steps[1] = {**step("read_auth_code", "registrant", "At OpenSRS, the auth code goes only to the domain's registrant by email. "
                                                       "Request it at OpenSRS."), "execution_method": "email"}
    return steps


def test_a_note_explains_its_cell_wherever_the_cell_shows():
    # The code goes by email everywhere but .nu and .se: the note names the cell, not TLDs.
    text = page([row(t, by_email(t)) for t in ("com", "net", "org")] + [row(t, se_steps(t), lock=False) for t in ("se", "nu")])
    assert text.count("the auth code goes only to the domain's holder") == 1
    assert "\nWhere *Get the auth code* shows **👤 The holder, by email**, the auth code goes only" in text
    assert "Except at" not in text and "\nAt ." not in text
    # The same cell without the note somewhere would make the note claim too much.
    fr = usual_steps("fr")
    fr[1] = {**step("read_auth_code", "registrant", "Get the auth code at OpenSRS."), "execution_method": "email"}
    with pytest.raises(SystemExit, match="explains"):
        page([row(t, by_email(t)) for t in ("com", "net")] + [row("fr", fr)])


def test_the_holders_approval_is_optional_at_gtlds():
    com = [*usual_steps("com")]
    com[3] = {**step("approve_transfer_out", "registrant", "OpenSRS emails the domain's owner contact, who approves or declines the "
                     "transfer. Without an answer, the registry completes it after the transfer time."), "execution_method": "email"}
    text = page([row("com", com), row("net", usual_steps("net"))])
    assert "| 👤 The holder, by email, optional |" in text


def test_the_hand_drawn_swimlane_is_drawn_and_shares_its_text_alternative():
    from transfer_swimlanes import CONNECTED_ALT, CONNECTED_SVG, connected_svg
    guide = (gen.REPO_ROOT / "scalar/content/connect/transfer-to-opusdns.md").read_text(encoding="utf-8")
    assert f"![{CONNECTED_ALT}](/images/{CONNECTED_SVG})" in guide
    drawn = gen.REPO_ROOT / "scalar/content/assets/images" / CONNECTED_SVG
    assert drawn.read_text(encoding="utf-8") == connected_svg(), "run scripts/transfer_swimlanes.py scalar/content/assets/images"


def test_main_covers_only_tlds_with_a_knowledge_base_page(tmp_path, knowledge_base, capsys):
    kb_page(knowledge_base, "com", "Verisign", None, folder="gtlds")
    export_file = tmp_path / "export.json"
    export_file.write_text(json.dumps({"tld_types": {"com": "gTLD", "net": "gTLD"}, "registrars": {
        "opensrs": [row("com", usual_steps("com")), row("net", usual_steps("net"))]}}), encoding="utf-8")
    config = tmp_path / "c.json"
    config.write_text(json.dumps({"navigation": {"tabs": [{"to": "/tld-knowledge-base"}], "routes": {}}}) + "\n", encoding="utf-8")
    gen.main(["--input", str(export_file), "--output", str(tmp_path / "out"), "--config", str(config),
              "--tld-pages-file", str(tmp_path / "p.json"), "--managing-page", str(tmp_path / "m.md"), "--swimlanes", str(tmp_path / "s")])
    assert "left out 1 TLDs without a Knowledge Base page: net" in capsys.readouterr().out
    assert list(json.loads((tmp_path / "p.json").read_text(encoding="utf-8"))) == ["com"]
    assert ".net" not in (tmp_path / "out" / "registrars" / "opensrs.md").read_text(encoding="utf-8")


def test_a_registry_website_the_script_cant_read_fails_the_run(knowledge_base):
    (knowledge_base / "cctlds").mkdir()
    (knowledge_base / "cctlds" / "aa.md").write_text("| Registry | A |\n| Registry Website | a.example |\n", encoding="utf-8")
    with pytest.raises(SystemExit, match="can't read"):
        gen.registry_of("aa", {"aa": "ccTLD"})


def test_the_first_row_names_a_zone_a_search_for_its_last_part_would_miss():
    def approved(tld):
        steps = usual_steps(tld)
        steps[3] = step("approve_transfer_out", "opusdns", "OpusDNS approves the transfer at OpenSRS.")
        return row(tld, steps)

    # .com.se has the first row's steps, but a search for .se lands on the .se row.
    text = page([approved(t) for t in ("com", "net", "org", "com.se")] + [row("se", se_steps(), lock=False)])
    matrix = section(text, *MATRIX)
    # .com.se is named after the tables, so a search for .se finds the .se row first.
    assert "\nThe first row also covers .com.se.\n" in matrix
    assert matrix.index("[.se]") < matrix.index(".com.se") and "[.com.se]" not in matrix
    text = page([approved(t) for t in ("com", "net", "org", "com.se")])
    assert "also covers" not in text


def test_a_symbol_without_legend_words_fails_the_run():
    assert gen.legend({"✅", "➖"}) == "✅ OpusDNS does it for you · ➖ the TLD doesn't have it"
    with pytest.raises(SystemExit, match="LEGEND_WORDS"):
        gen.legend({"👤"})


def test_a_row_whose_tld_has_no_type_is_left_out_and_reported(knowledge_base, capsys):
    kb_page(knowledge_base, "com", "Verisign", None, folder="gtlds")
    data = gen.public({"tld_types": {"com": "gTLD"}, "registrars": {"opensrs": [row("com", usual_steps("com")), row("yy", usual_steps("yy"))]}})
    assert [r["tld"] for r in data["registrars"]["opensrs"]] == ["com"]
    assert "left out 1 TLDs without a Knowledge Base page: yy" in capsys.readouterr().out


def test_afnic_registrars_approve_but_cannot_stop_a_transfer():
    fr = row("fr", usual_steps("fr"), policies={"authinfo_required": True, "transfer_ack": "registrar", "transfer_nack": "none"})
    data = export([row("com", usual_steps("com")), fr])
    facts = gen.registry_facts(data)
    assert facts["fr"].key == gen.AFNIC_KEY
    pattern, tlds = next((p, t) for p, t in gen.ordered_patterns(facts) if t == ["fr"])
    text = gen.render_pattern(pattern, tlds, data, facts)
    assert ("Your current registrar can approve the transfer. Without an answer, the registry completes it after eight days. "
            "If your current registrar objects, the registry completes it after 22 days instead.") in text
    assert "deny" not in text
    svg_text, alt = gen.pattern_swimlane(pattern, gen.AFNIC_KEY, True, False)
    assert ">or 8 days pass</text>" in svg_text and "or after eight days without an answer. If your current registrar objects" in alt
    # Another TLD with Afnic's rules is not worded yet.
    xx = row("xx", usual_steps("xx"), policies={"authinfo_required": True, "transfer_ack": "registrar", "transfer_nack": "none"})
    with pytest.raises(SystemExit, match="WORDED_FOR"):
        gen.registry_facts(export([xx]))


def test_a_new_code_and_an_optional_approval_are_explained_under_the_table():
    text = page([row("com", usual_steps("com")), row("net", usual_steps("net")), row("se", se_steps(), lock=False)])
    assert ("\nWhere *Get the auth code* shows **↗️ You, at OpenSRS: a new code**, an older code may no longer be valid. "
            "Ask OpenSRS for a new one.\n") in text
    assert ("\nWhere *Approve or push* ends in **, optional**, the approval only speeds the transfer up. Without an answer, "
            "a gTLD registry completes it after five days.\n") in text
    assert "ends in **, optional**" not in page([row("se", se_steps(), lock=False)])


def test_a_registry_with_six_tlds_lists_them_all(knowledge_base):
    types = {f"k{i}": "ccTLD" for i in range(6)}
    for tld in types:
        kb_page(knowledge_base, tld, "Kappa", None)
    data = {"tld_types": types, "registrars": {"opensrs": [row(t, usual_steps(t)) for t in types]}}
    facts = gen.registry_facts(data)
    pattern, tlds = gen.ordered_patterns(facts)[0]
    text = gen.render_pattern(pattern, tlds, data, facts)
    registry = section(text, "## Registry")
    assert "[.k5](/tld-knowledge-base/cctlds/k5)" in registry and "more" not in registry


def test_what_explains_a_column_follows_the_table_in_column_order():
    pt = usual_steps("pt")[1:]
    pt[0] = {**step("read_auth_code", "registrant", "OpenSRS hands out no .pt auth code. The holder gets it from the registry."),
             "execution_method": "registry"}
    def unseen(tld):
        return [step("update_transfer_lock", "customer", "OpusDNS doesn't read the lock at OpenSRS, so it leaves it. Remove it at OpenSRS."),
                *usual_steps(tld)[1:]]
    text = page([row("com", unseen("com")), row("net", unseen("net")), row("pt", pt, lock=False)])
    # The .pt cell can't say why it differs from its pattern: its sentence is said as it is.
    spelled = "\nOpenSRS hands out no .pt auth code. The holder gets it from the registry.\n"
    assert spelled in text
    order = [text.index(part) for part in ("Where *Remove the lock*", spelled, "send it as `auth_code`",
                                           "Where *Approve or push* ends in")]
    assert order == sorted(order)


def test_a_timed_pattern_that_can_deny_has_no_refusal():
    with pytest.raises(ValueError):
        gen.Timed("one day", "or a day passes", "It can deny it only on a notice.", deny=True)


def test_a_customer_action_some_tlds_lack_says_so_on_the_managing_page():
    rows = [row("com", usual_steps("com")), row("net", usual_steps("net")), row("se", se_steps(), lock=False)]
    for r in rows[:2]:
        r["actions"]["status"]["update_transfer_lock"] = action("customer", "OpusDNS cannot change the transfer lock at OpenSRS. Change it at OpenSRS.")
    text = managing(rows)
    # .se has no lock, and matters() lists no TLD where OpusDNS acts at neither.
    assert ("| ↗️ Set or remove the transfer lock | OpusDNS can't change the transfer lock at OpenSRS. Change it at OpenSRS. "
            "Not every TLD has a transfer lock. See the [TLD Knowledge Base](/tld-knowledge-base). |") in text
