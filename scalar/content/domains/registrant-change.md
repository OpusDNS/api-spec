# Change the registrant

A change of registrant moves a domain to a new holder. Use the registrant change
endpoint for it: one request with the contact of the new registrant, the same
for every TLD. What differs between TLDs is what happens after the request, and
the `status` of the response tells you.

<scalar-callout type="info">
On some TLDs a change of registrant is charged and starts a new registration
term. Read the <a href="#what-a-tld-requires">policy of the TLD</a> before you
send the request.
</scalar-callout>

## Request a change

Send a `POST` request to `/v1/domains/{domain_reference}/registrant-change`.
`{domain_reference}` is the domain name or the domain ID.

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.com/registrant-change" \
  --request POST \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "registrant": "contact_01h45ytscbebyvny4gc8cr8ma2"
  }'
```

### Request fields

| Field | Required | Description |
| --- | --- | --- |
| `registrant` | Yes | The contact that becomes the registrant. Send the contact ID, or an object with `contact_id` and `attributes` when the TLD requires contact attributes on the new registrant. |
| `contacts` | No | Other contact roles to change in the same request, for example `admin`. Roles you omit remain unchanged. The registrant is never sent here. |
| `transfer_lock_opt_out` | No | Set to `true` to skip the transfer lock that follows the change. Applies only where the policy of the TLD has a lock. Defaults to `false`. |
| `attributes` | No | Domain attributes the TLD requires on the change, such as a legal confirmation. |
| `fields` | No | The values for the `request_fields` of the TLD policy. They are passed to the registry and never stored. |

The new registrant must be a contact of your organization and complete enough to
be attached to a domain.

### Response

The request answers `201` with the registrant change:

```json
{
  "registrant_change_id": "registrant_change_01h45ytscbebyvny4gc8cr8ma9",
  "domain_id": "domain_01h45ytscbebyvny4gc8cr8ma0",
  "status": "completed",
  "material": true,
  "previous_registrant": "contact_01h45ytscbebyvny4gc8cr8ma1",
  "new_registrant": "contact_01h45ytscbebyvny4gc8cr8ma2",
  "confirmation_method": "designated_agent",
  "transfer_lock_opt_out": false,
  "confirmation_deadline": null,
  "transfer_lock_until": "2027-02-20T10:00:00Z",
  "failure_reason": null,
  "created_on": "2026-12-22T10:00:00Z"
}
```

| Field | Description |
| --- | --- |
| `status` | Where the change stands. See [Statuses](#statuses). |
| `material` | Whether the name, organization or email of the registrant changes. |
| `confirmation_method` | How the change was confirmed, or `null` when no confirmation applies. |
| `confirmation_deadline` | When a waiting change expires. |
| `transfer_lock_until` | End of the transfer lock set by this change. |
| `failure_reason` | Why the change ended as `failed`, `rejected` or `expired`. |

A domain has one open change at a time. A second request while one is open
answers `409` with the ID of the open change.

## Statuses

| Status | Meaning | Can be withdrawn |
| --- | --- | --- |
| `completed` | The change is done. | No |
| `not_material` | The change is done, and the name, organization and email are the same on both contacts. No transfer lock and no notices apply. | No |
| `pending_registry` | The change waits for the registry, or for a confirmation the registry asked for. | Yes, where the TLD allows it |
| `pending_confirmation` | The change waits for a person to confirm on an OpusDNS page. | Yes |
| `pending_manual` | The change waits for OpusDNS to carry it out with the registry. | Yes, until it is started |
| `executing` | The change is being carried out. | No |
| `rejected` | The registry or a registrant refused the change. | No |
| `expired` | Nobody confirmed the change before `confirmation_deadline`. | No |
| `failed` | The registry refused or ended the change, or it could not be executed. | No |
| `canceled` | The change was withdrawn. | No |
| `confirmed` | Reserved. Treat it as a pending status. | Yes |

After a change ends as `rejected`, `expired`, `failed` or `canceled`, a new
request can be made.

## What a TLD requires

`GET /v1/tlds/{tld}` returns the policy of the TLD under
`contacts.registrant_change_policy`. The policy is always present.

| Key | Meaning |
| --- | --- |
| `confirmation` | Who confirms the change: `registrar`, `registry` or `none`. With `registry`, the request can end in a pending status. |
| `confirmation_window` | How long a waiting change is kept. It becomes `confirmation_deadline` on the change. |
| `prior_registrant_notice` | Whether OpusDNS emails both registrants when the change completes. |
| `transfer_lock_after_change` | Length of the transfer lock after the change. `P0D` means no lock. |
| `fee` | `trade` when the change is charged at your trade price for the TLD, otherwise `none`. |
| `renews_domain` | Whether the change starts a new registration term. |
| `request_fields` | Inputs to send in `fields` with the request. |
| `confirmation_fields` | Inputs to send in `fields` when confirming the change. |

A field has a `key`, a `type` (`string`, `enum` or `boolean`), the allowed
`values` of an enum, and `required`. A key the policy does not declare, or a
required one left blank, answers `422` with the code
`ERROR_DOMAIN_REGISTRANT_CHANGE_FIELD_INVALID`.

Some TLDs also require a legal confirmation on the change. These are the
`legal_requirements` of the TLD with the operation `registrant_change` and the
type `confirmation`. Send each one in `attributes`.

## gTLDs

On gTLDs the change follows the ICANN Transfer Policy and completes with the
request.

- A change is **material** when the first name, last name, organization or
  email differs between the two contacts. Any other change ends as
  `not_material`.
- The request counts as the consent of both registrants, because OpusDNS and
  the reseller act as their Designated Agent. `confirmation_method` is
  `designated_agent`.
- When a material change completes, OpusDNS emails the previous and the new
  registrant.
- After a material change the domain cannot be transferred to another registrar
  for 60 days, unless the request sets `transfer_lock_opt_out`. The end of the
  lock is in `transfer_lock_until`.

While the lock is active, the domain carries the status
`clientTransferProhibited`, and a request that removes it answers `409` with the
code `ERROR_DOMAIN_TRANSFER_LOCK_ACTIVE`. The lock is lifted automatically at
`transfer_lock_until`.

## ccTLDs

Most ccTLDs complete the change with the request, with no fee, no transfer lock
and no notice from OpusDNS. The TLDs below have their own procedure.

| TLD | Status after the request | Who has to act | Deadline | Fee | New term |
| --- | --- | --- | --- | --- | --- |
| `.be` | `pending_registry` | The current registrant forwards a code, and you confirm with it | 7 days | Trade | Yes |
| `.lu` | `pending_registry` | The administrative contact of the domain approves by email | 60 days | Trade | Yes |
| `.lt` | `completed` | The current registrant starts the change in the registry portal before the request | 7 days after that step | Trade | Yes |
| `.no` | `pending_confirmation` | The new registrant signs the applicant declaration | 30 days | Trade | Yes |
| `.ro` | `completed` | The current registrant provides an authorization key before the request | None | Trade | Yes |
| `.ee` | `pending_registry` | The current registrant confirms by email | 2 days | None | No |
| `.fi` | `completed` or `pending_registry` | The current registrant forwards a code, and you confirm with it, when the new registrant is another holder | 30 days | None | No |
| `.dk` | `completed` or `pending_registry` | The new registrant completes the registry's identity check, when it is still owed | 31 days | None | No |
| `.co.za`, `.net.za`, `.org.za`, `.web.za` | `pending_registry` | No one; the registry applies the change after about 5 days | 7 days | None | No |

Where the change starts a new term, the domain expires one year after the
change, regardless of the time remaining on the previous term.

### `.be`

1. The request answers `pending_registry` with a deadline 7 days ahead.
2. The registry emails a code to the current registrant.
3. Send the code to complete the change:

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.be/registrant-change/confirm" \
  --request POST \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "fields": {
      "auth_code": "123-456-789-012-345"
    }
  }'
```

