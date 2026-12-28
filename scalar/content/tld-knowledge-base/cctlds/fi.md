# 🇫🇮 .fi — Finland

> The **.fi** is a country-code top-level domain (ccTLD) operated by Finnish Transport and Communications Agency Traficom. This article documents the technical, operational, and contractual requirements for the TLD, along with special considerations for registry, registrar, and domain management.

## General Information

| Property | Value |
| --- | --- |
| TLD Type | ccTLD |
| Registry | Finnish Transport and Communications Agency Traficom |
| Registry Country | Finland |
| Registry Website | [traficom.fi](https://traficom.fi) |
| Provisioning Protocol | EPP |
| Second-Level Registration | ✅ Yes |
| Accreditation Required | ✅ Yes |

## Domain Lifecycle

| Property | Value |
| --- | --- |
| Registration Period | 1–5 years |
| Renewal Period | 1–5 years |
| Transfer Renewal Period | 1 year |
| Deletion Policy | Immediate, At expiration |
| Auto-Renew Enabled | ❌ No |
| Auto-Renewal Before Expiry | 7 days before expiration |
| Sync After Operations | registration, renewal, transfer |

**Grace periods**

| Period | Duration |
| --- | --- |
| Add Grace Period | 0 days |
| Standard Grace Period | 0 days |
| Redemption Period | 30 days |
| Pending Restore | 0 days |
| Pending Delete | 0 days |

## Launch Phases & Availability

| Property | Value |
| --- | --- |
| General Availability | ✅ TLD is live |
| TMCH / Trademark Claims | ❌ No |

## Domain Characteristics

| Property | Value |
| --- | --- |
| Domain Length | 2–63 characters |
| IDN Support | ✅ Yes |
| Premium Domains | ❌ No |
| Reserved Domains | ❌ No |
| Registry Lock | ❌ No |

## Contacts & Roles

| Property | Value |
| --- | --- |
| Required Contacts | Domain Owner |
| Supported Roles | Domain Owner, Technical Contact |
| Thick WHOIS | ✅ Yes |
| Privacy Proxy Allowed | ❌ No |
| Contacts Transferable | ❌ No |
| Allowed Postal Types | Local |
| AuthInfo Required | ✅ Yes (8–64 characters) |

## Nameservers & DNS

| Property | Value |
| --- | --- |
| Nameserver Count | 2–10 |
| Host Objects Allowed | ❌ No |
| Registry Nameserver Check | ✅ Yes |
| DNSSEC Allowed | ✅ Yes |
| DNSSEC Required | ❌ No |
| DNSSEC Mode | DS |
| CZDS (Zone Download) | ❌ No |

## Transfer Policy

| Property | Value |
| --- | --- |
| Transfer Lock Enabled | ❌ No |
| Transfer Duration | At once |
| Transfer Extends Domain | ❌ No |

## Dispute Resolution

| Property | Value |
| --- | --- |
| Dispute Resolution Available | ❌ No |

## Contact Attributes

A `.fi` registrant sends one attribute that identifies it. Which one depends on whether the registrant is an individual or an organization, and on whether it is Finnish.

### Attributes per registrant

| Registrant | Contact `org` | Contact `country` | `attributes` to send |
| --- | --- | --- | --- |
| Company in Finland | Set | `FI` | `"TRAFICOM_REGISTER_NUMBER": "1234567-1"` |
| Company in another country | Set | Not `FI` | `"TRAFICOM_REGISTER_NUMBER": "HRB 20446"` |
| Individual in Finland | Not set | `FI` | `"TRAFICOM_PERSONAL_IDENTITY_CODE": "010190-900P"` |
| Individual in another country | Not set | Not `FI` | `"TRAFICOM_BIRTH_DATE": "1985-04-12"` |
| Association | Set | `FI` | `"TRAFICOM_CONTACT_TYPE": "association"`<br>`"TRAFICOM_REGISTER_NUMBER": "1234567-1"` |
| Municipality | Set | `FI` | `"TRAFICOM_CONTACT_TYPE": "municipality"`<br>`"TRAFICOM_REGISTER_NUMBER": "1234567-1"` |

A foundation, a political party, a state and a public law entity follow the same form as an association, with their own `TRAFICOM_CONTACT_TYPE`.

### When the contact does not match the registrant

`TRAFICOM_CONTACT_TYPE` and `TRAFICOM_IS_FINNISH` are optional. Without them, the values are taken from the contact:

- A contact with an `org` is a company, and a contact without one is an individual.
- A contact whose `country` is `FI` is Finnish, and any other contact is not.

Send them when these values are not correct for the registrant:

| Registrant | Contact `org` | Contact `country` | `attributes` to send |
| --- | --- | --- | --- |
| Finnish individual who lives in another country | Not set | Not `FI` | `"TRAFICOM_IS_FINNISH": "true"`<br>`"TRAFICOM_PERSONAL_IDENTITY_CODE": "010190-900P"` |
| Individual who lives in Finland and has no Finnish personal identity code | Not set | `FI` | `"TRAFICOM_IS_FINNISH": "false"`<br>`"TRAFICOM_BIRTH_DATE": "1985-04-12"` |
| Finnish company with an address in another country | Set | Not `FI` | `"TRAFICOM_IS_FINNISH": "true"`<br>`"TRAFICOM_REGISTER_NUMBER": "1234567-1"` |
| Foreign company with an address in Finland | Set | `FI` | `"TRAFICOM_IS_FINNISH": "false"`<br>`"TRAFICOM_REGISTER_NUMBER": "HRB 20446"` |
| Finnish individual whose contact has an `org` | Set | `FI` | `"TRAFICOM_CONTACT_TYPE": "private_individual"`<br>`"TRAFICOM_PERSONAL_IDENTITY_CODE": "010190-900P"` |

### Attribute values

| Attribute | Type | Required | Value |
| --- | --- | --- | --- |
| `TRAFICOM_REGISTER_NUMBER` | String | Organizations | Finnish organization: the business ID, in the form `NNNNNNN-N` and with a correct check digit<br>Other organization: its register number, in any format |
| `TRAFICOM_PERSONAL_IDENTITY_CODE` | String | Finnish individuals | The Finnish personal identity code, such as `010190-900P`, with a correct check character<br>The character after the date depends on the century of birth: `-` or `U` to `Y` for 1900 to 1999, `A` to `F` from 2000 |
| `TRAFICOM_BIRTH_DATE` | Date | Individuals who are not Finnish | The date of birth, such as `1985-04-12` |
| `TRAFICOM_CONTACT_TYPE` | Enum | ➖ Optional | `private_individual`, `company`, `association`, `foundation`, `political_party`, `municipality`, `state` or `public_law_entity` |
| `TRAFICOM_IS_FINNISH` | Boolean | ➖ Optional | `"true"` or `"false"`, sent as a string |

### Request

Send `contacts.registrant` as a list, with the attributes in its entry. This [`POST /v1/domains`](/api-reference#tag/domain/POST/v1/domains) request registers a domain for a company in Finland:

```json
{
  "name": "example.fi",
  "period": { "value": 1, "unit": "y" },
  "renewal_mode": "renew",
  "contacts": {
    "registrant": [
      {
        "contact_id": "contact_01h45ytscbebyvny4gc8cr8ma2",
        "attributes": {
          "TRAFICOM_REGISTER_NUMBER": "1234567-1"
        }
      }
    ],
    "tech": [
      { "contact_id": "contact_01h45ytscbebyvny4gc8cr8ma3" }
    ]
  },
  "nameservers": [
    { "hostname": "ns1.example.com" },
    { "hostname": "ns2.example.net" }
  ]
}
```

For another registrant, replace the `attributes` with the ones in the tables above.

The attributes can also be stored on the contact, in a contact attribute set for the TLD `fi`, created with [`POST /v1/contacts/attribute-sets`](/api-reference#tag/contact/POST/v1/contacts/attribute-sets) and linked to the contact with [`PATCH /v1/contacts/{contact_id}/link/{contact_attribute_set_id}`](/api-reference#tag/contact/PATCH/v1/contacts/{contact_id}/link/{contact_attribute_set_id}). See [Registry-specific attributes](/products/domains/registry-attributes).

### Refused requests

A request whose contacts do not follow these rules is refused with `422`, and the `pointer` of each error names the field to correct:

| Request | `pointer` |
| --- | --- |
| Organization without a register number, or a Finnish one with an invalid business ID | `contacts.registrant[0].attributes.TRAFICOM_REGISTER_NUMBER` |
| Finnish individual without a personal identity code, or with an invalid one | `contacts.registrant[0].attributes.TRAFICOM_PERSONAL_IDENTITY_CODE` |
| Individual who is not Finnish, without a date of birth | `contacts.registrant[0].attributes.TRAFICOM_BIRTH_DATE` |
| Technical contact without an `org` | `contacts.tech[0]` |

## Technical contact

A technical contact is optional, and a domain takes one at most. It must have an `org`, and it needs no attributes. Administrative and billing contacts in the request are ignored.

## Name servers

A domain has between 2 and 10 name servers. A registration or a domain update that would leave it with fewer or more is refused with `422`. A transfer that sends no name servers keeps the current ones.

## Auth codes

A registration generates an auth code unless the request sets an `auth_code`. Request a new one with [`POST /v1/domains/{domain_reference}/auth-code`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/auth-code), or set your own with `auth_code` on [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference}).

- A code has 8 to 64 characters, with at least one lowercase letter, one uppercase letter, one digit and one special character. The characters `?`, `&`, `<` and `>` are not accepted.
- A code is valid for **30 days**, until the time in `auth_code_expires_on`, and for one transfer.

## Transfers

A `.fi` transfer is **immediate**. [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer) completes it, with no pending phase and nothing for either registrar to approve or reject.

- An `auth_code` is required. A wrong one is refused with `403` and the code `ERROR_DOMAIN_TRANSFER_INVALID_AUTH_CODE`, and the transfer can be requested again with the correct one.
- The **holder does not change**. A `contacts.registrant` in the request is refused with `422`. The domain carries a copy of its current registrant, imported as a contact in your organization.
- The transfer adds **no period**, and the expiry date does not change.
- Name servers in the request are set right after the transfer, once **all of them answer for the domain**. Set up the zone on them before the transfer. If one of them still does not answer after about one hour, the domain keeps its current name servers and a domain modification failure event reports it. A transfer that sends no name servers also keeps the current ones.
- The domain has no auth code after the transfer. Request one when it is needed.

## Changing the registrant

Change the registrant with [`POST /v1/domains/{domain_reference}/registrant-change`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/registrant-change). A domain update that changes it is refused with `409`. Send the new registrant with its attributes, as described under Contact Attributes:

```json
{
  "registrant": {
    "contact_id": "contact_01h45ytscbebyvny4gc8cr8ma2",
    "attributes": {
      "TRAFICOM_REGISTER_NUMBER": "1234567-1"
    }
  }
}
```

What happens next depends on whether the new contact is the same holder, which means the same register number or personal identity code and the same contact type:

| New registrant | Status after the request | Next step |
| --- | --- | --- |
| Same holder | `completed`, or `not_material` when the name, organization and email are unchanged | None |
| Another holder | `pending_registry` | The current registrant receives a code by email. Send it as `auth_code` in the `fields` of [`POST /v1/domains/{domain_reference}/registrant-change/confirm`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/registrant-change/confirm) within 30 days |

- A wrong code is refused with `422` and the code `ERROR_DOMAIN_REGISTRANT_CHANGE_AUTH_CODE`. The change stays pending, and the confirmation can be repeated.
- The registrant is changed alone. A request that also changes the technical contact is refused with `422`.
- The change is free of charge, and the expiry date does not change.

## Deletion and restore

A deleted domain can be restored with [`POST /v1/domains/{domain_reference}/restore`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/restore) for **30 days**. The restore includes a renewal of 1 year.

## Domain statuses

`.fi` has no client-managed statuses. A domain update that sets one is refused with `422`, and this includes the transfer lock.
