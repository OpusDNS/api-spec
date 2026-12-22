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

## Transfers

A transfer request takes no registrant, and one that is supplied is refused with `422`. The domain keeps its current holder, who is added to your organization as a contact. To move the domain to another holder, change the registrant after the transfer.
