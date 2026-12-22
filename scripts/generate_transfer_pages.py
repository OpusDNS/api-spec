#!/usr/bin/env python3
"""Generate the Transfers pages from OpusDNS's registrar capability export.

The export is a JSON file: ``tld_types`` maps each TLD to ``ccTLD`` or
``gTLD``, and ``registrars`` maps each registrar a customer can connect to its
per-TLD answers: ``tld``, ``flows.transfer_to_opusdns`` (the steps of
transferring a domain from that registrar to OpusDNS) and ``actions`` (what
OpusDNS can do with a connected domain there). This script writes into
``scalar/content/transfers/`` an overview, ``patterns/`` with a page per
transfer pattern, and ``registrars/`` with a page per registrar. It refreshes the
``/transfers`` route and its tab in ``scalar/scalar.config.json``, writes
``scripts/tld_knowledge_base/transfer_pages.json``, from which the TLD Knowledge
Base links each TLD to its pattern, and ``scalar/content/connect/registrars.md``,
what OpusDNS can do with a connected domain at each registrar. The pages cover
the TLDs with a TLD Knowledge Base page, so generate the Knowledge Base first.

Every sentence of the export must be in SENTENCES, so a new one fails the run:
shown, it would reach the public docs unreviewed, and hidden, it can mean a step
or a limit the pages don't show yet.

    python scripts/generate_transfer_pages.py --input capabilities.json
"""

from __future__ import annotations

import argparse
import json
import re
from collections import Counter, defaultdict
from dataclasses import dataclass, replace
from pathlib import Path
from xml.sax.saxutils import escape

import transfer_swimlanes as swim

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_OUTPUT = REPO_ROOT / "scalar" / "content" / "transfers"
DEFAULT_CONFIG = REPO_ROOT / "scalar" / "scalar.config.json"
KNOWLEDGE_BASE = REPO_ROOT / "scalar" / "content" / "tld-knowledge-base"
ROUTE = "/transfers"
OVERVIEW_ROUTE = f"{ROUTE}/overview"
REGISTRAR_ROUTE = f"{ROUTE}/registrars"
PATTERN_ROUTE = f"{ROUTE}/patterns"
# What OpusDNS can do with a connected domain per registrar, in the Guides' Connected
# registrars group. Its nav entry is static: this script writes only the page.
MANAGING_PAGE = REPO_ROOT / "scalar" / "content" / "connect" / "registrars.md"
MANAGING_ROUTE = "/products/connected-registrars/registrars"
# A swimlane per pattern, served as /images/transfer-patterns/<slug>.svg.
SWIMLANES = REPO_ROOT / "scalar" / "content" / "assets" / "images" / "transfer-patterns"
SUPPORT_URL = "https://support.opusdns.com/"
# The Knowledge Base generator links each TLD to its transfer page from this file.
TRANSFER_PAGES_FILE = REPO_ROOT / "scripts" / "tld_knowledge_base" / "transfer_pages.json"
TAB = {"title": "Transfers", "icon": "line/arrow-right", "to": ROUTE, "newTab": False}


@dataclass(frozen=True)
class Registrar:
    api_value: str
    name: str  # as the pages name it
    short: str  # as the export's sentences name it
    slug: str


REGISTRARS = {
    "centralnic": Registrar("CENTRALNIC", "CentralNic Reseller", "CentralNic Reseller", "centralnic"),
    "enom": Registrar("ENOM", "eNom", "eNom", "enom"),
    "internetx": Registrar("INTERNETX", "InterNetX", "InternetX", "internetx"),
    "moniker": Registrar("MONIKER", "Moniker", "Moniker", "moniker"),
    "nic_direct": Registrar("NIC_DIRECT", "NIC Direct", "NIC Direct", "nic-direct"),
    "nicmanager": Registrar("NICMANAGER", "NICManager", "NICManager", "nicmanager"),
    "openprovider": Registrar("OPENPROVIDER", "Openprovider", "Openprovider", "openprovider"),
    "opensrs": Registrar("OPENSRS", "OpenSRS", "OpenSRS", "opensrs"),
    "partnergate": Registrar("DOMAIN_BESTELLSYSTEM", "PartnerGate", "PartnerGate", "domain-bestellsystem"),
    "realtimeregister": Registrar("REALTIMEREGISTER", "Realtime Register", "Realtime Register", "realtime-register"),
}

# A transfer from another OpusDNS account is refused when both organizations
# use the same registry account (ERROR_DOMAIN_TRANSFER_INTERNAL_NOT_SUPPORTED),
# which is the usual case, so it gets no page.
EXCLUDED = {"opusdns"}

WHO = {
    "opusdns": ("✅", "OpusDNS"),
    "customer": ("↗️", "You, at {r}"),
    "registrant": ("👤", "The holder, by email"),
    "admin_contact": ("👤", "The admin contact, by email"),
    "registry": ("⚙️", "The registry"),
    None: ("➖", ""),
}

LEGEND_WORDS = {
    "✅": "OpusDNS does it for you",
    "↗️": "you do it at your registrar",
    "⚙️": "the registry does it on its own",
    "➖": "the TLD doesn't have it",
}

# ICANN Transfer Policy, version of 21 February 2024 (I.A.5.2, I.A.2.2, I.A.6.1,
# I.A.3.4, I.A.3.7, I.A.3.5, I.A.6.2). The revised policy from the Transfer Policy Review
# renames the code (TAC), turns the 60 days into a mandatory 30 days and may
# renumber the sections: revisit the text and its section links when it takes effect.
ICANN_POLICY = "https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en"
ICANN_TEXT = "\n".join([
    f"For gTLDs such as `.com`, ICANN's [Transfer Policy]({ICANN_POLICY}) sets the rules. All "
    "registrars accredited by ICANN and all gTLD registries must follow it.",
    "",
    "- Your current registrar must remove the transfer lock and give you the auth code. Where you can't "
    "do both yourself in your account there, it has five calendar days to do so after you ask "
    f"([section I.A.5.2]({ICANN_POLICY}#I.A.5.2)).",
    "- OpusDNS requests the transfer at the registry with the auth code. The registry checks the code.",
    "- Your current registrar must notify the domain's holder of the transfer within 24 hours "
    f"([section I.A.3.4]({ICANN_POLICY}#I.A.3.4)).",
    "- Your current registrar can deny the transfer, but only for the reasons the policy lists "
    f"([section I.A.3.7]({ICANN_POLICY}#I.A.3.7)). Examples are fraud or a registration or transfer in the "
    "last 60 days.",
    "- If your current registrar doesn't deny the transfer within five calendar days, the registry "
    "completes it. Your current registrar can also approve it earlier.",
])

CCTLD_TEXT = "\n".join([
    "ccTLD registries aren't bound by ICANN's Transfer Policy. Each sets its own rules, so the steps "
    "often differ from the ones above: see [Steps per TLD](#steps-per-tld).",
    "",
    "- At `.se` and `.nu`, the registry generates each auth code when your current registrar requests one.",
    "- Until 11 May 2027, a `.uk` domain is pushed to the new registrar's tag instead of being requested.",
    "",
    "The [TLD Knowledge Base](/tld-knowledge-base) describes each TLD's rules, and each registrar's "
    "page lists the TLDs whose steps differ.",
])

# The steps that differ between registrars and TLDs. The others are OpusDNS's or
# the registry's, which the pattern pages describe, so the matrix shows only these.
# A step of the customer's or the holder's outside them fails the run.
MATRIX_COLUMNS = [
    ("Remove the lock", {"update_transfer_lock"}),
    ("Get the auth code", {"read_auth_code", "reset_auth_code"}),
    ("Approve or push", {"approve_transfer_out", "push_transfer_out"}),
]
MATRIX_ACTIONS = set().union(*(actions for _, actions in MATRIX_COLUMNS))

# The groups of the capabilities response, in its order, without its transfer group and without
# WHOIS privacy, which OpusDNS doesn't offer for connected domains for now. A registrar's
# section on the managing page shows a group only where an action of it differs between registrars:
# the page's list of what is the same at every registrar says the rest.
MANAGE_GROUPS = {"status": "Transfer lock", "dns": "Nameservers", "contacts": "Contacts"}

