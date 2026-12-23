# Transfer a connected domain to OpusDNS

If your organization holds a domain through a
[connected registrar account](/products/connected-registrars/connect), OpusDNS
prepares the domain at that registrar itself when the transfer runs. At most
registrars it also gets the auth code there, so you can leave `auth_code` out
of the transfer request. Where it can't, send the code yourself:
[Transfers](/transfers/overview#your-registrar) lists where that is.

## When this applies

OpusDNS prepares the domain at the connected registrar when:

- your organization holds the domain through **exactly one** connected account,
  and
- OpusDNS isn't the domain's registrar yet: no transfer of it to OpusDNS is
  under way or done.

Otherwise the request is an ordinary [transfer](/products/domains/transfer). At
a TLD that needs an auth code, OpusDNS refuses it without one, with
`422 ERROR_POLICY_VALIDATION`. If the domain shows up in two connected accounts,
send the auth code yourself.

## Start the transfer

Send the same request as for any [transfer](/products/domains/transfer), without
`auth_code`:

```bash
curl "$OPUSDNS_API_BASE/v1/domains/transfer" \
  --request POST \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "name": "example.com",
    "contacts": {
      "registrant": "contact_01h45ytscbebyvny4gc8cr8ma2",
      "admin": "contact_01h45ytscbebyvny4gc8cr8ma2",
      "tech": "contact_01h45ytscbebyvny4gc8cr8ma2",
      "billing": "contact_01h45ytscbebyvny4gc8cr8ma2"
    },
    "renewal_mode": "renew"
  }'
```

Contacts, period, nameservers and monitoring work as described in
[Transfer a domain](/products/domains/transfer).

## What OpusDNS does at the connected registrar

![Swimlane in three lanes: your current registrar, the registry and OpusDNS. You send the transfer request. OpusDNS then checks the statuses, removes the transfer lock and gets the auth code at your current registrar, requests the transfer at the registry and approves it at your current registrar. The registry transfers the domain, and it is in your OpusDNS account. Where OpusDNS can't take a step at your registrar, you take it there yourself.](/images/connected-domain-transfer.svg)

The swimlane shows a gTLD transfer, such as a [.com](/tld-knowledge-base/gtlds/com) transfer.
Which steps apply depends on the TLD and your registrar:
[Transfers](/transfers/overview#your-registrar) lists them for every registrar and TLD.

Once the request has passed every check and the price is reserved, and before
the transfer goes to the registry, OpusDNS:

1. **Reads the domain at the connected registrar.** If the registrar reports
   `serverTransferProhibited`, `redemptionPeriod`, `pendingDelete`,
   `pendingRestore` or `pendingTransfer`, the transfer stops with
   `409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED`, and `prohibiting_statuses` lists
   them. Nothing has changed at the registrar at that point.
2. **Removes the transfer lock, where it sees one.** If the registrar refuses,
   or OpusDNS can't change the lock there, the transfer stops with
   `409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED`, and `reason` says so. If OpusDNS
   doesn't read the lock at the registrar, it changes nothing. In both cases,
   remove the lock at the registrar yourself, because a registry refuses to
   transfer a locked domain.
3. **Gets the auth code, where the TLD needs one.** If you send `auth_code`,
   OpusDNS uses yours and doesn't get one. Where the page for your registrar
   under [Transfers](/transfers/overview#your-registrar) shows that OpusDNS
   doesn't get the code, send it yourself. Otherwise the transfer stops with
   `409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED`.

Once the registry has transferred the domain, OpusDNS completes the transfer in
your account, sets the transfer lock where the TLD has one, and stops syncing the
domain from the connected registrar.

If the transfer request fails, and OpusDNS knows that the registry holds no
transfer of the domain, it sets the transfer lock it removed again. A transfer that is
rejected or cancelled later leaves the lock off: set it again at the registrar.

## What depends on the registrar and the TLD

| Step | Depends on |
| --- | --- |
| Remove the lock | The TLD: not every registry has a transfer lock. The registrar: OpusDNS removes only a lock it reads there. |
| Get the auth code | The TLD: some need none, such as [.lu](/tld-knowledge-base/cctlds/lu). At some, the registry generates it, or sends it only to the domain's holder. The registrar: whether OpusDNS can read the code there, or the registrar emails it to the holder. |
| Approve the transfer | The TLD: some complete a transfer without approval. The registrar: whether it can approve through OpusDNS. |
| Push the domain ([.uk](/tld-knowledge-base/cctlds/uk)) | The TLD: [.uk](/tld-knowledge-base/cctlds/uk) transfers by push instead of request and approval. The registrar: whether it can push through OpusDNS. |

### Approval

Where the TLD lets your current registrar approve a transfer, OpusDNS asks the
connected registrar to approve it once the transfer is requested. At gTLDs, the
transfer then doesn't wait for the five days to pass. If that registrar can't approve it
through OpusDNS, the transfer completes as any other: see the
[transfer timeline](/products/domains/transfer#transfer-timeline).

At [.co.za](/tld-knowledge-base/cctlds/co.za), [.net.za](/tld-knowledge-base/cctlds/net.za),
[.org.za](/tld-knowledge-base/cctlds/org.za) and [.web.za](/tld-knowledge-base/cctlds/web.za), the
registry also emails the domain's holder. If the holder approves, the transfer
completes at once. If only the registrar approves, it completes after five
days. Without an approval, the registry rejects it after five days.

### .uk domains

A [.uk](/tld-knowledge-base/cctlds/uk) transfer needs no auth code. OpusDNS records the transfer and asks the
connected registrar to push the domain to OpusDNS's Nominet tag, `OPUSDNS`. If
that registrar can't push it through OpusDNS, push it to `OPUSDNS` there
yourself. See [.uk operations](/products/tld-operations/uk).

From 11 May 2027, Nominet replaces the push with an auth code. A [.uk](/tld-knowledge-base/cctlds/uk)
transfer then needs an unlocked domain and the auth code, and completes at once. See
[Nominet's FAQ](https://registrars.nominet.uk/registry/dot-uk/faq/).

## When the connected registrar refuses

| Response | Meaning | What to do |
| --- | --- | --- |
| `409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED` with `prohibiting_statuses` | A status prevents the transfer. | Resolve it at the registrar, then try again. |
| `409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED` with `registrar` | The registrar refused to report the domain, remove the lock or hand out the auth code. `reason` says which, `registrar` names the registrar. | Resolve it at the registrar. If it refused to hand out the auth code, send `auth_code` yourself. |
| `409 ERROR_REGISTRAR_BLOCKED` | A setting on the domain at the registrar refuses the change. `blocker` names it, for example `whois_privacy`. | Change the setting at the registrar (for `whois_privacy`, turn WHOIS privacy off), then try again. |
| `422 ERROR_REGISTRAR_CREDENTIAL_REJECTED` | The registrar rejected the connected account's login details or refused access, for example because OpusDNS's IP address isn't allowed. | [Update the login details](/api-reference#tag/connect/PUT/v1/connect/registrars/{registrar_credential_id}), then try again. |
| `503 ERROR_DOMAIN_REGISTRAR_UNAVAILABLE` | The registrar couldn't be reached. | Try again after the time in `Retry-After`. |

## Related API Reference

- [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer)
- [`GET /v1/connect/registrars`](/api-reference#tag/connect/GET/v1/connect/registrars)
- [`PUT /v1/connect/registrars/{registrar_credential_id}`](/api-reference#tag/connect/PUT/v1/connect/registrars/{registrar_credential_id})
