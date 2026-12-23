# Transfer a connected domain to OpusDNS

You can transfer a domain to OpusDNS from a
[connected account](/products/connected-registrars/connect). OpusDNS removes the
transfer lock and gets the auth code at your current registrar, so you usually
don't need to send `auth_code`.

Some registrars and TLDs need a step from you.
[Transfers](/transfers/overview#your-registrar) lists them.

## When this applies

The domain must be in **exactly one** of your connected accounts, and it must not
have a transfer to OpusDNS under way or done.

Otherwise the request is an ordinary [transfer](/products/domains/transfer). If
the TLD needs an auth code, you have to send it. Without it, OpusDNS returns
`422 ERROR_POLICY_VALIDATION`.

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

[Transfer a domain](/products/domains/transfer) explains the contacts, period,
nameservers and monitoring.

## What OpusDNS does at your current registrar

![Swimlane in three lanes: your current registrar, the registry and OpusDNS. You send the transfer request. OpusDNS then checks the statuses, removes the transfer lock and gets the auth code at your current registrar, requests the transfer at the registry and approves it at your current registrar. The registry transfers the domain, and it is in your OpusDNS account. Where OpusDNS can't take a step at your registrar, you take it there yourself.](/images/connected-domain-transfer.svg)

The picture shows a gTLD transfer, such as [.com](/tld-knowledge-base/gtlds/com).
Other TLDs can have different steps.

OpusDNS first checks your request and reserves the price. It then prepares the
domain at your current registrar:

1. **Check the domain.** The transfer stops if the domain has the status
   `serverTransferProhibited`, `redemptionPeriod`, `pendingDelete`,
   `pendingRestore` or `pendingTransfer`. Nothing has changed at the registrar
   at that point.
2. **Remove the transfer lock.** The transfer stops if the registrar refuses or
   OpusDNS can't change the lock there. At some registrars, OpusDNS can't see the
   lock and leaves it as it is. In both cases, remove the lock at the registrar
   yourself. A registry refuses to transfer a locked domain.
3. **Get the auth code.** OpusDNS skips this step if you sent `auth_code` or the
   TLD doesn't need one. The transfer stops if OpusDNS can't get the code. Send it
   yourself in that case.

If the transfer stops at one of these steps, OpusDNS usually returns
`409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED`. See
[When your current registrar refuses](#when-your-current-registrar-refuses).

Next, OpusDNS requests the transfer at the registry. Once the registry has
transferred the domain, OpusDNS sets the transfer lock if the TLD has one. It also
stops syncing the domain from the connected account.

### If the transfer fails

If the transfer request fails, OpusDNS sets the transfer lock it removed again. If
the registry doesn't answer, the lock stays off because the transfer may still go
through.

If the transfer is rejected or cancelled later, the lock also stays off. Set it
again at your current registrar.

## What depends on the registrar and the TLD

| Step | TLD | Registrar |
| --- | --- | --- |
| Remove the lock | Some TLDs have no transfer lock. | OpusDNS only removes a lock it can see. |
| Get the auth code | Some TLDs need no auth code, such as [.lu](/tld-knowledge-base/cctlds/lu). At others, the registry generates it or sends it only to the domain's holder. | At some registrars, OpusDNS can't get the code. Some only email it to the holder. |
| Approve the transfer | Some TLDs need no approval. | Some registrars can't approve through OpusDNS. |
| Push the domain | Only [.uk](/tld-knowledge-base/cctlds/uk) uses a push. | Some registrars can't push through OpusDNS. |

### Approval

If the TLD lets your current registrar approve a transfer, OpusDNS approves it
there when it can. A gTLD transfer then doesn't have to wait five days. Without
this approval, the usual
[transfer timeline](/products/domains/transfer#transfer-timeline) applies.

At [.co.za](/tld-knowledge-base/cctlds/co.za), [.net.za](/tld-knowledge-base/cctlds/net.za),
[.org.za](/tld-knowledge-base/cctlds/org.za) and [.web.za](/tld-knowledge-base/cctlds/web.za), the
registry also emails the domain's holder. The result depends on who approves:

| Approval | Result |
| --- | --- |
| The holder approves | The transfer completes at once. |
| Only the registrar approves | The transfer completes after five days. |
| Nobody approves | The registry rejects the transfer after five days. |

### .uk domains

A [.uk](/tld-knowledge-base/cctlds/uk) transfer needs no auth code. OpusDNS asks your current
registrar to push the domain to OpusDNS's Nominet tag, `OPUSDNS`. If OpusDNS can't
do that at your registrar, push the domain there yourself. See
[.uk operations](/products/tld-operations/uk).

From 11 May 2027, Nominet replaces the push with an auth code. The domain must then
be unlocked, and the transfer completes at once. See
[Nominet's FAQ](https://registrars.nominet.uk/registry/dot-uk/faq/).

## When your current registrar refuses

| Response | Meaning | What to do |
| --- | --- | --- |
| `409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED` with `prohibiting_statuses` | A status prevents the transfer. | Resolve it at the registrar, then try again. |
| `409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED` with `registrar` | The registrar refused one of the steps. `reason` tells you which one. | Resolve it at the registrar. If the auth code is missing, send `auth_code` yourself. |
| `409 ERROR_REGISTRAR_BLOCKED` | A setting at the registrar prevents the change. `blocker` names it, for example `whois_privacy`. | Change the setting at the registrar, then try again. For `whois_privacy`, turn off WHOIS privacy. |
| `422 ERROR_REGISTRAR_CREDENTIAL_REJECTED` | The registrar rejected the login details or refused access, for example because OpusDNS's IP address isn't allowed. | [Update the login details](/api-reference#tag/connect/PUT/v1/connect/registrars/{registrar_credential_id}) or allow access at the registrar, then try again. |
| `503 ERROR_DOMAIN_REGISTRAR_UNAVAILABLE` | The registrar couldn't be reached. | Try again after the time in `Retry-After`. |

## Related API Reference

- [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer)
- [`GET /v1/connect/registrars`](/api-reference#tag/connect/GET/v1/connect/registrars)
- [`PUT /v1/connect/registrars/{registrar_credential_id}`](/api-reference#tag/connect/PUT/v1/connect/registrars/{registrar_credential_id})
