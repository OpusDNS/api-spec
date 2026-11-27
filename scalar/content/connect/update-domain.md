# Update a connected domain

For a domain your organization holds through a
[connected registrar account](/products/connected-registrars/connect), OpusDNS
sends some changes to the registrar that holds it. These are the nameservers
and the transfer lock. Everything else stays with that registrar until you
[transfer the domain to OpusDNS](/products/connected-registrars/transfer-to-opusdns).

## Find your connected domains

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
  "name": "example.com",
  "connected_account": {
    "type": "ras",
    "registrar_credential_id": "registrar_credential_01h45ytscbebyvny4gc8cr8ma2",
    "name": "Main account",
    "registrar": "INTERNETX"
  }
}
```

To narrow the list to one account or one registrar, add
`registrar_credential_id` or `registrar`. Domains of an account you
disconnected still match `account_type=ras`, with `connected_account` set to
`null`. OpusDNS no longer changes them.

## What you can change

| Change | Request |
| --- | --- |
| Nameservers | `PATCH /v1/domains/{domain_reference}` with `nameservers` |
| Transfer lock | `PATCH /v1/domains/{domain_reference}` with `status_changes` for `clientTransferProhibited` |

Contacts, `renewal_mode`, other statuses, `attributes`, `custom_fields`, the
auth code, DNSSEC, deleting and restoring stay with the registrar. Whether your registrar and the TLD allow a
change is listed under "Managing a connected domain" on your registrar's page
in [Transfers](/transfers/overview).

## Change the nameservers

Send the full set of nameservers. It replaces the current set:

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.com" \
  --request PATCH \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "nameservers": [
      { "hostname": "ns1.example.net" },
      { "hostname": "ns2.example.net" }
    ]
  }'
```

- Send 2 to 13 nameservers, within what the TLD allows. The
  [TLD Knowledge Base](/tld-knowledge-base) lists each TLD's range.
- Send hostnames only. A nameserver with glue records (`ip_addresses`) is
  refused.

## Set or remove the transfer lock

Add or remove `clientTransferProhibited`:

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

The registrar changes the lock in a call of its own. Send nameservers and the
lock in separate requests.

## The answer

| Response | Meaning |
| --- | --- |
| `200` | The registrar made the change. The body is the updated domain. Setting the lock the domain already has also answers `200`, and nothing is sent to the registrar. |
| `202` | The registrar took the change but hasn't finished it. The outcome follows as an event. |

A `202` carries the ID that the outcome event refers to:

```json
{
  "name": "example.com",
  "status": "update_pending",
  "request_id": "job_01h45ytscbebyvny4gc8cr8ma2"
}
```

Until the outcome arrives, the domain carries the status tag `UPDATE_PENDING`
(shown with `include=tags`), and a further update returns
`409 ERROR_DOMAIN_UPDATE_PENDING`.

### The outcome event

The outcome is a `MODIFICATION` event with `SUCCESS` or `FAILURE`. Its
`event_data.details` holds the `request_id` from the `202` and the change in
`part`:

```json
{
  "object_id": "example.com",
  "object_type": "DOMAIN",
  "type": "MODIFICATION",
  "subtype": "SUCCESS",
  "event_data": {
    "version": "1.0",
    "message": "Domain updated successfully",
    "details": {
      "detail_type": "domain_modification",
      "request_id": "job_01h45ytscbebyvny4gc8cr8ma2",
      "part": {
        "fields": ["transfer_lock"],
        "status": "verified",
        "before": true,
        "after": false,
        "message": null
      }
    }
  }
}
```

| `part` field | Meaning |
| --- | --- |
| `fields` | What changed: `["nameservers"]` or `["transfer_lock"]`. |
| `status` | `verified` when OpusDNS found the change at the registrar. `unconfirmed` when it couldn't confirm it, for example because the registrar refused it, doesn't report the value, or hadn't finished after about an hour. |
| `before`, `after` | The nameserver hostnames, or whether the lock is on. `after` is `null` unless the change was confirmed. |
| `message` | Why the change is unconfirmed. |

An `unconfirmed` change is a `FAILURE` event, with `event_data.error` holding
`code` and `detail`. OpusDNS then refreshes the domain from the registrar.
See [Events](/automation/events/overview) for listing and acknowledging
events.

## When the update is refused

| Response | Meaning | What to do |
| --- | --- | --- |
| `422 ERROR_DOMAIN_UPDATE_NOT_SUPPORTED_BY_REGISTRAR` | `unsupported_fields` lists what OpusDNS can't send to the registrar, or the request named the nameservers and the lock together. Nothing was changed. | Change those fields at the registrar, or split the request. |
| `422 ERROR_POLICY_VALIDATION` | A nameserver is invalid, repeated or has glue records, or there are too few or too many. `errors` says which. | Correct the nameservers. |
| `403 ERROR_DOMAIN_READ_ONLY` | OpusDNS doesn't accept changes for this domain. | Change it at the registrar. |
| `409 ERROR_DOMAIN_UPDATE_PENDING` | An earlier update is still running. | Wait for its event. |
| `409 ERROR_DOMAIN_TRANSFER_ON_RENEW_PENDING` | A [renewal](/products/connected-registrars/renew) is transferring the domain to OpusDNS. | Wait for the renewal's event. |
| `409 ERROR_REGISTRAR_BLOCKED` | A setting on the domain at the registrar refuses the change. `blocker` names it, for example `whois_privacy`. | Change the setting at the registrar, then try again. |
| `422 ERROR_REGISTRAR_CREDENTIAL_REJECTED` | The registrar rejected the connected account's login details or refused access. | [Update the login details](/api-reference#tag/connect/PUT/v1/connect/registrars/{registrar_credential_id}), then try again. |
| `502 ERROR_DOMAIN_REGISTRAR_UPDATE_FAILED` | The registrar refused the change or didn't complete it. `detail` carries the registrar's message where it sent one. | Check the change at the registrar. |
| `503 ERROR_DOMAIN_REGISTRAR_UNAVAILABLE` | The registrar couldn't be reached or didn't answer in time. The change may still have been made. | Send the same request again after the time in `Retry-After`. |

## Related API Reference

- [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains)
- [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference})
- [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
- [`GET /v1/events`](/api-reference#tag/event/GET/v1/events)