- A wrong or expired code answers `422` with the code
  `ERROR_DOMAIN_REGISTRANT_CHANGE_AUTH_CODE`. The change stays pending and the
  confirmation can be repeated.
- A domain with its transfer lock on answers `409` on both steps. Remove
  `clientTransferProhibited` from the domain first.

### `.lu`

The registry emails the administrative contact of the domain, who approves or
rejects the change. There is nothing to confirm through the API: the change
becomes `completed`, `rejected` or `failed` once the registry reports the
outcome. The registry ends an unanswered request before the 60 days.

A change that is withdrawn, rejected or expires is charged a
[cancellation fee](#fees).

### `.lt`

The current registrant starts the change in the registry's registrant portal and
enters the name and the email of the new holder there. Send the request within 7
days, with a new registrant that has the same name and email. It completes with
the request.

- Without that step, the request answers `409` with the code
  `ERROR_DOMAIN_REGISTRANT_CHANGE_NOT_INITIATED`.
- A different name or email answers `422` with the code
  `ERROR_DOMAIN_REGISTRANT_CHANGE_DETAILS_MISMATCH`, with the mismatching one in
  `field`.
- The registry does not allow the change in the first 30 days after the
  registration.

### `.no`

The request counts as the consent of the current registrant. OpusDNS emails the
new registrant a link to the applicant declaration, with reminders on days 7,
14, 21 and 27. Once the declaration is signed, the change completes.

To send the email again, call
`POST /v1/domains/tld-specific/no/{domain_reference}/resend-declaration-email`,
at most once every 10 minutes.

### `.ro`

The current registrant requests an authorization key for the change in the
registry's domain portal. Send it in `fields`:

```json
{
  "registrant": "contact_01h45ytscbebyvny4gc8cr8ma2",
  "fields": {
    "auth_code": "the-authorization-key"
  }
}
```

The change completes with the request. A key that is invalid or was already used
answers `422` with the code `ERROR_DOMAIN_REGISTRANT_CHANGE_AUTH_CODE`.

### `.ee`

Send `"attributes": {"internet_ee_registrant_agreement": "true"}` and no other
contact role. The registry emails the current registrant, who confirms or
rejects the change within 2 days. The request completes at once when the
registry does not ask for a confirmation. OpusDNS emails both registrants when
the change completes.

### `.dk`

Send `"attributes": {"punktum_dk_terms_acceptance": "true"}`, the acceptance of
the registry's terms by the new registrant.

- When the new registrant has already passed the registry's identity check, the
  change completes with the request.
- Otherwise it stays `pending_registry` until the new registrant completes the
  check, for up to 31 days. A check that is not completed in time ends the
  change as `expired`, and a failed one as `rejected`.
- A pending `.dk` change cannot be withdrawn.

### `.za` second-level zones

The registry notifies the registrant and applies the change after about 5 days.
The change becomes `completed` or `failed` when the registry reports the
outcome.

### TLDs changed manually

For `.pt`, and for domains that OpusDNS manages manually at the registry, the
OpusDNS support team carries out the change with the registry.

- The request answers `pending_manual`. There is no deadline.
- The change can be withdrawn until the support team starts it. From then on it
  is `executing`, and a withdrawal answers `409`.
- The change ends as `completed`, or as `failed` or `rejected` with the reason
  in `failure_reason`.

## Fees

Where `fee` is `trade`, the change is charged at your trade price for the TLD.
The amount is reserved when the change is requested and charged when it
completes. A change that ends without completing releases the reservation in
full.

On `.lu`, a change that is withdrawn, rejected or expires is also charged a
cancellation fee, as a separate transaction with the `product_type`
`cancel_fee` and the action `trade`. A completed change does not incur it.
The fee that applies to your organization is returned by
[`GET /v1/organizations/{organization_id}/pricing/product-type/{product_type}`](/api-reference#tag/organization/GET/v1/organizations/{organization_id}/pricing/product-type/{product_type})
with the product type `cancel_fee`.

## Withdraw a pending change

Send a `DELETE` request to `/v1/domains/{domain_reference}/registrant-change`:

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.lu/registrant-change" \
  --request DELETE \
  --header "X-Api-Key: $OPUSDNS_API_KEY"
```

It answers `204`, and the change becomes `canceled`. It answers `409` with the
code `ERROR_DOMAIN_REGISTRANT_CHANGE_STATE` when nothing can be withdrawn.

## Follow a change

- `GET /v1/domains/{domain_reference}/registrant-change` returns the latest
  change of the domain, in any status.
- `GET /v1/domains/{domain_reference}/registrant-changes` returns the history,
  newest first.
- `GET /v1/domains/{domain_reference}?include=registrant_change` adds the open
  change to the domain, or the completed one while its transfer lock is active.
- Each change logs [events](/products/events) of the type `REGISTRANT_CHANGE` on
  the domain: `NOTIFICATION` when it enters a pending status, `SUCCESS` when it
  completes, `FAILURE` when it is rejected, expires or fails, and `CANCELED`
  when it is withdrawn.

## Change registrants in bulk

The batch command `domain_registrant_change_bulk` on `POST /v1/jobs` runs one
registrant change per domain. A `template` applies to every instance, and an
instance can override it.

```json
{
  "commands": [
    {
      "command": "domain_registrant_change_bulk",
      "version": "v1",
      "payload": {
        "template": {
          "registrant": "contact_01h45ytscbebyvny4gc8cr8ma2"
        },
        "instances": [
          { "name": "example.com" },
          { "name": "example.org", "transfer_lock_opt_out": true }
        ]
      }
    }
  ]
}
```

- A batch takes 1 to 1000 instances, each identified by `name` or `domain_id`.
- The command does not take `fields`, so TLDs with `request_fields` are changed
  one request at a time.
- A change that waits after the request still waits after the job. A `.be`
  change, for example, still needs its confirmation per domain.

See [Jobs](/products/jobs) for how batches are submitted and followed.

## Errors

| HTTP | Code | When |
| --- | --- | --- |
| `404` | `ERROR_DOMAIN_REGISTRANT_CHANGE_NOT_FOUND` | The domain never had a registrant change. |
| `409` | `ERROR_DOMAIN_REGISTRANT_CHANGE_PENDING` | Another change is open on the domain. `registrant_change_id` names it. |
| `409` | `ERROR_DOMAIN_REGISTRANT_CHANGE_STATE` | The domain or the change is not in a state that allows the request, for example when the contact already is the registrant. |
| `409` | `ERROR_DOMAIN_REGISTRANT_CHANGE_NOT_INITIATED` | `.lt`: the current registrant has not started the change in the registry portal. |
| `409` | `ERROR_DOMAIN_UPDATE_PENDING` | An earlier update of the domain is still pending at the registry. |
| `422` | `ERROR_DOMAIN_REGISTRANT_CHANGE_NOT_SUPPORTED` | The registrant of this TLD cannot be changed this way. Also answered by `PATCH /v1/domains/{domain_reference}` on TLDs whose registrant changes through this endpoint only. |
| `422` | `ERROR_DOMAIN_REGISTRANT_CHANGE_FIELD_INVALID` | A value in `fields` is missing, not declared by the policy, or not allowed. `field` names it. |
| `422` | `ERROR_DOMAIN_REGISTRANT_CHANGE_AUTH_CODE` | `.be`, `.ro`: the code or key is wrong, expired or already used. |
| `422` | `ERROR_DOMAIN_REGISTRANT_CHANGE_DETAILS_MISMATCH` | `.lt`: the new registrant does not match the entry in the registry portal. |
| `422` | `ERROR_REGISTRY_POLICY` | The registry refused the change, or a required legal confirmation is missing. |

When the registry refuses a change during the request, the request answers the
error, and the change is stored with the status `failed`.

## Related API Reference

- [`POST /v1/domains/{domain_reference}/registrant-change`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/registrant-change)
- [`POST /v1/domains/{domain_reference}/registrant-change/confirm`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/registrant-change/confirm)
- [`GET /v1/domains/{domain_reference}/registrant-change`](/api-reference#tag/domain/GET/v1/domains/{domain_reference}/registrant-change)
- [`GET /v1/domains/{domain_reference}/registrant-changes`](/api-reference#tag/domain/GET/v1/domains/{domain_reference}/registrant-changes)
- [`DELETE /v1/domains/{domain_reference}/registrant-change`](/api-reference#tag/domain/DELETE/v1/domains/{domain_reference}/registrant-change)
- [`GET /v1/tlds/{tld}`](/api-reference#tag/tld/GET/v1/tlds/{tld})
