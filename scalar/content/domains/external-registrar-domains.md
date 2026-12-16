# Domains at another registrar

When you connect an account you hold at another registrar, OpusDNS mirrors the
domains in that account into your portfolio. A mirrored domain carries the
`EXTERNAL` [status tag](/automation/tags/status-tags) and stays registered at
that registrar: OpusDNS does not sponsor it.

You can change a mirrored domain's transfer lock and its nameservers with
`PATCH /v1/domains/{domain_reference}`. OpusDNS forwards the change to the
registrar that holds the domain and records it once the registrar has
confirmed it.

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

A request that asks for what the domain already shows, such as locking a
domain that is already locked or sending its nameservers again, in any order,
is answered with `200` and the domain; nothing is sent. OpusDNS compares with
the domain as it last read it from the registrar, so after a change made
directly at the registrar, wait for the domain to show it before you send the
old value back.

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
change they process as a job. The response is then `202` with no body and a
`Location` header:

```http
HTTP/1.1 202 Accepted
Location: /v1/job/job_01kbxk0w2mfcgr2h9xq0a3wq7d
```

`Location` points at the job that follows the change. Follow it as given
rather than building it yourself: what it points at may change. Reading it
needs the `jobs:read` permission. The job ends once OpusDNS has stopped
following the change: `succeeded` whatever the registrar's answer, `failed`
or `dead_letter` if following it broke. The
outcome is the domain event below; a job that did not succeed may have none,
so check the domain then.

While the change is completing:

- The domain carries the `UPDATE_PENDING` [status tag](/automation/tags/status-tags)
  (request `include=tags` to see it).
- A further `PATCH` of the domain is refused with `409` and the code
  `ERROR_DOMAIN_UPDATE_PENDING`. Retry once the job has ended.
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
| `request_id` | `string` | The id of the job that followed the change. |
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
| `422` | `ERROR_DOMAIN_REGISTRAR_UPDATE_REJECTED` | The registrar refused the change, for example a nameserver hostname its registry does not know. `detail` carries the registrar's own words where it gave some. Nothing was changed: correct the request before you send it again. |
| `409` | `ERROR_DOMAIN_UPDATE_PENDING` | An earlier change of the domain is still completing at the registrar. Retry once its job has ended. |
| `409` | `ERROR_DOMAIN_REGISTRAR_UPDATE_REJECTED` | The domain's state at the registrar refuses the change, for example another request waiting on the domain there or a status that prohibits updates. `detail` carries the registrar's own words where it gave some. Nothing was changed. Retry once that state has changed. |
| `409` | `ERROR_REGISTRAR_BLOCKED` | A setting on the domain at the registrar refuses the change until you change it there. `detail` says which, for example WHOIS privacy at InternetX, which must be turned off before the domain can be unlocked. |
| `403` | `ERROR_DOMAIN_READ_ONLY` | The domain cannot be changed through its connected registrar. |
| `502` | `ERROR_DOMAIN_REGISTRAR_UPDATE_FAILED` | The registrar or OpusDNS failed the change, or the registrar reported it as failed without refusing it. `detail` carries the registrar's own words where it gave some. Where the change may have reached the registrar, OpusDNS refreshes the domain from it: check the domain before you retry. |
| `503` | `ERROR_DOMAIN_REGISTRAR_UNAVAILABLE` | The registrar was unavailable or did not answer in time. Retry after the seconds in the `Retry-After` header. The change may have reached the registrar, so OpusDNS refreshes the domain from it: check the domain before you retry. |

## Supported registrars

Which changes reach the registrar depends on what its API offers. A change
the registrar does not support is refused with `422`
(`ERROR_DOMAIN_UPDATE_NOT_SUPPORTED_BY_REGISTRAR`), and nothing is changed.

| Registrar | `registrar` value | Transfer lock | Nameservers |
| --- | --- | --- | --- |
| CentralNic Reseller (RRPproxy) | `CENTRALNIC` | Yes | Yes |
| eNom | `ENOM` | Yes | Yes, up to 12 |
| InternetX (AutoDNS) | `INTERNETX` | Yes. Unlocking is refused while the domain has InternetX's WHOIS privacy. | Yes |
| Moniker | `MONIKER` | Yes | No |
| NIC Direct (BDOM) | `NIC_DIRECT` | No | No |
| NICManager | `NICMANAGER` | No | No |
| Openprovider | `OPENPROVIDER` | Yes | Yes. A set other than Openprovider's own nameservers detaches the domain from Openprovider's nameserver group. |
| OpenSRS (Tucows) | `OPENSRS` | Yes, except where OpenSRS has no lock for the TLD, such as `.se` | Yes, except `.dk` |
| OpusDNS | `OPUSDNS` | Yes | Yes |
| PartnerGate (Domain-Bestellsystem) | `DOMAIN_BESTELLSYSTEM` | Yes. OpusDNS can't read the lock back, so check it at PartnerGate. | Yes |
| Realtime Register | `REALTIMEREGISTER` | Yes | Yes, up to 10. A zone hosted at Realtime Register is deleted 7 days after the domain's nameservers change. |

Where a registrar takes fewer nameservers than OpusDNS allows, a longer list
is refused with `502` (`ERROR_DOMAIN_REGISTRAR_UPDATE_FAILED`). A registrar can
also refuse nameserver hostnames that its registry does not know yet, with
`422` (`ERROR_DOMAIN_REGISTRAR_UPDATE_REJECTED`).

## Related API Reference

- [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
- [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference})
- [`GET /v1/job/{job_id}`](/api-reference#tag/jobs/GET/v1/job/{job_id})
- [`GET /v1/events`](/api-reference#tag/event/GET/v1/events)
