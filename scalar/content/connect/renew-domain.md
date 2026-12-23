# Renew a connected domain

A domain your organization holds through a
[connected registrar account](/products/connected-registrars/connect) can be
renewed through OpusDNS. The renewal transfers the domain to OpusDNS. The
transfer adds the renewal period, and you pay the transfer price for the TLD.

<scalar-callout type="warning">
<strong>Experimental.</strong> Renewing a connected domain by a transfer may still change. You can try it in the sandbox. It isn't available in production yet, and a renewal there returns <code>403 ERROR_DOMAIN_READ_ONLY</code>.
</scalar-callout>

## Before you begin

- OpusDNS doesn't renew connected domains automatically. Your current
  registrar's own renewal settings still apply until the domain is transferred.
- The renewal needs the domain's auth code. OpusDNS gets it at your current
  registrar. Where it can't, the renewal fails, and you renew the domain at
  that registrar instead. [Transfers](/transfers/overview) shows where you get
  the auth code yourself.

## Allow transfers for the account

Transfers on renewal are off for every connected account until you turn them on.
The setting applies to all domains of that account.

```bash
curl "$OPUSDNS_API_BASE/v1/connect/registrars/registrar_credential_01h45ytscbebyvny4gc8cr8ma2" \
  --request PATCH \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{ "transfer_on_renewal": true }'
```

While it is off, a renewal returns `400 ERROR_DOMAIN_RENEWAL_NOT_ALLOWED`.

## Start the renewal

Send the same request as for any [renewal](/products/domains/renew):

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.com/renew" \
  --request POST \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "period": {
      "unit": "y",
      "value": 1
    },
    "current_expiry_date": "2027-03-15"
  }'
```

| Field | Required | Description |
| --- | --- | --- |
| `period` | Yes | How long to extend the domain. It must be a period the TLD allows for a transfer. |
| `current_expiry_date` | Yes | The domain's expiry date at your current registrar. OpusDNS compares the date with what the registrar reports. |
| `expected_price` | No | The transfer price you expect. Required for a [premium domain](/products/domains/premium). For any other domain, it must match the transfer price if you send it. |

OpusDNS checks the domain at your current registrar first. If the renewal can
start, it answers `202`:

```json
{
  "name": "example.com",
  "status": "pending",
  "method": "transfer_in",
  "period_extended": {
    "unit": "y",
    "value": 1
  },
  "request_id": "job_01h45ytscbebyvny4gc8cr8ma2"
}
```

`method` is `transfer_in` because the renewal transfers the domain to OpusDNS.
`request_id` identifies the transfer.

## What happens next

OpusDNS runs the transfer in the background, shortly after the request:

1. **Copies the domain's contacts** from your current registrar, for the
   domain at OpusDNS.
2. **Removes the transfer lock** at your current registrar, if the domain is
   locked.
3. **Gets the auth code** there.
4. **Requests the transfer** at the registry, with the period from your
   request.

From then on it is an ordinary transfer to OpusDNS. See
[Transfer a connected domain to OpusDNS](/products/connected-registrars/transfer-to-opusdns)
for the approval and what depends on the registrar and the TLD.

While the renewal runs, the domain carries the status tag
`TRANSFER_ON_RENEW_PENDING` (shown with `include=tags`). A second renewal, or a
change of its nameservers or transfer lock, returns
`409 ERROR_DOMAIN_TRANSFER_ON_RENEW_PENDING`.

## The outcome

The outcome is reported as a domain event. See
[Events](/automation/events/overview).

| Event | Meaning |
| --- | --- |
| `INBOUND_TRANSFER` with `SUCCESS` | The domain is now registered with OpusDNS, with the renewal period added. Its `renewal_mode` is `renew`, so OpusDNS renews it automatically from now on. |
| `INBOUND_TRANSFER` with `FAILURE` | The renewal didn't happen. See below. |

If the renewal fails before the transfer is requested, or is cancelled,
`event_data.error.code` is `ERROR_TRANSFER_ON_RENEW_FAILED`, and
`event_data.error.detail` names the step that failed and why. An insufficient
balance is reported this way too. If the registry rejects the transfer later, you
get the usual failure event of a transfer.

If the renewal fails before the transfer is requested, OpusDNS sets the transfer
lock again if it removed it. If the transfer is cancelled or rejected later, the
lock stays off. Set it again at your current registrar.

## When the renewal is refused

| Response | Meaning | What to do |
| --- | --- | --- |
| `400 ERROR_DOMAIN_RENEWAL_NOT_ALLOWED` | `reason` says why. For example, `current_expiry_date` doesn't match the registrar's date, the period isn't allowed for a transfer, `expected_price` doesn't match, or your organization has no OpusDNS account for the TLD. | Correct the request. If transfers on renewal are off for the account, [turn them on](#allow-transfers-for-the-account). |
| `400 ERROR_TLD_NOT_AVAILABLE` | The TLD isn't available to your organization. | Renew the domain at your current registrar. |
| `403 ERROR_DOMAIN_READ_ONLY` | The domain can't be renewed through OpusDNS. | Renew it at your current registrar. |
| `409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED` with `prohibiting_statuses` | A status at the registrar prevents the transfer. | Resolve it at the registrar, then try again. |
| `409 ERROR_DOMAIN_TRANSFER_ON_RENEW_PENDING` | A renewal of the domain is already running. | Wait for its event. |
| `422 ERROR_REGISTRAR_CREDENTIAL_REJECTED` | The registrar rejected the connected account's login details or refused access. | [Update the login details](/api-reference#tag/connect/PUT/v1/connect/registrars/{registrar_credential_id}), then try again. |
| `503 ERROR_DOMAIN_REGISTRAR_UNAVAILABLE` | The registrar couldn't be reached. | Try again after the time in `Retry-After`. |

For a premium domain, the price errors in
[Premium domains](/products/domains/premium) apply too.

## Related API Reference

- [`PATCH /v1/connect/registrars/{registrar_credential_id}`](/api-reference#tag/connect/PATCH/v1/connect/registrars/{registrar_credential_id})
- [`POST /v1/domains/{domain_reference}/renew`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/renew)
- [`GET /v1/events`](/api-reference#tag/event/GET/v1/events)