MANAGE_ACTIONS = [
    ("status", "read_transfer_lock", "See the transfer lock"),
    ("status", "update_transfer_lock", "Set or remove the transfer lock"),
    ("dns", "read_nameservers", "See the nameservers"),
    ("dns", "update_nameservers", "Change the nameservers"),
    ("contacts", "read_contacts", "See the contacts"),
    ("contacts", "update_registrant", "Change the registrant"),
    ("contacts", "update_contacts", "Change the other contacts"),
    ("contacts", "delete_contacts", "Remove a contact role"),
]

# Every sentence of the export, with the registrar as {r} and the TLD as
# {tld}: (the sentence as published, the short reason a differing TLD shows).
SENTENCES = {
    # a flow without steps: its short reason is shown
    "{tld} has no transfers.": ("The TLD has no transfers.", "no transfers"),
    # managing a connected domain
    "OpusDNS reads the transfer lock at {r}.": ("OpusDNS reads the transfer lock at {r}.", ""),
    "OpusDNS doesn't read the lock at {r}. Check it at {r}.": ("OpusDNS doesn't read the lock at {r}. Check it at {r}.", ""),
    "Reading the transfer lock through OpusDNS isn't verified at {r} yet. Check it at {r}.": (
        "Check the transfer lock at {r}.", ""),
    "OpusDNS cannot show the transfer lock at {r}. Check it at {r}.": (
        "OpusDNS can't show the transfer lock at {r}. Check it at {r}.", ""),
    "OpusDNS changes the lock through the {r} API.": ("OpusDNS sets and removes the lock through the {r} API.", ""),
    "OpusDNS doesn't read the lock at {r}. Set and remove it at {r}.": (
        "OpusDNS doesn't read the lock at {r}. Set and remove it at {r}.", ""),
    "OpusDNS cannot change the transfer lock at {r}. Change it at {r}.": (
        "OpusDNS can't change the transfer lock at {r}. Change it at {r}.", ""),
    "{tld} has no transfer lock.": ("The TLD has no transfer lock.", "no transfer lock"),
    "OpusDNS reads the nameservers in each sync.": ("OpusDNS reads the nameservers in each sync.", ""),
    "OpusDNS changes the nameservers through the {r} API.": ("OpusDNS changes the nameservers through the {r} API.", ""),
    "OpusDNS cannot change the nameservers at {r}. Change them at {r}.": (
        "OpusDNS can't change the nameservers at {r}. Change them at {r}.", ""),
    "OpusDNS reads the contacts in each sync.": ("OpusDNS reads the contacts in each sync.", ""),
    "OpusDNS reads only the contacts' handles at {r}. Check the contacts at {r}.": (
        "OpusDNS reads only the contacts' handles at {r}, not their names or emails. Check the contacts at {r}.", ""),
    "OpusDNS cannot change the registrant at {r}. Change it at {r}.": ("OpusDNS can't change the registrant at {r}. Change it at {r}.", ""),
    "OpusDNS cannot change the registrant on connected domains yet. Change it at {r}.": (
        "OpusDNS can't change the registrant of a connected domain. Change it at {r}.", ""),
    "Changing the registrant through OpusDNS isn't verified at {r} yet. Change it at {r}.": (
        "Change the registrant at {r}.", ""),
    "OpusDNS cannot change the other contacts at {r}. Change them at {r}.": (
        "OpusDNS can't change the other contacts at {r}. Change them at {r}.", ""),
    "OpusDNS cannot change the other contacts on connected domains yet. Change them at {r}.": (
        "OpusDNS can't change the other contacts of a connected domain. Change them at {r}.", ""),
    "{tld} has only the registrant. Change it with update_registrant.": ("The TLD has only the registrant.", "only the registrant"),
    "OpusDNS cannot remove a contact from a connected domain. Remove it at {r}.": (
        "OpusDNS can't remove a contact from a connected domain. Remove it at {r}.", ""),
    "{tld} requires every contact it has.": ("The TLD requires every contact it has.", "every contact is required"),
    "{tld} has only the registrant, and it is required.": ("The TLD has only the registrant, and it is required.", "only the registrant, which is required"),
}

# Step and flow sentences the export may hold. The registrar pages show none of them, only
# who takes each step, so they have no published wording. A sentence outside this set, NOTES
# and SENTENCES fails the run, so a new one gets reviewed before it can change a page.
KNOWN_STEPS = frozenset({
    "OpusDNS transfers the domain in. Unless it is rejected, the registry completes it within the transfer time.",
    "The domain moves to OpusDNS's tag once it is pushed.",
    "{r} refuses to remove the lock while WHOIS privacy is on. Turn it off at {r} first.",
    "OpusDNS removes the transfer lock at {r}.",
    "Remove the transfer lock at {r}.",
    "OpusDNS reads the auth code at {r}.",
    "Get the auth code at {r}.",
    "Get a new auth code at {r}.",
    "At {tld}, the holder gets the auth code from the registry.",
    "OpusDNS sends the transfer to the {tld} registry.",
    "OpusDNS books the domain and has it pushed. The {tld} registry gets no transfer request.",
    "The {tld} registry tells {r} about the transfer.",
    "OpusDNS approves the transfer at {r}.",
    "Approve the transfer at {r}.",
    "The holder of the {tld} domain approves the transfer.",
    "The administrative contact of the {tld} domain approves the transfer.",
    "{r} emails the domain's owner contact, who approves or declines the transfer. Without an answer, the registry completes it after the transfer time.",
    "The {tld} registry emails the domain's holder, who can approve the transfer. Without an approval from the holder or {r}, the registry rejects it after five days.",
    "OpusDNS pushes the domain to its tag at {r}.",
    "Push the domain to OpusDNS's tag at {r}.",
    "The {tld} registry moves the domain to OpusDNS.",
    "The {tld} registry moves the domain to OpusDNS's tag.",
    "OpusDNS books the transfer and stops mirroring the domain from {r}.",
    "OpusDNS books the transfer, sets the transfer lock and stops mirroring the domain from {r}.",
})

# Step sentences a registrar page says under its table as they are, with the TLD they are about:
# their cell can't say why the TLD differs from its pattern.
SPELLED = frozenset({"{r} hands out no {tld} auth code. The holder gets it from the registry."})

# Step sentences that explain a cell, so a registrar page says them under its table, in these
# words. A note follows "Where <column> shows <cell>,", so each starts as it reads after a comma.
LOCK_NOTE = "OpusDNS doesn't read the lock at {r}, so it leaves it. Remove it at {r}."
NOTES = {
    LOCK_NOTE: "OpusDNS doesn't read the lock at {r}, so it doesn't remove it. Remove it at {r} before you request the "
               "transfer.",
    "Get a new auth code at {r}.": "an older code may no longer be valid. Ask {r} for a new one.",
    "At {r}, the auth code goes only to the domain's registrant by email. Request it at {r}.":
        "the auth code goes only to the domain's holder. Request it at {r}.",
}

# --- transfer patterns -------------------------------------------------------


@dataclass(frozen=True)
class Pattern:
    slug: str
    title: str  # in the TLD Knowledge Base, where it sums up the steps. The Transfers pages name the TLDs instead
    note: str = ""  # said after the intro the key gives


# Keyed by the registry's side of a transfer: where the auth code comes from (your current
# registrar, whether it or the registry sets the code, the registry and only for the domain's
# holder, or nowhere), who approves a pending transfer (nobody, the losing registrar, the holder,
# the domain's admin contact, or the holder and the losing registrar both: "vote"), and whether
# the registry has a transfer lock. The intro and the steps follow from the key. A key without a
# name fails the run.
GTLD_KEY = ("registrar", "registrar", True)
LV_KEY = ("registrar", "registrar", False)
IT_KEY = ("registrar", "no-veto", False)
AFNIC_KEY = ("registrar", "no-veto", True)
VOTE_KEY = ("none", "vote", False)
PATTERNS = {
    GTLD_KEY: Pattern("unlock-auth-code-approval", "Unlock, auth code and approval",
                      "gTLDs follow ICANN's rules for this. The ccTLDs here have the same steps under their own "
                      "registry's rules."),
    LV_KEY: Pattern("auth-code-approval", "Auth code and approval"),
    IT_KEY: Pattern("auth-code-waiting-period", "Auth code and a waiting period"),
    AFNIC_KEY: Pattern("unlock-auth-code-waiting-period", "Unlock, auth code and a waiting period"),
    ("registrar", "holder", False): Pattern("auth-code-holder-approval", "Auth code and the holder's approval"),
    ("registrar", None, True): Pattern("unlock-auth-code", "Unlock and auth code"),
    ("registrar", None, False): Pattern("auth-code", "Auth code only"),
    ("holder", None, False): Pattern("holder-auth-code", "Auth code sent to the holder"),
    ("holder", None, True): Pattern("unlock-holder-auth-code", "Unlock and auth code sent to the holder"),
    VOTE_KEY: Pattern("no-auth-code-approval", "No auth code, with approval"),
    ("none", "admin", False): Pattern("no-auth-code-admin-approval", "No auth code, the admin contact approves"),
    "push": Pattern("push", "Push to a tag"),
}

