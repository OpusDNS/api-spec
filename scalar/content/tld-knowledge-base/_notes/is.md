## Registration model

The registry asks every new `.is` registrant to confirm their email address before a domain can be registered for them. The first registration for a registrant is therefore **two-step**:

1. `POST /v1/domains` accepts the registration and returns `201`. The registry sends an email with a confirmation link to the registrant's address.
2. The registrant opens the link. No account, password or signature is needed.
3. OpusDNS checks for the confirmation every hour and then registers the domain. A few minutes later, its registry status changes from `pendingCreate` to `ok`.

If the registrant does not confirm within **3 days**, the request is cancelled and refunded. A new request sends a new email.

A registrant who has already confirmed is not asked again, and their next `.is` domains are registered right away. This also applies to another contact with the same details. A contact with a different name, address, phone number or email address has to be confirmed again.

### While the registration waits

| Field | Value |
| --- | --- |
| `status_tags` | `CREATE_REQUESTED` and `VERIFICATION_REQUIRED`, returned with `include=tags` |
| `verification_required.deadlines` | The date by which the registrant has to confirm |
| `active_verifications` | A verification with `source` `REGISTRY` and `resolution` `REGISTRY_DIRECT`: the registrant confirms with the registry |
| `registry_statuses`, `nameservers`, `registered_on`, `expires_on` | Empty until the domain is registered |

- The price is reserved, and charged only once the domain is registered.
- The domain name is not reserved. If someone else registers it first, the request is cancelled and refunded.
- The domain cannot be updated.

Let the registrant know that the email comes from ISNIC, the `.is` registry, and not from you or OpusDNS.

## Contacts

A `.is` domain only takes a **registrant**. An organization is registered under the name in `org`.

## Transfers

The registry does not offer transfers between providers. [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer) is refused with `422` (`ERROR_DOMAIN_TRANSFER_NOT_SUPPORTED`), and `.is` domains have no auth code.
