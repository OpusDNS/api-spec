# Retrieve a connected domain

The domains your organization holds through a
[connected registrar account](/products/connected-registrars/connect) are
listed with your other domains. OpusDNS reads them from the registrar in a
sync.

## List your connected domains

Filter the domain list by `account_type`. Add `include=connected_account` to see
which account holds each domain:

```bash
curl --get "$OPUSDNS_API_BASE/v1/domains" \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --data-urlencode "account_type=ras" \
  --data-urlencode "include=connected_account"
```

Each domain in `results` names its account:

```json
{
  "domain_id": "dom_01h45ytscbebyvny4gc8cr8ma2",
  "name": "example.com",
  "connected_account": {
    "type": "ras",
    "registrar_credential_id": "registrar_credential_01h45ytscbebyvny4gc8cr8ma2",
    "name": "Main account",
    "registrar": "INTERNETX",
    "transfer_on_renewal": false
  }
}
```

| Filter | Keeps |
| --- | --- |
| `account_type=ras` | The domains held through a connected registrar account. |
| `account_type=ras&account_type_mode=match_none` | Every other domain. |
| `registrar_credential_id` | The domains of one connected account. Can be repeated. |
| `registrar` | The domains at one registrar, for example `OPENSRS`. Can be repeated. |

The other filters, such as `tld`, `expires_before` or `nameserver`, work as for
any domain.

## Retrieve one domain

Use the name or the `domain_id`:

```bash
curl --get "$OPUSDNS_API_BASE/v1/domains/example.com" \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --data-urlencode "include=connected_account"
```

Your organization can hold the same name more than once, for example through
two connected accounts. Then the name returns `409 ERROR_DOMAIN_NOT_UNIQUE`,
and `colliding_domains` lists the `domain_id` of each. Use the `domain_id`
instead.

## What the data shows

Each sync reads the nameservers, the contacts, the statuses, the transfer lock
and the expiry date from the registrar, and the registration date where the
registrar shows it. Where a registrar doesn't report a value, OpusDNS keeps the
last one it had.

| Field | For a connected domain |
| --- | --- |
| `connected_account` | The account that holds the domain. Its `transfer_on_renewal` setting decides [what a renewal does](/products/connected-registrars/renew). Shown with `include=connected_account`. |
| `status_tags` | Includes `EXTERNAL`. Shown with `include=tags`. |
| `transfer_lock` | The lock at the registrar. [What OpusDNS can do per registrar](/products/connected-registrars/registrars) shows where OpusDNS can see it. |
| `read_only` | Normally `false`. When it is `true`, OpusDNS accepts no changes for the domain. |

## Keep the data current

OpusDNS syncs most connected accounts once a day. To refresh sooner,
[start a sync](/products/connected-registrars/connect)
for the account. A change you make
[through OpusDNS](/products/domains/external-registrar) is stored as soon as the
registrar confirms it.

After you disconnect an account, OpusDNS removes its domains in the
background.

## Related API Reference

- [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains)
- [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference})
- [`POST /v1/connect/registrars/{registrar_credential_id}/sync`](/api-reference#tag/connect/POST/v1/connect/registrars/{registrar_credential_id}/sync)