# Patterns worded from their registry's rules rather than from the key alone, with the TLDs those
# rules are for: ZARC's (Published Policies and Procedures 2025_01, 9.2.6.2 and the truth table in
# 9.3), Registro .it's (Technical Guidelines 3.3, 3.4: the losing registrar may veto only on a
# notice from the authorities, and the registry approves a transfer after one day), Afnic's
# (Guide des procédures, 2.2.5: an objection extends the transfer to 22 days, no answer completes
# it after eight) and NIC.LV's (EPP transfer: "automatically approved if the losing side ... will
# not respond ... within 5 days"). A TLD that joins or leaves one fails the run until its rules are
# worded.
WORDED_FOR = {VOTE_KEY: ("co.za", "net.za", "org.za", "web.za"), IT_KEY: ("it",),
              AFNIC_KEY: ("fr", "pm", "re", "tf", "wf", "yt"), LV_KEY: ("lv",)}


@dataclass(frozen=True)
class Timed:
    """A pattern whose registry completes a transfer the losing registrar doesn't answer."""
    wait: str  # after which the registry completes it without an answer
    label: str  # next to the approval in the swimlane
    refusal: str = ""  # what a refusal does, as a sentence of its own, where the registrar can't deny
    deny: bool = False  # the losing registrar can deny the transfer

    def __post_init__(self) -> None:
        if self.deny and self.refusal:
            raise ValueError("a registrar that can deny a transfer has no refusal to word")

    def approve(self) -> str:
        return "Your current registrar can approve or deny the transfer." if self.deny else "Your current registrar can approve the transfer."

    def without_answer(self, subject: str) -> str:
        return " ".join(filter(None, [f"Without an answer, the registry completes {subject} after {self.wait}.", self.refusal]))


TIMED = {
    IT_KEY: Timed("one day", "or a day passes", "Your current registrar can deny it only on a notice from the authorities "
                  "about the domain."),
    AFNIC_KEY: Timed("eight days", "or 8 days pass", "If your current registrar objects, the registry completes it after 22 "
                     "days instead."),
    LV_KEY: Timed("five days", "or 5 days pass", deny=True),
}

# A registry's announced change, by TLD: the pattern it has until then, and the note its
# pages show. Once the export shows the change, the run fails until the note goes.
UPCOMING = {
    "uk": ("push", "From 11 May 2027, Nominet replaces the push with an auth code. Your current registrar then "
                   "gives you a Transfer Authorisation Code, valid for 14 days. With it, an unlocked domain transfers at once. "
                   "See [Nominet's FAQ](https://registrars.nominet.uk/registry/dot-uk/faq/)."),
}

# Named first where a page names a few TLDs as examples.
EXAMPLE_TLDS = ("com", "net", "org", "de", "nl", "eu")


def pattern_key(row: dict) -> object:
    """The registry's side of a transfer, from the capabilities' specification:
    None where the TLD has no transfers."""
    policies = row["specification"]["transfer_policies"]
    if not policies.get("supported", True):
        return None
    if row["actions"]["transfer"]["push_transfer_out"]["supported_by_registry"]:
        return "push"
    transfer = row["actions"]["transfer"]
    if not policies.get("authinfo_required"):
        code = "none"
    elif registry_entity(transfer["read_auth_code"]) == "registrant":
        code = "holder"
    else:
        code = "registrar"
    ack = policies.get("transfer_ack")
    if ack in (None, "none"):
        approval = None
    elif ack == "registrant":
        approval = "admin" if registry_entity(transfer["approve_transfer_out"]) == "admin_contact" else "holder"
    elif ack == "both" and code == "none":
        # Without an auth code, the registry asks the holder as well as the losing registrar.
        approval = "vote"
    elif ack == "registrar" and policies.get("transfer_nack") == "none":
        # The losing registrar can speed the transfer up but not stop it.
        approval = "no-veto"
    else:
        approval = "registrar"
    return code, approval, has_lock(policies)


def has_lock(policies: dict) -> bool:
    return bool((policies.get("transfer_lock_policy") or {}).get("supported_by_registry"))


def registry_entity(action: dict) -> str | None:
    """Who takes an action that the registry, not the registrar, rules out for OpusDNS."""
    return None if action["supported_by_registry"] else action["executing_entity"]


@dataclass(frozen=True)
class RegistrySide:
    key: object  # into PATTERNS, None where the TLD has no transfers
    lock: bool


def registry_side(row: dict) -> RegistrySide:
    return RegistrySide(pattern_key(row), has_lock(row["specification"]["transfer_policies"]))


def registry_facts(data: dict) -> dict[str, RegistrySide]:
    """Each TLD's registry side. It is the registry's, so every registrar must report the same."""
    found: dict[str, set[RegistrySide]] = defaultdict(set)
    for rows in data["registrars"].values():
        for row in rows:
            found[row["tld"]].add(registry_side(row))
    split = sorted(tld for tld, sides in found.items() if len(sides) > 1)
    if split:
        raise SystemExit(f"registrars disagree on the registry's side of {split}")
    facts = {tld: next(iter(sides)) for tld, sides in found.items()}
    done = sorted(tld for tld, (until, _) in UPCOMING.items() if tld in facts and facts[tld].key != until)
    if done:
        raise SystemExit(f"the export shows the announced change of {done}: remove it from UPCOMING")
    for key, worded in WORDED_FOR.items():
        moved = sorted(t for t, side in facts.items() if (side.key == key) != (t in worded))
        if moved:
            raise SystemExit(f"{moved} joined or left the {PATTERNS[key].title!r} pattern, whose wording is the rules of "
                             f"{', '.join(worded)}: word their rules in WORDED_FOR")
    unknown = {side.key for side in facts.values() if side.key is not None and side.key not in PATTERNS}
    if unknown:
        raise SystemExit(f"no pattern wording for {sorted(map(str, unknown))}: add it to PATTERNS")
    return facts


def tlds_title(key: object, tlds: list[str]) -> str:
    if key == GTLD_KEY:
        return "Standard transfer"
    if len(tlds) <= 4:
        return and_join([f".{t}" for t in tlds])
    return f"{', '.join(example_tlds(tlds))} and {len(tlds) - 3} more"


def ordered_patterns(facts: dict[str, RegistrySide]) -> list[tuple[Pattern, list[str]]]:
    """The patterns the export uses, the most common first, each titled by its TLDs and with them."""
    tlds: dict[object, list[str]] = defaultdict(list)
    for tld in sorted(facts):
        if facts[tld].key is not None:
            tlds[facts[tld].key].append(tld)
    return [(replace(PATTERNS[key], title=tlds_title(key, found)), found) for key, found in by_size(tlds)]


def pattern_intro(key: object, pattern: Pattern, count: int, lock: bool) -> str:
    """What sets the pattern apart. The steps under the swimlane say who does what."""
    if key == "push":
        return ("Your current registrar pushes the domain to OpusDNS's registrar tag. There is no auth code and no approval."
                + (" Remove the transfer lock at your current registrar first." if lock else ""))
    code, approval, _ = key
    sentences = [{
        "registrar": "You get the auth code from your current registrar.",
        "holder": "The registry gives the auth code only to the domain's holder.",
        "none": "These TLDs need no auth code." if count > 1 else "This TLD needs no auth code.",
    }[code], f"{TIMED[key].approve()} {TIMED[key].without_answer('it')}" if key in TIMED else {
        None: "The transfer needs no approval.",
        "registrar": "Your current registrar can approve or deny the transfer.",
        "vote": "The registry asks the domain's holder and your current registrar to approve the transfer.",
        "holder": "The domain's holder approves the transfer by email.",
        "admin": "The domain's admin contact approves the transfer by email, not the holder.",
    }[approval]]
    if not lock:
        # Some registries block a transfer themselves for a while (.ch after one): no lock the customer can remove.
        sentences.append("There is no transfer lock to remove.")
    if pattern.note:
        sentences.append(pattern.note)
    return " ".join(sentences)


