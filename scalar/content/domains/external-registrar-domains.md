# Domains at another registrar

When you connect an account you hold at another registrar, OpusDNS mirrors the
domains in that account into your portfolio. A mirrored domain carries the
`EXTERNAL` [status tag](/automation/tags/status-tags) and stays registered at
that registrar: OpusDNS does not sponsor it.

You can change a mirrored domain's transfer lock and its nameservers with
`PATCH /v1/domains/{domain_reference}`. OpusDNS forwards the change to the
registrar that holds the domain and records it once the registrar has
confirmed it. At some registrars you can also
[renew the domain](#renew-a-domain) there.

## What you can change

A `PATCH` on a mirrored domain accepts one of these per request:

| Change | Request body |
| --- | --- |
| Transfer lock | `status_changes` adding or removing `clientTransferProhibited` |
| Nameservers | `nameservers`, the complete set the domain should delegate to |

Everything else is refused with `422` before anything is sent to the
registrar:

- **Any other field**, such as `contacts`, `renewal_mode` or `auth_code`, and
  any change to a status other than `clientTransferProhibited`. The error code is
  `ERROR_DOMAIN_UPDATE_NOT_SUPPORTED_BY_REGISTRAR`, and its `detail` names every
  field that cannot be changed.
- **The transfer lock and the nameservers in one request**, also with
  `ERROR_DOMAIN_UPDATE_NOT_SUPPORTED_BY_REGISTRAR`. OpusDNS sends the lock to
  the registrar in a call of its own, so send the two changes as separate
  requests.
- **A change the registrar does not support**, with the same code. See
  [Supported registrars](#supported-registrars).

A request that changes nothing at the registrar, such as locking a domain that
is already locked, is answered with `200` and the domain; nothing is sent.

<scalar-callout type="info">
Use <code>status_changes</code> for the lock. <code>statuses</code> replaces the whole list, so any other status the registrar reports for the domain would count as a change OpusDNS cannot forward, and the request would be refused. The <code>transfer_lock</code> field is read-only: sent in the request body it is ignored.
</scalar-callout>

### Nameserver rules

- Send hostnames only. Glue records (`ip_addresses`) cannot be set on a
  domain held at another registrar and are refused with `422`.
- Send between 2 and 13 nameservers. Where OpusDNS knows the TLD's own limits,
  the narrower range applies. Some registrars take fewer, see
  [Supported registrars](#supported-registrars).
- Hostnames are sent to the registrar in lowercase ASCII without a trailing
  dot. An internationalized hostname is sent in its `xn--` form. The same
  hostname listed twice, in any spelling, is refused with `422`.

These checks answer `422` with the code `ERROR_POLICY_VALIDATION`, one entry
per problem.

## Lock or unlock a domain

Lock the domain against transfers:

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.com" \
  --request PATCH \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "status_changes": {
      "add": ["clientTransferProhibited"]
    }
  }'
```

Remove the lock, for example before you move the domain to another
registrar:

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.com" \
  --request PATCH \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "status_changes": {
      "remove": ["clientTransferProhibited"]
    }
  }'
```

## Set nameservers

Pass the full set of nameservers you want. The registrar replaces the
existing set:

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.com" \
  --request PATCH \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "nameservers": [
      { "hostname": "ns1.opusdns.com" },
      { "hostname": "ns2.opusdns.net" }
    ]
  }'
