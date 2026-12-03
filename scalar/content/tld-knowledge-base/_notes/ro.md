## Auth codes

A `.ro` domain has no auth code in OpusDNS. Its `auth_code` is always `null`: after a registration and after a transfer.

The transfer key of a `.ro` domain is issued to the domain holder, never to the registrar. The holder logs in to the registry's domain portal with the domain name and the domain password, and requests the key there. The key is sent to the holder by email. OpusDNS registers the domain with a random domain password that it does not keep, so the holder sets their own through the password reset in the portal.

- An `auth_code` supplied on [`POST /v1/domains`](/api-reference#tag/domain/POST/v1/domains) is ignored.
- [`POST /v1/domains/{domain_reference}/auth-code`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/auth-code) is refused with `422` and the code `ERROR_DOMAIN_AUTH_CODE_NOT_SUPPORTED`.
- An `auth_code` supplied on [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference}) is refused with `422` and the code `ERROR_REGISTRY_POLICY`.

## Transfers

- An `auth_code` is required on [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer). Send the transfer key the holder requested in the registry's domain portal, as described under Auth codes. The key is used for the transfer only, and the `auth_code` of the domain remains `null`.
- The **holder does not change**. A transfer takes no contacts, and a contact supplied in any role is refused with `422`. The domain carries a copy of its current registrant, imported as a contact in your organization.