# Whether a transfer needs an approval, where the key alone doesn't say it.
APPROVALS = {
    "push": "No, your current registrar pushes the domain to OpusDNS's tag",
    LV_KEY: "No, but your current registrar can deny it",
    IT_KEY: "No, but your current registrar can deny it on a notice from the authorities",
    AFNIC_KEY: "No, but an objection of your current registrar extends the waiting period to 22 days",
}


def pattern_summary(key: object, lock: bool) -> tuple[str, str]:
    """What the customer or the holder does before the transfer, and whether it needs an approval."""
    code, approval, _ = ("none", None, lock) if key == "push" else key
    before = ["Unlock the domain"] if lock else []
    if code == "registrar":
        before.append("get the auth code")
    elif code == "holder":
        before.append("have the holder get the auth code from the registry")
    return sentence_case(and_join(before or ["nothing"])), APPROVALS.get(key) or {
        None: "No",
        "registrar": "Yes, by your current registrar",
        "vote": "Yes, by the holder or your current registrar",
        "holder": "Yes, by the holder",
        "admin": "Yes, by the admin contact",
    }[approval]


def waiting_period(tlds: list[str], tld_types: dict[str, str]) -> str:
    """The transfer duration on the TLDs' Knowledge Base pages, which the TLD specs generate."""
    found = {kb_property(tld, tld_types, "Transfer Duration") for tld in tlds}
    if len(found) > 1 or None in found:
        raise SystemExit(f"the Knowledge Base pages of {tlds} name no common transfer duration: {sorted(map(str, found))}")
    duration = found.pop()
    return "None" if duration == "At once" else f"Up to {duration}"


def steps_per_tld(facts: dict[str, RegistrySide], tld_types: dict[str, str]) -> list[str]:
    lines, table = [], []
    for pattern, tlds in ordered_patterns(facts):
        side, path = facts[tlds[0]], f"{PATTERN_ROUTE}/{pattern.slug}"
        if side.key == GTLD_KEY:
            named = examples(tlds, lambda t: kb_link(t, tld_types))
            lines = [f"Most TLDs ({len(tlds)}), such as {named}, use the [standard transfer]({path}): you unlock the domain and "
                     "get the auth code, and your current registrar can approve or deny the transfer."]
        else:
            table.append(f"| [{', '.join(f'.{t}' for t in tlds)}]({path}) | "
                         + " | ".join((*pattern_summary(side.key, side.lock), waiting_period(tlds, tld_types))) + " |")
    if table:
        lines += ["", "These TLDs differ:", "", "| TLDs | Before the transfer | Approval required | Waiting period |",
                  "| --- | --- | --- | --- |", *table, "", "Where an approval is required, the transfer fails without it."]
    return lines


def pattern_steps(key: object, lock: bool, gtld: bool, cctld: bool = True) -> list[str]:
    steps = ["Remove the transfer lock at your current registrar."] if lock else []
    if key == "push":
        return steps + ["OpusDNS records the transfer.",
                        "Your current registrar pushes the domain to OpusDNS's registrar tag, `OPUSDNS`.",
                        "The registry transfers the domain to OpusDNS."]
    code, approval, _ = key
    if code == "registrar":
        steps.append("Get the auth code from your current registrar.")
    elif code == "holder":
        steps.append("The domain's holder gets the auth code from the registry.")
    steps.append("OpusDNS requests the transfer at the registry" + (" with the auth code." if code != "none" else "."))
    if approval is None:
        return steps + ["The registry completes the transfer without an approval."]
    if approval == "vote":
        return steps + ["The registry emails the domain's holder, who can approve the transfer. Your current registrar can approve it too.",
                        "If the holder approves, the registry transfers the domain at once. If only your current registrar "
                        "approves, the registry transfers it after five days. Without an approval, the registry rejects the "
                        "transfer after five days."]
    if key in TIMED:
        return steps + [f"{TIMED[key].approve()} Some registrars ask the domain's holder by email first.",
                        TIMED[key].without_answer("the transfer")]
    approve = {
        "registrar": "Your current registrar approves or denies the transfer. Some registrars ask the domain's holder by email.",
        "holder": "The domain's holder approves the transfer through a link the registry emails.",
        "admin": "The domain's admin contact approves the transfer through a link the registry emails.",
    }[approval]
    if gtld and approval == "registrar":
        # ICANN Transfer Policy I.A.3.1 and I.A.3.4: the registrar of record notifies the holder within 24 hours.
        approve = ("Your current registrar approves or denies the transfer. At gTLDs, it must notify the domain's holder "
                   "of the transfer within 24 hours. Without an answer, a gTLD registry completes the transfer after five "
                   "days." + (" At other TLDs, some registrars ask the holder by email." if cctld else ""))
    if gtld:
        approve += f" See [How a gTLD transfer works]({OVERVIEW_ROUTE}#{anchor('How a gTLD transfer works')})."
    return steps + [approve]


def and_join(items: list[str]) -> str:
    return items[0] if len(items) == 1 else ", ".join(items[:-1]) + " and " + items[-1]


def example_tlds(tlds: list[str], link=".{}".format, count: int = 3) -> list[str]:
    known = [t for t in EXAMPLE_TLDS if t in tlds]
    return [link(t) for t in (known + [t for t in sorted(tlds) if t not in known])[:count]]


def examples(tlds: list[str], link) -> str:
    return and_join(example_tlds(tlds, link))


def registrar_order(key: str) -> str:
    return REGISTRARS[key].name.lower()


def kb_path(tld: str, tld_types: dict[str, str]) -> str | None:
    folder = "cctlds" if tld_types.get(tld) == "ccTLD" else "gtlds"
    return f"/tld-knowledge-base/{folder}/{tld}" if (KNOWLEDGE_BASE / folder / f"{tld}.md").exists() else None


def kb_property(tld: str, tld_types: dict[str, str], name: str) -> str | None:
    path = kb_path(tld, tld_types)
    if path is None:
        return None
    page = (KNOWLEDGE_BASE / f"{path.removeprefix('/tld-knowledge-base/')}.md").read_text(encoding="utf-8")
    found = re.search(rf"(?m)^\| {re.escape(name)} \| (.+?) \|$", page)
    return found[1] if found else None


def registry_of(tld: str, tld_types: dict[str, str]) -> tuple[str, str | None] | None:
    """The TLD's registry and its website, from its Knowledge Base page, which the
    TLD specs generate. None where the TLD has no page there."""
    path = kb_path(tld, tld_types)
    if path is None:
        return None
    page = (KNOWLEDGE_BASE / f"{path.removeprefix('/tld-knowledge-base/')}.md").read_text(encoding="utf-8")
    name = re.search(r"(?m)^\| Registry \| (.+?) \|$", page)
    if name is None:
        raise SystemExit(f"the Knowledge Base page of .{tld} names no registry")
    site = re.search(r"(?m)^\| Registry Website \| \[[^\]]*\]\(([^)]+)\) \|$", page)
    if site is None and "| Registry Website |" in page:
        raise SystemExit(f"the Knowledge Base page of .{tld} has a registry website this script can't read")
    return name[1], site[1] if site else None


def link_tlds(text: str, tld_types: dict[str, str]) -> str:
    """Each `.tld` of a written text as a link to its Knowledge Base page, where it has one."""
    return re.sub(r"`\.([a-z0-9][a-z0-9.-]*)`", lambda m: kb_link(m[1], tld_types) if kb_path(m[1], tld_types) else m[0], text)


def kb_link(tld: str, tld_types: dict[str, str]) -> str:
    path = kb_path(tld, tld_types)
    return f"[.{tld}]({path})" if path else f".{tld}"


def template(sentence: str, tld: str, reg: Registrar) -> str:
    sentence = re.sub(r"\." + re.escape(tld) + r"(?![\w.-])", "{tld}", sentence)
    return sentence.replace(reg.short, "{r}")


