# Transfer on renew

When you connect an external registrar account, OpusDNS mirrors the domains
held there into your portfolio. A mirrored domain carries the `EXTERNAL`
[status tag](/automation/tags/status-tags) and stays registered at the other
registrar.

Renewing a mirrored domain through OpusDNS does not renew it at the other
registrar. It transfers the domain into OpusDNS instead, and the transfer
includes the renewal period. OpusDNS takes the auth code and contacts from the
other registrar through your connection, so you do not collect them yourself.
Once the transfer completes, the domain is an ordinary OpusDNS domain.

## Flow overview

1. Call `POST /v1/domains/{domain_reference}/renew` on the mirrored domain.
2. OpusDNS checks the domain at the other registrar and answers `202 Accepted`.
3. In the background, OpusDNS copies the contacts, unlocks the domain at the
   other registrar, fetches the auth code and requests the transfer.
4. The transfer then runs like any other
   [inbound transfer](/products/domains/transfer).
5. You follow progress through the domain's status tags and events.

## Before you begin

- The domain must be mirrored through a registrar connection that still
  belongs to your organization.
- The TLD must be available to your organization at OpusDNS, and OpusDNS must
  support inbound transfers for it.
- Your organization must not already hold the same domain as an OpusDNS
  domain.
- The domain must be transferable at the other registrar. Transfer locks
  (`clientTransferProhibited`) are lifted for you; other statuses that block a
  transfer are not (see [Errors](#errors)).
- Your account needs enough funds for the transfer. The renewal is charged at
  the TLD's **transfer** price for the period you request, not its renewal
  price.
- The usual transfer rules of the registry apply, for example the 60-day
  waiting periods after a registration or an earlier transfer. See
  [Transfer a domain](/products/domains/transfer#before-you-begin).

<scalar-callout type="info">
Only an explicit renew request starts a transfer. OpusDNS never transfers a mirrored domain on its own, whatever the domain's <code>renewal_mode</code>.
</scalar-callout>

### Find mirrored domains

List the domains that carry the `EXTERNAL` status tag:

```bash
curl --get "$OPUSDNS_API_BASE/v1/domains" \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --data-urlencode "status_tags=EXTERNAL" \
  --data-urlencode "include=tags"
```

## Start the transfer

Send the same request as for any
[renewal](/products/domains/renew), using the mirrored domain's
`domain_id` or name:

```bash
curl "$OPUSDNS_API_BASE/v1/domains/dom_01h45ytscbebyvny4gc8cr8ma2/renew" \
  --request POST \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "period": {
      "unit": "y",
      "value": 1
    },
    "current_expiry_date": "2027-03-15",
    "expected_price": "12.50"
  }'
```

### Request fields

| Field | Required | Description |
| --- | --- | --- |
| `period` | Yes | The period the transfer adds. It must be one of the TLD's transfer periods, listed in `domain_lifecycle.transfer_renewal_periods` of [`GET /v1/tlds/{tld}`](/api-reference#tag/tld/GET/v1/tlds/{tld}). |
| `current_expiry_date` | Yes | The domain's expiry date. OpusDNS compares the date (not the time) with the expiry date the other registrar reports when you send the request. |
| `expected_price` | Conditional | The transfer price you expect to pay, as a decimal string with two decimals (`"12.50"`). A JSON number is refused with `422`. Required for [premium domains](/products/domains/premium). For other domains it is optional; if you send it, it must equal the transfer price for the TLD and period. |

### Response

When every check passes, the response is `202 Accepted`:

```json
{
  "name": "example.com",
  "status": "transfer_pending",
  "request_id": "job_01h45ytscbebyvny4gc8cr8ma2"
}
```

| Field | Description |
| --- | --- |
| `name` | The domain the renewal was requested for. |
| `status` | Always `transfer_pending`. |
| `request_id` | Identifier of the transfer this renewal started. Keep it if you contact support about the transfer. |

The `202` means the transfer has been queued, not that it has started at the
registry. The outcome is reported as [events](#events).

### What OpusDNS checks before answering

Before it answers `202`, OpusDNS reads the domain at the other registrar and
checks:

- that the registrar's expiry date matches `current_expiry_date`;
- that the domain shows none of `serverTransferProhibited`,
  `redemptionPeriod`, `pendingDelete`, `pendingRestore` or `pendingTransfer`
  there;
- that your organization does not already hold the domain at OpusDNS;
- that the TLD is available to your organization at OpusDNS and accepts
  inbound transfers for the requested period;
- the premium status and the price.

Nothing is changed at the other registrar until every check has passed.

## What happens next

The transfer runs in the background in this order:

1. **Read the domain** at the other registrar again.
2. **Copy the contacts.** Each contact the other registrar reports is matched
   against your existing complete contacts. A contact that matches on every
   field, or on email address, last name and one of postal code, city or phone
   number, is reused; otherwise OpusDNS creates a new contact. If the other registrar
   reports only a registrant, the registrant is also used for the other
   contact roles the TLD requires.
3. **Unlock the domain** at the other registrar, if it is locked.
4. **Fetch the auth code** from the other registrar.
5. **Request the transfer** with that auth code, the copied contacts, the
   requested period and `renewal_mode: "renew"`.

From step 5 on, it is an ordinary inbound transfer: a new domain appears in
your portfolio with the `INBOUND_TRANSFER_PENDING` status tag and the
`pendingTransfer` status, and completes, or fails, as described in
[Transfer a domain](/products/domains/transfer#4-monitor-the-transfer).

Temporary errors at the other registrar are retried automatically. If a step
fails, or the transfer request is refused, after OpusDNS unlocked the domain,
OpusDNS locks the domain again at the other registrar.

<scalar-callout type="info">
While the transfer is pending you hold two domains with the same name: the mirrored domain and the new OpusDNS domain being transferred in. Address them by <code>domain_id</code>; a request by name can be refused with <code>409</code> <code>ERROR_DOMAIN_NOT_UNIQUE</code>, which lists both.
</scalar-callout>

## While the transfer is pending

The mirrored domain carries the `TRANSFER_ON_RENEW_PENDING` status tag
(label `TRANSFER ON RENEW PENDING`) from the `202` until the attempt ends.
Filter on it to find renewals in progress:

```bash
curl --get "$OPUSDNS_API_BASE/v1/domains" \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --data-urlencode "status_tags=TRANSFER_ON_RENEW_PENDING"
```

While the tag is set:

- Another renewal of the mirrored domain is refused with `409`
  `ERROR_DOMAIN_TRANSFER_ON_RENEW_PENDING`.
- Changing the mirrored domain's transfer lock or nameservers with
  `PATCH /v1/domains/{domain_reference}` is refused with `409`
  `ERROR_DOMAIN_TRANSFER_ON_RENEW_PENDING`: the transfer needs the domain to
  stay unlocked at the other registrar.
- The mirrored domain's management fee is not charged.

To stop the transfer while it is pending at the registry, cancel the transfer
of the **new** domain with
[`DELETE /v1/domains/{domain_reference}/transfer`](/products/domains/transfer#5-cancel-if-needed).
The mirrored domain stays in your portfolio and you receive a failure event.

## When the transfer completes

- The new domain becomes a normal OpusDNS domain on your OpusDNS registry
  account, with `renewal_mode: "renew"`. Its expiry date is extended by the
  transfer period, as for any inbound transfer.
- You receive the inbound transfer's success event.
- The mirrored domain stays in your portfolio, still tagged
  `TRANSFER_ON_RENEW_PENDING`, until the next sync with the other registrar
  no longer finds the domain there. The sync then ends the mirrored domain's
  management fee subscription, and the mirrored domain is removed from your
  portfolio.

## When the transfer fails

The `TRANSFER_ON_RENEW_PENDING` tag is removed and the mirrored domain stays in
your portfolio as before. You can renew it again once you have fixed the
cause.

If the attempt fails before the registry has the transfer request, you
receive an `INBOUND_TRANSFER` event with subtype `FAILURE` and error code
`ERROR_TRANSFER_ON_RENEW_FAILED`. Its `detail` names the step that failed and
why, in the form `<step>: <reason>`:

```json
{
  "event_id": "event_01h45ytscbebyvny4gc8cr8ma2",
  "object_id": "example.com",
  "object_type": "DOMAIN",
  "type": "INBOUND_TRANSFER",
  "subtype": "FAILURE",
  "event_data": {
    "version": "1.0",
    "message": "Inbound domain transfer failed",
    "error": {
      "code": "ERROR_TRANSFER_ON_RENEW_FAILED",
      "detail": "copying the domain's contacts: The registrant contact at the current registrar has no phone"
    }
  },
  "created_on": "2027-02-01T10:30:00Z",
  "acknowledged_on": null
}
```

| Step in `detail` | Typical causes |
| --- | --- |
| `reading the domain at the current registrar` | The other registrar refused the request or the connection. |
| `copying the domain's contacts` | The other registrar reports no contact for a role the TLD requires, or a contact lacks a required field (first name, last name, email, phone, street, city or postal code). |
| `unlocking the domain at the current registrar` | The other registrar refused to remove the transfer lock. |
| `fetching the auth code` | The other registrar refused to give out the auth code. |
| `requesting the transfer` | The transfer was refused, for example for insufficient funds, a registry rule or an auth code the registry did not accept. |
| `transferring the domain` | The transfer was cancelled or did not complete, the domain could not be checked at the other registrar, or it is no longer held through a registrar connection. |

If the domain could not be locked again at the other registrar, the reason
ends with `(the domain could not be locked again at the current registrar)`.
Check the lock there.

If the registry rejects the transfer after it was requested, you receive the
inbound transfer's own failure event instead, as for any inbound transfer.

In rare cases OpusDNS cannot tell whether the registry received the transfer
request. The renewal then stays pending while OpusDNS checks it. If no
transfer turns up, the tag is removed and you receive a failure event with the
step `transferring the domain`, after up to about seven days.

## Events

Filter on the domain name and the inbound transfer type to follow a renewal:

```bash
curl --get "$OPUSDNS_API_BASE/v1/events" \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --data-urlencode "object_type=DOMAIN" \
  --data-urlencode "type=INBOUND_TRANSFER" \
  --data-urlencode "object_id=example.com"
```

| Event | When |
| --- | --- |
| `INBOUND_TRANSFER` / `FAILURE` with `ERROR_TRANSFER_ON_RENEW_FAILED` | The attempt ended before the registry had the transfer, the transfer was cancelled, or it did not complete. |
| The inbound transfer's own events | Once the transfer is requested, as for any [inbound transfer](/products/domains/transfer#monitor-via-events). |

No event is created when the renewal is accepted: the `202` response is the
confirmation. See the [event object](/automation/events/event-object) for the
payload format.

## Errors

The renew request is refused with these errors before anything changes at the
other registrar:

| HTTP status | Code | Cause |
| --- | --- | --- |
| `400` | `ERROR_TLD_NOT_AVAILABLE` | The TLD is not available to your organization at OpusDNS. |
| `400` | `ERROR_DOMAIN_RENEWAL_NOT_ALLOWED` | `reason` explains: `current_expiry_date` does not match the other registrar; the other registrar reported no or an unreadable expiry date; your organization already holds the domain at OpusDNS; your organization has no OpusDNS registry account for the TLD; the TLD does not accept inbound transfers; the period is not one of the TLD's transfer periods; no transfer price is configured; or `expected_price` does not match the transfer price. |
| `400` | `ERROR_PREMIUM_PRICE_REQUIRED` | The domain is premium for a transfer and `expected_price` is missing. |
| `403` | `ERROR_DOMAIN_READ_ONLY` | The domain cannot be transferred on renew: no registrar connection of your organization holds it, OpusDNS has marked it `read_only`, or transfer on renew is not available for your account. |
| `404` | `ERROR_DOMAIN_NOT_FOUND` | No such domain in your organization. |
| `409` | `ERROR_DOMAIN_TRANSFER_ON_RENEW_PENDING` | A renewal is already transferring this domain. |
| `409` | `ERROR_DOMAIN_TRANSFER_NOT_ALLOWED` | The domain has a status at the other registrar that blocks a transfer; `prohibiting_statuses` lists it. |
| `409` | `ERROR_PREMIUM_PRICE_MISMATCH` | `expected_price` does not match the premium transfer price. |
| `422` | `ERROR_REGISTRAR_CREDENTIAL_REJECTED` | The other registrar rejected your registrar connection. Update the connection, then retry. |
| `422` | — | The request body is invalid, for example `expected_price` sent as a number. |
| `503` | `ERROR_DOMAIN_REGISTRAR_UNAVAILABLE` | The other registrar is unavailable. Retry after the number of seconds in the `Retry-After` header. |

<!-- UNVERIFIED: the error code and body of the 422 for an invalid request body (FastAPI validation handler not checked); only the status is verified. -->

Funds are not checked before the `202`. Insufficient funds end the attempt
with a failure event at the step `requesting the transfer`.

## Limits

- Only domains mirrored through a registrar connection of your organization
  can be transferred on renew. A domain whose connection was removed is
  refused with `403`.
- The TLD must accept inbound transfers at OpusDNS, and the period must be one
  of its transfer periods. Domains of TLDs that OpusDNS does not offer to your
  organization cannot be transferred this way.
- Domains at eNom or NICManager cannot be transferred on renew: neither registrar
  hands out the auth code, so the attempt fails at the step `fetching the auth code`.
  The same applies to `.be`, `.gr` and `.ro` domains at any registrar, where only
  the domain holder receives the code from the registry. Transfer these domains
  with an auth code you obtain yourself; see [Transfer a domain](/products/domains/transfer).
- Contacts are matched or created automatically; you cannot choose them. To
  use other contacts, change them on the OpusDNS domain once the transfer has
  completed.
- The transfer keeps the nameservers the domain has at the other registrar and
  does not create a DNS zone.
- TLDs with their own transfer mechanisms (see
  [Transfer a domain](/products/domains/transfer#tld-specific-transfer-mechanisms))
  follow the same rules as any inbound transfer of that TLD.

<!-- UNVERIFIED: whether TLDs with non-auth-code transfer mechanisms (.uk release, .eu/.be auth-code requests) work end to end through transfer on renew; the code fetches an auth code from the other registrar for every TLD. -->

## Related guides

- [Renew a domain](/products/domains/renew)
- [Transfer a domain](/products/domains/transfer)
- [Domains held at another registrar](/products/domains/manage#domains-held-at-another-registrar)
- [Status tags](/automation/tags/status-tags)
- [Events overview](/automation/events/overview)

## Related API Reference

- [`POST /v1/domains/{domain_reference}/renew`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/renew)
- [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains)
- [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference})
- [`DELETE /v1/domains/{domain_reference}/transfer`](/api-reference#tag/domain/DELETE/v1/domains/{domain_reference}/transfer)
- [`GET /v1/tlds/{tld}`](/api-reference#tag/tld/GET/v1/tlds/{tld})
- [`GET /v1/events`](/api-reference#tag/event/GET/v1/events)