```

## Responses

### Change made

When the registrar confirms the change, the response is `200` with the
domain, which already shows the new `transfer_lock` or `nameservers`.

### Changes completed in the background

Some registrars take a change but finish it later, for example a nameserver
change they process as a job. The response is then `202`:

```json
{
  "name": "example.com",
  "status": "update_pending",
  "request_id": "job_01kbxk0w2mfcgr2h9xq0a3wq7d"
}
```

| Field | Description |
| --- | --- |
| `name` | The domain the update was requested for. |
| `status` | Always `update_pending`. |
| `request_id` | Identifies this update. Its outcome event carries the same value. |

While the change is completing:

- The domain carries the `UPDATE_PENDING` [status tag](/automation/tags/status-tags)
  (request `include=tags` to see it).
- A further `PATCH` of the domain is refused with `409` and the code
  `ERROR_DOMAIN_UPDATE_PENDING`. Retry once the outcome event has arrived.
- OpusDNS reads the domain at the registrar until the change shows, for about
  an hour. The domain's `transfer_lock` or `nameservers` change only once the
  registrar shows the change.

When it ends, OpusDNS removes the tag and records a domain event with `type`
`MODIFICATION` and `object_id` set to the domain name. List these with
`GET /v1/events`, see [Events overview](/automation/events/overview).

- `SUCCESS`: the registrar shows the change.
- `FAILURE`: OpusDNS could not confirm the change. `event_data.error.code` is
  `ERROR_DOMAIN_REGISTRAR_UPDATE_FAILED`, and OpusDNS refreshes the domain
  from the registrar. An unconfirmed change may still be applied by the
  registrar later.

```json
{
  "event_id": "event_01kbxk3n1hf0yqk4c2s7d9w8vb",
  "object_id": "example.com",
  "object_type": "DOMAIN",
  "type": "MODIFICATION",
  "subtype": "SUCCESS",
  "event_data": {
    "version": "1.0",
    "message": "Domain updated successfully",
    "details": {
      "detail_type": "domain_modification",
      "request_id": "job_01kbxk0w2mfcgr2h9xq0a3wq7d",
      "part": {
        "fields": ["nameservers"],
        "status": "verified",
        "before": ["ns1.oldprovider.net", "ns2.oldprovider.net"],
        "after": ["ns1.opusdns.com", "ns2.opusdns.net"]
      }
    }
  },
  "created_on": "2026-12-02T10:31:00Z",
  "acknowledged_on": null
}
```

```json
{
  "event_id": "event_01kbxm8c4pf2tbq6v0r3n5h7aw",
  "object_id": "example.com",
  "object_type": "DOMAIN",
  "type": "MODIFICATION",
  "subtype": "FAILURE",
  "event_data": {
    "version": "1.0",
    "message": "Domain update failed",
    "error": {
      "code": "ERROR_DOMAIN_REGISTRAR_UPDATE_FAILED",
      "detail": "The registrar had not completed the change when OpusDNS stopped following it"
    },
    "details": {
      "detail_type": "domain_modification",
      "request_id": "job_01kbxk0w2mfcgr2h9xq0a3wq7d",
      "part": {
        "fields": ["nameservers"],
        "status": "unconfirmed",
        "before": ["ns1.oldprovider.net", "ns2.oldprovider.net"],
        "message": "The registrar had not completed the change when OpusDNS stopped following it"
      }
    }
  },
  "created_on": "2026-12-02T11:32:00Z",
  "acknowledged_on": null
}
```

| `details` field | Type | Description |
| --- | --- | --- |
| `detail_type` | `string` | Always `domain_modification`. |
| `request_id` | `string` | The `request_id` of the `202` response. |
| `part.fields` | `string[]` | What the change covered: `["transfer_lock"]` or `["nameservers"]`. |
| `part.status` | `string` | `verified`: the registrar shows the change. `accepted`: the registrar took the change but cannot show it. `failed`: the registrar refused it. `unconfirmed`: OpusDNS stopped following the change before the registrar showed it; it may still be applied. |
| `part.before` | `boolean \| string[]` | The lock (`true` or `false`) or the sorted nameserver hostnames before the change. |
| `part.after` | `boolean \| string[]` | The value recorded after the change. Present for `verified` and `accepted` only. |
| `part.message` | `string` | Why the change was not confirmed. Present for `failed` and `unconfirmed`. |

## Errors

| Status | Code | Meaning |
| --- | --- | --- |
| `422` | `ERROR_DOMAIN_UPDATE_NOT_SUPPORTED_BY_REGISTRAR` | A field other than the lock or the nameservers, both in one request, or a change the registrar does not support. Nothing was changed. |
| `422` | `ERROR_POLICY_VALIDATION` | The nameservers break a [nameserver rule](#nameserver-rules). Nothing was sent. |
| `422` | `ERROR_REGISTRAR_CREDENTIAL_REJECTED` | The registrar rejected the connected registrar credential that holds the domain. Update the credential under Connected Registrars, then retry. |
| `409` | `ERROR_DOMAIN_UPDATE_PENDING` | An earlier change of the domain is still completing at the registrar. Retry once its outcome event has arrived. |
| `409` | `ERROR_REGISTRAR_BLOCKED` | A setting on the domain at the registrar refuses the change until you change it there. `detail` says which, for example WHOIS privacy at InternetX, which must be turned off before the domain can be unlocked. |
| `403` | `ERROR_DOMAIN_READ_ONLY` | The domain cannot be changed through its connected registrar. |
| `502` | `ERROR_DOMAIN_REGISTRAR_UPDATE_FAILED` | The registrar refused the change or reported that it failed. `detail` carries the registrar's own words where it gave some. OpusDNS refreshes the domain from the registrar. |
| `503` | `ERROR_DOMAIN_REGISTRAR_UNAVAILABLE` | The registrar was unavailable or did not answer in time. Retry after the seconds in the `Retry-After` header. The change may have reached the registrar, so OpusDNS refreshes the domain from it: check the domain before you retry. |

## Renew a domain

[`POST /v1/domains/{domain_reference}/renew`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/renew)
on a domain with the `EXTERNAL` status tag renews it at the registrar that
holds it. That registrar charges your account there. OpusDNS charges nothing.

```json
{
  "current_expiry_date": "2027-03-14T00:00:00Z",
  "period": { "value": 1, "unit": "y" }
}
```

- Send `current_expiry_date` as the domain shows it. The registrar renews only
  when its own expiry date falls on that day (in UTC), so a repeated or
  outdated request never renews the domain twice.
- Send `period` in whole years, from 1 to 10: `y`, or `m` in multiples of 12.
- A domain is not renewed from its expiry day on. Renew it in your account at
  the registrar instead.

Every renewal gets the same answer. `status` tells whether the renewal is done
or still pending, and `method` tells how the domain is renewed. When the
registrar holding the domain renews it, `method` is `connected_registrar`.

| Status | Answer | Meaning |
| --- | --- | --- |
| `200` | `status: renewed`, `new_expiry_date` | The registrar renewed the domain. |
| `200` | `status: already_renewed`, `new_expiry_date` | The registrar had already renewed the domain, for example by its own automatic renewal. This request renewed nothing. `new_expiry_date` is the registrar's expiry date. |
| `202` | `status: pending`, no `new_expiry_date` | The registrar accepted the renewal and has not completed it yet, or its answer did not arrive. Do not renew the domain again, here or at the registrar. Once the registrar has completed it, the domain shows its new expiry date after the next sync. Until then another renewal of the domain is refused with `400`. If the expiry date has not changed after a day, contact support. |
| `400` | `ERROR_DOMAIN_RENEWAL_NOT_ALLOWED` | Nothing was renewed. `detail` says why. The registrar's expiry date is earlier than `current_expiry_date` or less than 11 months later, the registrar has another request on the domain in progress, the period is not 1 to 10 whole years, a renewal is still pending, the domain expires today or has expired, the registrar does not report the domain, or the registrar cannot renew it through OpusDNS (see [Supported registrars](#supported-registrars)). |
| `403` | `ERROR_DOMAIN_READ_ONLY` | OpusDNS has set the domain to read-only, or no connected registrar account of your organization holds it. |
| `409` | `ERROR_DOMAIN_TRANSFER_ON_RENEW_PENDING` | A transfer of the domain into OpusDNS is under way. |
| `422` | `ERROR_REGISTRAR_CREDENTIAL_REJECTED` | The registrar rejected the connected registrar credential that holds the domain. Update the credential under Connected Registrars, then retry. |
| `503` | `ERROR_DOMAIN_REGISTRAR_UNAVAILABLE` | The registrar was unavailable and nothing was renewed. Retry after the seconds in the `Retry-After` header, with the same `current_expiry_date`. |

## Supported registrars

Which changes reach the registrar depends on what its API offers. A change
the registrar does not support is refused with `422`
(`ERROR_DOMAIN_UPDATE_NOT_SUPPORTED_BY_REGISTRAR`), and nothing is changed. At
a registrar that cannot renew through OpusDNS, a renewal is refused with `400`
(`ERROR_DOMAIN_RENEWAL_NOT_ALLOWED`).

| Registrar | `registrar` value | Transfer lock | Nameservers | Renewal |
| --- | --- | --- | --- | --- |
| CentralNic Reseller (RRPproxy) | `CENTRALNIC` | Yes | Yes | Yes, except TLDs that CentralNic renews only automatically, such as `.de`, `.nl` and `.at` |
| eNom | `ENOM` | Yes | Yes, up to 12 | Yes |
| InternetX (AutoDNS) | `INTERNETX` | Yes. Unlocking is refused while the domain has InternetX's WHOIS privacy. | Yes | No |
| Moniker | `MONIKER` | Yes | No | No |
| NIC Direct (BDOM) | `NIC_DIRECT` | No | No | No |
| NICManager | `NICMANAGER` | No | No | No |
| Openprovider | `OPENPROVIDER` | Yes | Yes. A set other than Openprovider's own nameservers detaches the domain from Openprovider's nameserver group. | No |
| OpenSRS (Tucows) | `OPENSRS` | Yes, except where OpenSRS has no lock for the TLD, such as `.se` | Yes, except `.dk` | Yes |
| OpusDNS | `OPUSDNS` | Yes | Yes | No |
| PartnerGate (Domain-Bestellsystem) | `DOMAIN_BESTELLSYSTEM` | Yes. OpusDNS can't read the lock back, so check it at PartnerGate. | Yes | No |
| Realtime Register | `REALTIMEREGISTER` | Yes | Yes, up to 10. A zone hosted at Realtime Register is deleted 7 days after the domain's nameservers change. | Yes |

Where a registrar takes fewer nameservers than OpusDNS allows, a longer list
is refused by the registrar with `502` (`ERROR_DOMAIN_REGISTRAR_UPDATE_FAILED`).
A registrar can also refuse nameserver hostnames that its registry does not
know yet, with the same error.

## Related API Reference

- [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
- [`POST /v1/domains/{domain_reference}/renew`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/renew)
- [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference})
- [`GET /v1/events`](/api-reference#tag/event/GET/v1/events)
