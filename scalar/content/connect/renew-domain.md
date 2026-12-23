# Renew a connected domain

You can renew a domain through OpusDNS while it is still at another registrar
in a [connected account](/products/connected-registrars/connect). By default,
OpusDNS renews it at that registrar. If you prefer, a renewal can transfer the
domain to OpusDNS instead.

<scalar-callout type="warning">
<strong>Experimental.</strong> This guide describes how renewals of connected domains will work in production. They aren't available there yet and return <code>403 ERROR_DOMAIN_READ_ONLY</code>. The sandbox supports only the transfer, so turn on <code>transfer_on_renewal</code> to try it. Some rules in this guide don't apply there yet.
</scalar-callout>

| | Renew at your current registrar | Transfer to OpusDNS |
| --- | --- | --- |
| Where the domain is afterwards | At your current registrar | At OpusDNS |
| Who charges you | Your current registrar, at its own price | OpusDNS, at the transfer price of the TLD |
| `method` in the response | `connected_registrar` | `transfer_in` |

OpusDNS never renews a connected domain on its own. The renewal settings at your
current registrar stay in effect until the domain is transferred.

## Choose what a renewal does

Turn on `transfer_on_renewal` for a connected account if renewals should transfer
its domains to OpusDNS. The setting applies to all domains of that account.

```bash
curl "$OPUSDNS_API_BASE/v1/connect/registrars/registrar_credential_01h45ytscbebyvny4gc8cr8ma2" \
  --request PATCH \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{ "transfer_on_renewal": true }'
```

Transfers on renewal aren't available for every registrar and TLD yet. OpusDNS
also transfers a domain only if the transfer adds the renewal period and can
finish before the domain expires. At `.de` and `.uk`, for example, a transfer
doesn't add a year to the current expiry date. In all these cases, the renewal
works as if the setting were off.

## Start the renewal

The request is the same as for any [renewal](/products/domains/renew). You don't
need an auth code.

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
| `period` | Yes | How long to extend the domain. Your current registrar renews for 1 to 10 whole years. A transfer accepts the transfer periods of the TLD. |
| `current_expiry_date` | Yes | The expiry date the domain shows now. It must match the date at your current registrar, so that a repeated request can't renew the domain twice. |
| `expected_price` | No | The transfer price you expect. It is only checked for a transfer, and a transfer of a [premium domain](/products/domains/premium) requires it. |

`method` in the response tells you which way the domain is renewed.

## Renew at your current registrar

OpusDNS can renew domains at these registrars:

- CentralNic Reseller, except for TLDs it only renews automatically, such as
  `.de`, `.nl` and `.at`
- eNom
- OpenSRS
- Realtime Register

At any other registrar, renew the domain in your account there. Do the same if
the domain expires today or has already expired.

Most renewals are done right away and return `200`:

```json
{
  "name": "example.com",
  "status": "renewed",
  "method": "connected_registrar",
  "new_expiry_date": "2028-03-15T00:00:00Z",
  "period_extended": {
    "unit": "y",
    "value": 1
  }
}
```

| `status` | Meaning |
| --- | --- |
| `renewed` | The domain is renewed. |
| `already_renewed` | The registrar had already renewed the domain. This request renewed nothing and cost nothing. |
| `pending` | The registrar hasn't confirmed the renewal yet. The response is `202` without `new_expiry_date`. |

If the renewal is `pending`, don't renew the domain again, neither here nor at the
registrar. The new expiry date appears after a later sync. Contact support if it
hasn't changed after a day.

## Transfer to OpusDNS

OpusDNS checks the domain at your current registrar first. If the transfer can
start, it returns `202`:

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

OpusDNS then does the rest in the background. It copies the contacts, removes the
transfer lock, gets the auth code and requests the transfer. Not every registrar
gives OpusDNS the auth code for every TLD. [Transfers](/transfers/overview#your-registrar)
shows where it does. Where it doesn't, the renewal fails, and you can
[transfer the domain](/products/connected-registrars/transfer-to-opusdns) with
your own auth code.

### While the transfer runs

- The connected domain has the status tag `TRANSFER_ON_RENEW_PENDING`. You can't
  renew it again or change its nameservers or transfer lock.
- Once the transfer is requested, you see the domain twice, as the connected
  domain and as the new domain at OpusDNS. Use the `domain_id` to tell them apart.
  A request by name can return `409 ERROR_DOMAIN_NOT_UNIQUE`.
- To stop the transfer, [cancel it](/products/domains/transfer#5-cancel-if-needed)
  with the `domain_id` of the new domain.

### When the transfer ends

You get an `INBOUND_TRANSFER` [event](/automation/events/overview).

With `SUCCESS`, the domain is at OpusDNS and the renewal period has been added.
OpusDNS renews it automatically from now on.

With `FAILURE`, the domain stays at your current registrar and wasn't renewed.
Fix the cause and try again, or renew it at your current registrar before it
expires.

If `event_data.error.code` is `ERROR_TRANSFER_ON_RENEW_FAILED`, the `detail` starts
with the step that failed.

| Step in `detail` | What to check |
| --- | --- |
| `reading the domain at the current registrar` | Whether the domain is still in the connected account. |
| `copying the domain's contacts` | Whether every contact at the registrar is complete, including phone number and address. |
| `unlocking the domain at the current registrar` | Whether something at the registrar keeps the domain locked, such as WHOIS privacy. |
| `fetching the auth code` | Whether you have to get the auth code yourself. |
| `requesting the transfer` | The reason after the step, for example an insufficient balance. |
| `transferring the domain` | Whether the transfer was cancelled. |

After any failure, OpusDNS restores the transfer lock and any WHOIS privacy it
turned off. The `detail` tells you if that didn't work.

## When a renewal is refused

In these cases, the request renewed nothing and cost nothing.

| Response | Meaning | What to do |
| --- | --- | --- |
| `400 ERROR_DOMAIN_RENEWAL_NOT_ALLOWED` | The domain can't be renewed with this request. | Read `reason`. It tells you what to correct, or that you need to renew at your current registrar. |
| `400 ERROR_TLD_NOT_AVAILABLE` | Your organization can't transfer domains of this TLD to OpusDNS. | Turn off `transfer_on_renewal` or renew at your current registrar. |
| `403 ERROR_DOMAIN_READ_ONLY` | OpusDNS can't renew this domain. | Check that its account is still connected. Otherwise renew at your current registrar. |
| `409 ERROR_DOMAIN_TRANSFER_NOT_ALLOWED` | A status at your current registrar prevents the transfer. `prohibiting_statuses` lists it. | Resolve it at the registrar, or renew the domain there. |
| `409 ERROR_DOMAIN_TRANSFER_ON_RENEW_PENDING` | A renewal is already transferring the domain. | Wait for its event. |
| `422 ERROR_REGISTRAR_CREDENTIAL_REJECTED` | The registrar rejected the login details of the connected account. | [Update them](/api-reference#tag/connect/PUT/v1/connect/registrars/{registrar_credential_id}), then try again. |
| `503 ERROR_DOMAIN_REGISTRAR_UNAVAILABLE` | The registrar couldn't be reached. | Try again after the time in `Retry-After`. |

A transfer of a premium domain can also return the price errors in
[Premium domains](/products/domains/premium).

## Related API Reference

- [`POST /v1/domains/{domain_reference}/renew`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/renew)
- [`PATCH /v1/connect/registrars/{registrar_credential_id}`](/api-reference#tag/connect/PATCH/v1/connect/registrars/{registrar_credential_id})
- [`GET /v1/events`](/api-reference#tag/event/GET/v1/events)