def say(tmpl: str, reg: Registrar, *, short: bool = False) -> str:
    if tmpl not in SENTENCES:
        raise SystemExit(f"no published wording for {tmpl!r}: add it to SENTENCES")
    return SENTENCES[tmpl][1 if short else 0].replace("{r}", reg.name)


def known(sentence: str) -> None:
    if sentence not in KNOWN_STEPS | SPELLED and sentence not in NOTES and sentence not in SENTENCES:
        raise SystemExit(f"unknown sentence {sentence!r}: add it to KNOWN_STEPS, SPELLED, NOTES or SENTENCES")


def legend(symbols: set[str]) -> str:
    unknown = symbols - LEGEND_WORDS.keys()
    if unknown:
        raise SystemExit(f"no legend words for {sorted(unknown)}: add them to LEGEND_WORDS")
    return " · ".join(f"{symbol} {text}" for symbol, text in LEGEND_WORDS.items() if symbol in symbols)


def callout(kind: str, text: str) -> list[str]:
    """A Scalar callout. Its links are HTML, as in the other guides."""
    return [f'<scalar-callout type="{kind}">', re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', text), "</scalar-callout>"]


# --- transfer steps --------------------------------------------------------


@dataclass(frozen=True)
class Step:
    action: str
    entity: str
    method: str
    template: str
    gtld: bool

    def optional(self) -> bool:
        """At gTLDs the registry completes a transfer after five days without an answer."""
        return self.action == "approve_transfer_out" and self.entity in ("customer", "registrant") and self.gtld


@dataclass(frozen=True)
class Flow:
    steps: tuple[Step, ...]
    detail: str

    def cell(self, actions: set[str], reg: Registrar) -> str:
        step = next((s for s in self.steps if s.action in actions), None)
        if step is None:
            return "➖ Not needed"
        symbol, words = WHO[step.entity]
        if step.entity == "registrant" and step.method == "registry":
            words = "The holder, from the registry"
        words = words.replace("{r}", reg.name)
        if step.optional():
            return f"{symbol} {words}, optional"
        if step.action == "reset_auth_code":
            return f"{symbol} {words}: a new code"
        if step.action == "push_transfer_out":
            return f"{symbol} {words} (push)"
        return f"{symbol} {words}"

    def cells(self, reg: Registrar) -> tuple[str, ...]:
        """The privacy step has no column: it applies only while privacy is on,
        and only at TLDs with a privacy service, so whether a TLD is listed
        ignores it."""
        return tuple(self.cell(actions, reg) for _, actions in MATRIX_COLUMNS)


def flow_of(row: dict, reg: Registrar, tld_types: dict[str, str]) -> Flow:
    flow = row["flows"]["transfer_to_opusdns"]
    gtld = tld_types.get(row["tld"]) == "gTLD"
    steps = tuple(Step(s["action"], s["executing_entity"], s["execution_method"], template(s["detail"], row["tld"], reg), gtld)
                  for s in flow["steps"])
    return Flow(steps, template(flow["detail"], row["tld"], reg))


# --- managing a connected domain --------------------------------------------


@dataclass(frozen=True)
class Cell:
    entity: str | None
    template: str


def manage_cells(row: dict, reg: Registrar) -> dict[str, Cell]:
    return {
        key: Cell(row["actions"][group][key]["executing_entity"], template(row["actions"][group][key]["detail"], row["tld"], reg))
        for group, key, _ in MANAGE_ACTIONS
    }


def matters(cell: Cell, usual: Cell) -> bool:
    """A TLD is listed where it changes OpusDNS's part or who else acts. Where
    OpusDNS does the action at neither, whether the TLD has it at all is the
    TLD Knowledge Base's to say."""
    return cell != usual and not ({cell.entity, usual.entity} <= {"customer", None})


def usual_cell(per_tld: dict[str, dict[str, Cell]], action: str, usual: Cell, reg: Registrar) -> tuple[str, str]:
    symbol = WHO[usual.entity][0]
    note = say(usual.template, reg)
    if {c[action].entity for c in per_tld.values()} == {"customer", None}:
        # OpusDNS does it at no TLD: where the TLD has it, at the registrar. matters() lists no TLD
        # here, so the note says that not every TLD has it.
        at_registrar = usual if usual.entity == "customer" else next(c[action] for c in per_tld.values() if c[action].entity == "customer")
        symbol = WHO["customer"][0]
        lacks = "Not every TLD has a transfer lock." if action in ("read_transfer_lock", "update_transfer_lock") else "Not every TLD allows it."
        note = say(at_registrar.template, reg) + f" {lacks} See the [TLD Knowledge Base](/tld-knowledge-base)."
    return symbol, note


def no_transfer_line(reason: str, named: str, count: int) -> str:
    if reason != "no transfers":
        return f"{sentence_case(reason)} at {named}."
    if count == 1:
        return f"{named} has no transfer at its registry."
    return f"{named} have no transfer at their registries."


def sentence_case(text: str) -> str:
    return text[:1].upper() + text[1:]


def differences(per_tld: dict[str, dict[str, Cell]], actions: list[tuple[str, str]], usual: dict[str, Cell], reg: Registrar) -> dict[str, list[str]]:
    """What differs from the usual cells within one group, mapped to its TLDs.
    A reason all of the group's actions share, such as no transfer lock, is
    said once."""
    found: dict[str, list[str]] = defaultdict(list)
    for tld in sorted(per_tld):
        diffs = [(label, per_tld[tld][action]) for action, label in actions if matters(per_tld[tld][action], usual[action])]
        if not diffs:
            continue
        reasons = {say(cell.template, reg, short=True) for _, cell in diffs}
        entities = {cell.entity for _, cell in diffs}
        if len(diffs) == len(actions) and len(reasons) == 1 and "" not in reasons and len(entities) == 1:
            text = f"{WHO[entities.pop()][0]} {sentence_case(reasons.pop())}"
        else:
            parts = []
            for label, cell in diffs:
                reason = say(cell.template, reg, short=True)
                parts.append(f"{WHO[cell.entity][0]} {label}" + (f": {reason}" if reason else ""))
            text = "<br>".join(parts)
        found[text].append(tld)
    return found


# --- pages -------------------------------------------------------------------


def most_common(values):
    return Counter(values).most_common(1)[0][0]


def by_size(groups: dict) -> list:
    return sorted(groups.items(), key=lambda item: (-len(item[1]), item[1][0]))


def render_registrar(key: str, rows: list[dict], tld_types: dict[str, str]) -> str:
    reg = REGISTRARS[key]

    def link(tld: str) -> str:
        return kb_link(tld, tld_types)

    def tlds_of(tlds: list[str]) -> str:
        return ", ".join(map(link, tlds))

    def pattern_link(key: object, tlds: list[str]) -> str:
        return f"[{', '.join(f'.{t}' for t in tlds)}]({PATTERN_ROUTE}/{PATTERNS[key].slug})"

    flows = {row["tld"]: flow_of(row, reg, tld_types) for row in rows}
    for flow in flows.values():
        for step in flow.steps:
            known(step.template)
        known(flow.detail)
    with_steps = {tld: flow for tld, flow in flows.items() if flow.steps}
    if not with_steps:
        raise SystemExit(f"{reg.name}: no TLD has transfer steps")
    cells = {tld: flow.cells(reg) for tld, flow in with_steps.items()}
    for tld, flow in sorted(with_steps.items()):
        hidden = [s for s in flow.steps if s.action not in MATRIX_ACTIONS | {"update_privacy"} and s.entity in ("customer", "registrant", "admin_contact")]
        if hidden:
            raise SystemExit(f"{reg.name}: .{tld} leaves {hidden[0].action} to someone, which the matrix doesn't show: "
                             "add a column to MATRIX_COLUMNS")
    by_pattern: dict[object, list[str]] = defaultdict(list)
    for row in sorted(rows, key=lambda r: r["tld"]):
        if row["tld"] in with_steps:
            by_pattern[pattern_key(row)].append(row["tld"])
    rows_of = by_size(by_pattern)
    first_cells = most_common(cells[t] for t in rows_of[0][1])
    # Every other row lists its TLDs, so the first can stand for the rest.
    first_row = {t for t in rows_of[0][1] if cells[t] == first_cells} if len(rows_of) > 1 else set()
    listed = set(with_steps) - first_row
    table, differing, missed = [], defaultdict(list), []
    for key, tlds in rows_of:
        row_cells = most_common(cells[t] for t in tlds)
        # A TLD that differs is listed only under the table, so a search finds one row for it.
        usual = [t for t in tlds if cells[t] == row_cells]
        shown = pattern_link(key, usual)
        if first_row and usual[0] in first_row:
            shown = f"[Every other TLD]({PATTERN_ROUTE}/{PATTERNS[key].slug}), such as {examples(usual, link)}"
            # A search for their last part would find another row: a sentence after the tables names them.
            missed = [t for t in usual if "." in t and t.rsplit(".", 1)[1] in listed]
        table.append(f"| {shown} | " + " | ".join(row_cells) + " |")
        for tld in tlds:
            if cells[tld] != row_cells:
                differing[(key, cells[tld])].append(tld)
    # Steps whose cell can't say why: their sentence follows the table, under the cell it explains.
    labels = [label for label, _ in MATRIX_COLUMNS]
    column_of = {action: label for label, actions in MATRIX_COLUMNS for action in actions}
    explained: dict[tuple[str, str, str], set[str]] = defaultdict(set)
    for tld, flow in with_steps.items():
        for step in flow.steps:
            if step.template in NOTES:
                label = column_of[step.action]
                explained[(label, cells[tld][labels.index(label)], step.template)].add(tld)
    for (label, cell, note), tlds in explained.items():
        unexplained = sorted(t for t in with_steps if cells[t][labels.index(label)] == cell and t not in tlds)
        if unexplained:
            raise SystemExit(f"{reg.name}: the note {note!r} explains {cell!r} under {label!r} except at {unexplained}")
    no_transfers: dict[str, list[str]] = defaultdict(list)
    for tld in sorted(flows):
        if not flows[tld].steps:
            no_transfers[flows[tld].detail].append(tld)

    lines = [
        f"# Transfer from {reg.name}",
        "",
        f"To transfer a domain from {reg.name}, [connect](/products/connected-registrars/connect) your {reg.name} "
        "account and [request the transfer](/products/connected-registrars/transfer-to-opusdns). Through the API, "
        f"you connect the account with `registrar` set to `{reg.api_value}`, using "
        "[`POST /v1/connect/registrars`](/api-reference#tag/connect/POST/v1/connect/registrars).",
        "",
        "## Steps per TLD",
        "",
        "This page covers every TLD with a page in the [TLD Knowledge Base](/tld-knowledge-base). Search this page for "
        "the ending of your domain, such as `.co.uk`. If it isn't listed, search for its last part, such as `.uk`. If "
        "neither is listed, it is in the first row.",
        "",
        "| TLDs | " + " | ".join(label for label, _ in MATRIX_COLUMNS) + " |",
        "| --- | " + " | ".join(":---:" for _ in MATRIX_COLUMNS) + " |",
        *table,
    ]
    if differing:
        lines += ["", "At these TLDs, some steps differ:", "",
                  "| TLDs | " + " | ".join(label for label, _ in MATRIX_COLUMNS) + " |",
                  "| --- | " + " | ".join(":---:" for _ in MATRIX_COLUMNS) + " |",
                  *(f"| {pattern_link(key, tlds)} | " + " | ".join(found) + " |"
                    for (key, found), tlds in by_size(differing))]
    if missed:
        lines += ["", f"The first row also covers {and_join([link(t) for t in missed])}."]
    for detail, tlds in by_size(no_transfers):
        reason = say(detail, reg, short=True) if detail in SENTENCES else ""
        if not reason:
            raise SystemExit(f"{detail!r}: a flow without steps needs a short reason in SENTENCES")
        lines += ["", no_transfer_line(reason, tlds_of(tlds), len(tlds))
                  + f" See [Transfer to OpusDNS]({OVERVIEW_ROUTE}#{anchor('Steps per TLD')}) for what to do instead."]
    # What explains a column follows the table in the columns' order.
    said: dict[str, list[str]] = defaultdict(list)
    for label, cell, note in sorted(explained):
        said[label].append(f"Where *{label}* shows **{cell}**, {NOTES[note].replace('{r}', reg.name)}")
    lock_column, code_column, approve_column = labels
    if any(s.action == "update_privacy" for flow in flows.values() for s in flow.steps):
        said[lock_column].append(f"At TLDs with a WHOIS privacy service, {reg.name} refuses to remove the lock while privacy "
                          f"is on. Turn it off at {reg.name} first.")
    for tld, flow in sorted(with_steps.items()):
        for step in flow.steps:
            if step.template in SPELLED:
                said[column_of[step.action]].append(step.template.replace("{r}", reg.name).replace("{tld}", link(tld)))
    if any(c[labels.index(code_column)].startswith((WHO["customer"][0], WHO["registrant"][0])) for c in cells.values()):
        said[code_column].append("Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.")
    if any(c.endswith(", optional") for found in cells.values() for c in found):
        said[approve_column].append(f"Where *{approve_column}* ends in **, optional**, the approval only speeds the transfer "
                                    "up. Without an answer, a gTLD registry completes it after five days.")
    lines += [line for label in labels for sentence in said[label] for line in ("", sentence)]

    lines += ["", f"Until you transfer a domain, OpusDNS can make some changes to it at {reg.name}. See "
              f"[What OpusDNS can do at {reg.name}]({MANAGING_ROUTE}#{anchor(reg.name)})."]
    lines.append("")
    return "\n".join(lines)


def pattern_context(tlds: list[str], data: dict, facts: dict[str, RegistrySide]) -> tuple[object, bool, bool]:
    """The pattern's key, and whether its TLDs have a lock and include gTLDs."""
    gtld = any(data["tld_types"].get(t) == "gTLD" for t in tlds)
    locks = {facts[t].lock for t in tlds}
    if len(locks) > 1:
        # Only the push pattern's key leaves the lock out.
        raise SystemExit(f"the TLDs of the {facts[tlds[0]].key} pattern disagree on the transfer lock: add the lock to its key")
    return facts[tlds[0]].key, locks.pop(), gtld


# Who takes an amber step, as the legend names them, in the legend's order.
AMBER_ACTORS = {"you": "You", "holder": "the domain's holder", "admin": "the domain's admin contact"}


def pattern_swimlane(pattern: Pattern, key: object, lock: bool, gtld: bool) -> tuple[str, str]:
    """The pattern's swimlane, in the lanes and colours of the gTLD one, and its text alternative."""
    steps, said, labels, actors = [], [], {}, set()

    def amber(lane: str, text: list[str], sentence: str, actor: str = "you") -> None:
        steps.append((lane, swim.AMBER, text))
        said.append(sentence)
        actors.add(actor)

    if lock:
        amber("reg", ["Unlock the", "domain"], "You unlock the domain at your current registrar.")
    if key == "push":
        steps += [("op", swim.BLUE, ["Record the", "transfer"]), ("reg", swim.PURPLE, ["Push the", "domain"]),
                  ("ry", swim.TEAL, ["Transfer", "the domain"])]
        said += ["OpusDNS records the transfer.", "Your current registrar pushes the domain to OpusDNS's tag.",
                 "The registry transfers the domain."]
    else:
        code, approval, _ = key
        if code == "registrar":
            amber("reg", ["Get the", "auth code"], "You get the auth code at your current registrar.")
        elif code == "holder":
            amber("ry", ["Holder gets", "auth code"], "The domain's holder gets the auth code from the registry.", "holder")
        steps.append(("op", swim.BLUE, ["Request", "transfer"]))
        said.append("OpusDNS requests the transfer at the registry.")
        if approval:
            steps.append(("ry", swim.TEAL, ["Transfer", "pending"]))
            said.append("The transfer is pending at the registry.")
            if approval == "vote":
                amber("ry", ["Holder can", "approve"], "The registry emails the domain's holder, who can approve it.", "holder")
                steps.append(("reg", swim.PURPLE, ["Can", "approve"]))
                labels[len(steps) - 1] = "either is enough"
                said.append("Your current registrar can approve it too. Either approval is enough.")
            elif key in TIMED:
                steps.append(("reg", swim.PURPLE, ["Approve", "or deny"] if TIMED[key].deny else ["Can", "approve"]))
                labels[len(steps) - 1] = TIMED[key].label
                said.append("Your current registrar approves or denies it." if TIMED[key].deny else "Your current registrar can approve it.")
            elif approval == "registrar":
                steps.append(("reg", swim.PURPLE, ["Approve", "or deny"]))
                said.append("Your current registrar approves or denies it.")
                if gtld:
                    labels[len(steps) - 1] = "within 5 days at gTLDs"
                    said[-1] = said[-1][:-1] + ", within five days at gTLDs."
            elif approval == "holder":
                amber("ry", ["Holder", "approves"], "The domain's holder approves it by email.", "holder")
            else:
                amber("ry", ["Admin", "approves"], "The domain's admin contact approves it by email.", "admin")
        steps.append(("ry", swim.TEAL, ["Transfer", "the domain"]))
        said.append({None: "The registry transfers the domain without an approval.",
                     "vote": "The registry transfers the domain at once if the holder approves, or after five days if only "
                             "your current registrar does. Without an approval, it rejects the transfer after five days."}
                    .get(approval, " ".join(filter(None, [f"The registry transfers the domain once your current registrar "
                                                          f"approves it, or after {TIMED[key].wait} without an answer.",
                                                          TIMED[key].refusal])) if key in TIMED
                         else "The registry transfers the domain."))
    steps.append(("op", swim.BLUE, ["In your", "account"]))
    said.append("The domain is in your OpusDNS account.")
    who = " or ".join(name for actor, name in AMBER_ACTORS.items() if actor in actors)
    names = {swim.AMBER: sentence_case(who), swim.PURPLE: "Your current registrar", swim.TEAL: "The registry", swim.BLUE: "OpusDNS"}
    used = {colour for _, colour, _ in steps}
    legend = [(colour, name) for colour, name in names.items() if colour in used]
    alt = "Swimlane in three lanes: your current registrar, the registry and OpusDNS. " + " ".join(said)
    labels = {i: escape(label) for i, label in labels.items()}
    return swim.svg(escape(f"{pattern.title}: a transfer to OpusDNS"), escape(alt), swim.LANES, steps, legend, None, labels), alt


def render_pattern(pattern: Pattern, tlds: list[str], data: dict, facts: dict[str, RegistrySide]) -> str:
    tld_types = data["tld_types"]
    key, lock, gtld = pattern_context(tlds, data, facts)

    def link(tld: str) -> str:
        return kb_link(tld, tld_types)

    gtlds = [t for t in tlds if tld_types.get(t) == "gTLD"]
    cctlds = [t for t in tlds if t not in gtlds]
    named = [f"{len(gtlds)} gTLDs, such as {examples(gtlds, link)}" if len(gtlds) > 20 else ", ".join(map(link, gtlds))] if gtlds else []
    if cctlds:
        named.append(("these ccTLDs: " if gtlds else "") + ", ".join(map(link, cctlds)))
    lines = [f"# {pattern.title if key == GTLD_KEY else f'Transfer {pattern.title} to OpusDNS'}", "", pattern_intro(key, pattern, len(tlds), lock)]
    for tld in (t for t in tlds if t in UPCOMING):
        lines += ["", *callout("info", f"{link(tld)}: {UPCOMING[tld][1]}")]
    _, alt = pattern_swimlane(pattern, key, lock, gtld)
    lines += ["", f"![{alt}](/images/{SWIMLANES.name}/{pattern.slug}.svg)"]
    steps = pattern_steps(key, lock, gtld, bool(cctlds))
    lines += ["", "## Steps", "", *[f"{i}. {step}" for i, step in enumerate(steps, 1)]]
    lines += ["", "With a connected account, OpusDNS takes some of these steps for you. Which ones depends on your "
              f"registrar. Its page shows them: see [Your registrar]({OVERVIEW_ROUTE}#{anchor('Your registrar')})."]
    lines += ["", "## TLDs" if len(tlds) > 1 else "## TLD", "", sentence_case(", and ".join(named)) + ".", "",
              ("Each TLD's page" if len(tlds) > 1 else "The TLD's page") + " in the TLD Knowledge Base has its transfer "
              "rules, such as its transfer lock and how long a transfer takes."]
    by_registry: dict[str, list[str]] = defaultdict(list)
    sites: dict[str, list[str]] = defaultdict(list)
    for tld in tlds:
        registry = registry_of(tld, tld_types)
        if registry:
            by_registry[registry[0]].append(tld)
            if registry[1]:
                sites[registry[0]].append(registry[1])
    if by_registry:
        one = len(by_registry) == 1
        lines += ["", "## Registry" if one else "## Registries", "",
                  ("Who runs the registry of " + ("this TLD:" if len(tlds) == 1 else "these TLDs:")) if one
                  else "Who runs the registries of these TLDs:", ""]
        for name, found in sorted(by_registry.items(), key=lambda item: (-len(item[1]), item[0].lower())):
            # A list is cut only where it saves more than one name.
            shown = ", ".join(map(link, found if len(found) <= 6 else found[:5])) + (f" and {len(found) - 5} more" if len(found) > 6 else "")
            # One registry can name a website per TLD: the one most of them name.
            lines.append(f"- {f'[{name}]({most_common(sites[name])})' if sites[name] else name}: {shown}")
    lines.append("")
    return "\n".join(lines)


def anchor(heading: str) -> str:
    """The id Scalar gives a heading of letters, digits and spaces."""
    return re.sub(r"[^a-z0-9]+", "-", heading.lower()).strip("-")


def render_managing(data: dict) -> str:
    tld_types = data["tld_types"]
    keys = sorted(data["registrars"], key=registrar_order)
    per = {k: {row["tld"]: manage_cells(row, REGISTRARS[k]) for row in data["registrars"][k]} for k in keys}
    usual = {k: {a: most_common(c[a] for c in per[k].values()) for _, a, _ in MANAGE_ACTIONS} for k in keys}
    shown = {k: {a: usual_cell(per[k], a, usual[k][a], REGISTRARS[k]) for _, a, _ in MANAGE_ACTIONS} for k in keys}
    exceptions = {a for k in keys for _, a, _ in MANAGE_ACTIONS if any(matters(c[a], usual[k][a]) for c in per[k].values())}
    same = [(a, label) for _, a, label in MANAGE_ACTIONS if len({shown[k][a][0] for k in keys}) == 1 and a not in exceptions]
    varying = [(a, label) for _, a, label in MANAGE_ACTIONS if (a, label) not in same]
    lines = [
        "# What OpusDNS can do per registrar",
        "",
        "Until you transfer a domain to OpusDNS, it stays at your current registrar. OpusDNS syncs it from there "
        "and makes some changes there for you. This page shows which ones, for each registrar.",
        "",
        "You request a change with [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference}): "
        "the [transfer lock](/products/domains/manage#transfer-lock) or the nameservers, one of them per request. "
        "[Domains at another registrar](/products/domains/external-registrar) has the request, the rules, "
        "the answers and the errors.",
        "",
        legend({shown[k][a][0] for k in keys for _, a, _ in MANAGE_ACTIONS}
               | {WHO[c[a].entity][0] for k in keys for c in per[k].values() for _, a, _ in MANAGE_ACTIONS} | {"↗️"}),
    ]
    if same:
        lines += ["", "## At every registrar", "", *[f"- {shown[keys[0]][a][0]} {label}" for a, label in same]]
    if varying:
        lines += ["", "## Depends on the registrar", "",
                  "| Registrar | " + " | ".join(label for _, label in varying) + " |",
                  "| --- | " + " | ".join(":---:" for _ in varying) + " |",
                  *[f"| [{REGISTRARS[k].name}](#{anchor(REGISTRARS[k].name)}) | " + " | ".join(shown[k][a][0] for a, _ in varying) + " |"
                    for k in keys]]
    for k in keys:
        reg = REGISTRARS[k]
        lines += ["", f"## {reg.name}", "",
                  f"To transfer a domain from {reg.name}, see [Transfer from {reg.name}]({REGISTRAR_ROUTE}/{reg.slug})."]
        for group, title in MANAGE_GROUPS.items():
            actions = [(action, label) for g, action, label in MANAGE_ACTIONS if g == group]
            if all((action, label) in same for action, label in actions):
                continue
            lines += ["", f"**{title}**", "", "| Action | Note |", "| --- | --- |"]
            lines += [f"| {shown[k][action][0]} {label} | {shown[k][action][1]} |" for action, label in actions]
            found = differences(per[k], actions, usual[k], reg)
            if found:
                lines += ["", "TLDs where this differs:", "", "| TLDs | What differs |", "| --- | --- |"]
                lines += [f"| {', '.join(kb_link(t, tld_types) for t in tlds)} | {text} |" for text, tlds in by_size(found)]
    lines.append("")
    return "\n".join(lines)


def render_overview(data: dict, facts: dict[str, RegistrySide]) -> str:
    keys = sorted(data["registrars"], key=registrar_order)
    without = sorted(tld for tld, side in facts.items() if side.key is None)
    tld_types = data["tld_types"]
    lines = [
        "# Transfer to OpusDNS",
        "",
        "Transferring a domain from another registrar to OpusDNS takes a few steps at that registrar, "
        "at the registry and at OpusDNS.",
        "",
        "## How a gTLD transfer works",
        "",
        f"![{pattern_swimlane(PATTERNS[GTLD_KEY], GTLD_KEY, True, True)[1]}](/images/{SWIMLANES.name}/{PATTERNS[GTLD_KEY].slug}.svg)",
        "",
        link_tlds(ICANN_TEXT, tld_types),
        "",
        "## ccTLDs",
        "",
        link_tlds(CCTLD_TEXT, tld_types),
        "",
        "## Steps per TLD",
        "",
        *steps_per_tld(facts, tld_types),
        *(["", " ".join([no_transfer_line("no transfers", ", ".join(kb_link(t, tld_types) for t in without), len(without)),
                          f"To transfer such a domain to OpusDNS, contact [OpusDNS support]({SUPPORT_URL})."])] if without else []),
        "",
        "## With a connected account",
        "",
        "If you have [connected](/products/connected-registrars/connect) your account at the current "
        "registrar, you can usually request the transfer without the auth code. OpusDNS then removes the "
        "transfer lock, gets the auth code and approves the transfer at that registrar, where it can. "
        "[Transfer a connected domain to OpusDNS](/products/connected-registrars/transfer-to-opusdns) "
        "describes each step.",
        "",
        *callout("warning", "**Some steps stay with you or the domain's holder.** Where OpusDNS can't take a step at "
                 f"the registrar, you take it there. The [page for your registrar](#{anchor('Your registrar')}) lists "
                 "these steps. Read it before you start a transfer."),
        "",
        "## Your registrar",
        "",
        "Each registrar has its own page in these docs. It shows which steps OpusDNS takes there and at "
        "which TLDs they differ. These steps follow the registrar's API documentation. Not every step has "
        "been tested with a real domain at every registrar yet. "
        f"[What OpusDNS can do per registrar]({MANAGING_ROUTE}) "
        "shows what OpusDNS can do with your domain there until you transfer it.",
        "",
        *[f"- [{REGISTRARS[k].name}]({REGISTRAR_ROUTE}/{REGISTRARS[k].slug})" for k in keys],
        "",
    ]
    return "\n".join(lines)


def nav_page(title: str, filepath: str, **extra) -> dict:
    return {"type": "page", "title": title, **extra, "filepath": filepath, "showInSidebar": True}


def update_config(config_path: Path, keys: list[str], patterns: list[Pattern]) -> bool:
    raw = config_path.read_text(encoding="utf-8")
    config = json.loads(raw)
    navigation = config["navigation"]
    tabs = navigation["tabs"]
    if not any(tab.get("to") == ROUTE for tab in tabs):
        after = next(i for i, tab in enumerate(tabs) if tab.get("to") == "/tld-knowledge-base")
        tabs.insert(after + 1, dict(TAB))
    by_pattern = {f"/{pattern.slug}": nav_page(pattern.title, f"content/transfers/patterns/{pattern.slug}.md") for pattern in patterns}
    navigation["routes"][ROUTE] = {
        "type": "group",
        "title": TAB["title"],
        "icon": TAB["icon"],
        "children": {
            "/overview": nav_page("Transfer to OpusDNS", "content/transfers/index.md", icon=TAB["icon"]),
            PATTERN_ROUTE.removeprefix(ROUTE): {"type": "group", "title": "Steps per TLD", "children": by_pattern},
            REGISTRAR_ROUTE.removeprefix(ROUTE): {
                "type": "group",
                "title": "Registrars",
                "children": {
                    f"/{REGISTRARS[key].slug}": nav_page(REGISTRARS[key].name, f"content/transfers/registrars/{REGISTRARS[key].slug}.md")
                    for key in sorted(keys, key=registrar_order)
                },
            },
        },
    }
    new_raw = json.dumps(config, indent=2, ensure_ascii=False) + "\n"
    if new_raw == raw:
        return False
    config_path.write_text(new_raw, encoding="utf-8")
    return True


def public(data: dict) -> dict:
    """The export's TLDs with a TLD Knowledge Base page. The others are disabled, provisioned
    by hand, or not published yet (scripts/tld_knowledge_base/excluded_tlds.txt)."""
    types = {tld: kind for tld, kind in data["tld_types"].items() if kb_path(tld, data["tld_types"])}
    every = set(data["tld_types"]).union(*({row["tld"] for row in rows} for rows in data["registrars"].values()))
    left_out = sorted(every - set(types))
    if left_out:
        print(f"left out {len(left_out)} TLDs without a Knowledge Base page: {', '.join(left_out)}")
    return {"tld_types": types,
            "registrars": {k: [row for row in rows if row["tld"] in types] for k, rows in data["registrars"].items()}}


def main(argv: list[str] | None = None) -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--input", type=Path, required=True, help="The registrar capability export (JSON)")
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--config", type=Path, default=DEFAULT_CONFIG)
    parser.add_argument("--tld-pages-file", type=Path, default=TRANSFER_PAGES_FILE)
    parser.add_argument("--managing-page", type=Path, default=MANAGING_PAGE)
    parser.add_argument("--swimlanes", type=Path, default=SWIMLANES)
    args = parser.parse_args(argv)
    data = public(json.loads(args.input.read_text(encoding="utf-8")))
    data["registrars"] = {k: v for k, v in data["registrars"].items() if k not in EXCLUDED}
    unknown = set(data["registrars"]) - set(REGISTRARS)
    if unknown:
        raise SystemExit(f"unknown registrars {sorted(unknown)}: add them to REGISTRARS")
    every = set().union(*({row["tld"] for row in rows} for rows in data["registrars"].values()))
    for key, rows in data["registrars"].items():
        missing = sorted(every - {row["tld"] for row in rows})
        if missing:
            raise SystemExit(f"{REGISTRARS[key].name}: the export has no answer for {missing}, so its page can't say \"every other TLD\"")
    facts = registry_facts(data)
    patterns = ordered_patterns(facts)
    pages = {"index.md": render_overview(data, facts)}
    swimlanes: dict[str, str] = {}
    for pattern, tlds in patterns:
        pages[f"patterns/{pattern.slug}.md"] = render_pattern(pattern, tlds, data, facts)
        swimlanes[f"{pattern.slug}.svg"] = pattern_swimlane(pattern, *pattern_context(tlds, data, facts))[0]
    for key, rows in data["registrars"].items():
        pages[f"registrars/{REGISTRARS[key].slug}.md"] = render_registrar(key, rows, data["tld_types"])
    for name, text in pages.items():
        (args.output / name).parent.mkdir(parents=True, exist_ok=True)
        (args.output / name).write_text(text, encoding="utf-8")
    links = {
        tld: {"title": PATTERNS[side.key].title, "path": f"{PATTERN_ROUTE}/{PATTERNS[side.key].slug}"}
        for tld, side in sorted(facts.items()) if side.key is not None
    }
    args.managing_page.write_text(render_managing(data), encoding="utf-8")
    args.swimlanes.mkdir(parents=True, exist_ok=True)
    for name, text in swimlanes.items():
        (args.swimlanes / name).write_text(text, encoding="utf-8")
    args.tld_pages_file.write_text(json.dumps(links, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    update_config(args.config, list(data["registrars"]), [pattern for pattern, _ in patterns])
    stale = sorted(str(p.relative_to(args.output)) for p in args.output.rglob("*.md") if str(p.relative_to(args.output)) not in pages)
    stale += sorted(p.name for p in args.swimlanes.glob("*.svg") if p.name not in swimlanes)
    if stale:
        raise SystemExit(f"pages no longer generated, remove them: {stale}")


if __name__ == "__main__":
    main()
