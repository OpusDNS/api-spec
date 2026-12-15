# Custom fields

Custom fields hold your own typed data on domains, such as a cost centre, an
order number or the price you charge your customer. You define a field once
for your organization, then give each domain a value for it.

Most teams define their fields in the dashboard (see
[Custom fields in the dashboard](/products/custom-fields/dashboard)) and set
values through the API as part of their provisioning. Both work the same way:
everything on this page can be done with the API alone.

## Field properties

| Field | Type | Description |
| --- | --- | --- |
| `custom_field_id` | `string` | Unique identifier of the field (TypeID format, e.g. `custom_field_01jxe8k5f2e6kbn5w4m3f1q9za`). |
| `key` | `string` | Identifier used in requests: lowercase letters, digits and underscores, starting with a letter, at most 64 characters. Cannot change. |
| `label` | `string` | A human-readable label, at most 255 characters. |
| `type` | `string` | The type of value the field holds: `string`, `text`, `number`, `boolean`, `select` or `price`. Cannot change. |
| `config` | `object` | Type-specific limits and the default value. See [Field types](#field-types). |
| `required` | `boolean` | Whether every new domain must have a value. Defaults to `false`. |
| `visible` | `boolean` | Whether the field is shown by default, for example as a column in the dashboard. Defaults to `true`. |
| `priority` | `integer` | Sort position; fields are listed by priority, then key. Defaults to `0`. |
| `organization_id` | `string` | The organization that defines the field. |
| `inherited` | `boolean` | Whether an organization above yours defines the field, which makes it read-only for you. |

## Field types

| Type | Value | `config` |
| --- | --- | --- |
| `string` | A single line of text, 1 to 255 characters. | `max_length` (up to 255), `default` |
| `text` | Longer text, 1 to 4000 characters. | `max_length` (up to 4000), `default` |
| `number` | A JSON number, at most 15 significant digits and 10 decimal places. | `min`, `max`, `default` |
| `boolean` | `true` or `false`. | `default` |
| `select` | One of the field's options. | `options` (required), `default` |
| `price` | An object: `{"amount": "12.50", "currency": "EUR"}`. The amount is a non-negative decimal **string**; the currency an ISO 4217 code. | `currencies`, `default` |

Text values cannot be blank. A `select` field's options must be unique when
case and accents are ignored, and a `price` field's `currencies`, when set,
limits the currencies a value may use. A `default` must itself be a valid value
for the field.

## Required fields and defaults

When you register or transfer a domain:

- a field you leave out gets its `default`, if it has one;
- a field you send with `"value": null` stays empty, without its default;
- a request that leaves a `required` field without a value is refused with
  `422`, naming every missing key.

Required fields apply to new domains only. Making a field required does not
change domains that already exist, and a required field's value cannot be
removed afterwards.

## Sub-organizations and inheritance

An organization sees its own fields and those of the organizations above it.
A field defined by a parent applies to the domains of every sub-organization:
sub-organizations can set values for it, but only the organization that
defines a field can change or delete its definition. Changing or deleting an
inherited field fails with `403`. A field of a sub-organization, or of an
unrelated organization, answers `404`.

A key is unique across everything one organization can see, so creating a
field fails with `409` when its key is already used by your organization, an
organization above it or one of its sub-organizations.

## Permissions

| Permission | Allows |
| --- | --- |
| `custom_fields:read` | Listing and reading field definitions. |
| `custom_fields:manage` | Creating and updating fields, and setting values with `POST /v1/custom-fields/objects`. |
| `custom_fields:delete` | Deleting fields. |

Setting values while you register, transfer or update a domain needs only the
permission for that domain operation. See
[Roles & permissions](/account/organizations/roles).

## Define a field

```bash
curl "$OPUSDNS_API_BASE/v1/custom-fields" \
  --request POST \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "key": "cost_centre",
    "label": "Cost centre",
    "type": "select",
    "config": {
      "options": ["Marketing", "Engineering", "Sales"],
      "default": "Marketing"
    },
    "required": true,
    "priority": 10
  }'
```

Response (`201 Created`):

```json
{
  "custom_field_id": "custom_field_01jxe8k5f2e6kbn5w4m3f1q9za",
  "organization_id": "organization_01jxe7v2a9c4r8t6y5m3n2p1qd",
  "key": "cost_centre",
  "label": "Cost centre",
  "type": "select",
  "config": {
    "options": ["Marketing", "Engineering", "Sales"],
    "default": "Marketing"
  },
  "required": true,
  "visible": true,
  "priority": 10,
  "inherited": false,
  "created_on": "2026-12-10T10:00:00Z",
  "updated_on": "2026-12-10T10:00:00Z"
}
```

A price field that accepts euros and US dollars:

```json
{
  "key": "resale_price",
  "label": "Resale price",
  "type": "price",
  "config": { "currencies": ["EUR", "USD"] }
}
```

## List and read fields

```bash
curl "$OPUSDNS_API_BASE/v1/custom-fields" \
  --header "X-Api-Key: $OPUSDNS_API_KEY"
```

Returns every field your organization sees, its own and inherited ones, by
priority, then key. Read one field with
`GET /v1/custom-fields/{custom_field_id}`.

## Update a field

`label`, `config`, `required`, `visible` and `priority` can change; leave a
property out to keep it. `config` is replaced whole, so send every setting you
want to keep.

```bash
curl "$OPUSDNS_API_BASE/v1/custom-fields/custom_field_01jxe8k5f2e6kbn5w4m3f1q9za" \
  --request PATCH \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "config": {
      "options": ["Marketing", "Engineering", "Sales", "Support"],
      "default": "Marketing"
    }
  }'
```

<scalar-callout type="info">
Narrowing a config, such as removing a select option or lowering <code>max_length</code>, leaves stored values as they are. Only new values are checked against the new config.
</scalar-callout>

## Delete a field

```bash
curl "$OPUSDNS_API_BASE/v1/custom-fields/custom_field_01jxe8k5f2e6kbn5w4m3f1q9za" \
  --request DELETE \
  --header "X-Api-Key: $OPUSDNS_API_KEY"
```

<scalar-callout type="warning">
Deleting a field also deletes every value stored for it, on every domain, including the domains of sub-organizations.
</scalar-callout>

## Set values

Every way of setting values names a field by `key` or by `custom_field_id`,
never both. A key resolves to your organization's own field first, then to
the nearest organization above it.

### When you register or transfer a domain

Send `custom_fields` with
[`POST /v1/domains`](/api-reference#tag/domain/POST/v1/domains) or
[`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer):

```bash
curl "$OPUSDNS_API_BASE/v1/domains" \
  --request POST \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "name": "example.com",
    "period": { "unit": "y", "value": 1 },
    "contacts": {
      "registrant": "contact_01h45ytscbebyvny4gc8cr8ma2",
      "admin": "contact_01h45ytscbebyvny4gc8cr8ma2",
      "tech": "contact_01h45ytscbebyvny4gc8cr8ma2",
      "billing": "contact_01h45ytscbebyvny4gc8cr8ma2"
    },
    "renewal_mode": "renew",
    "custom_fields": [
      { "key": "cost_centre", "value": "Engineering" },
      { "key": "resale_price", "value": { "amount": "19.90", "currency": "EUR" } }
    ]
  }'
```

The values are checked before anything is sent to the registry or charged, so
an invalid value or a missing required field refuses the whole request:

```json
{
  "status": 422,
  "code": "ERROR_CUSTOM_FIELD_REQUIRED_MISSING",
  "detail": "Required custom fields have no value: cost_centre",
  "keys": ["cost_centre"]
}
```

The response carries the domain's `custom_fields`, as if you had asked for
`include=custom_fields`.

### On an existing domain

Send `custom_fields` with
[`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference}).
`add` sets values, replacing any the domain has; `remove` removes them. A field
you do not name keeps its value. Custom-field values are never sent to the
registry.

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.com" \
  --request PATCH \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "custom_fields": {
      "add": [{ "key": "cost_centre", "value": "Sales" }],
      "remove": [{ "key": "resale_price" }]
    }
  }'
```

Each field may appear once across `add` and `remove`, and a required field
cannot be removed.

A PATCH that changes only `custom_fields` also works on locked and pending
domains, such as update-prohibited ones, because nothing is sent to the
registry. Read-only domains and domains held at another registrar refuse a
PATCH; set their values on many domains at once instead.

### On many domains at once

[`POST /v1/custom-fields/objects`](/api-reference#tag/custom-field/POST/v1/custom-fields/objects)
changes up to 250 domains in one request, whatever their status, including
read-only domains and domains held at another registrar. Name each domain by
its ID or by its name; a value of `null` in `add` removes the value.

```bash
curl "$OPUSDNS_API_BASE/v1/custom-fields/objects" \
  --request POST \
  --header "X-Api-Key: $OPUSDNS_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "objects": ["example.com", "domain_01h45ytscbebyvny4gc8cr8ma2"],
    "add": [{ "key": "cost_centre", "value": "Engineering" }]
  }'
```

Response:

```json
{
  "results": [
    { "object_id": "domain_01j7abc123def456ghi789jkm0", "name": "example.com", "changed": true },
    { "object_id": "domain_01h45ytscbebyvny4gc8cr8ma2", "name": "example.net", "changed": false }
  ],
  "unresolved": []
}
```

Either every domain is changed or none is. A name that matches none of your
domains is listed in `unresolved` instead of failing the request. If you hold
the same name on two registry accounts, send it by ID.

### In batch jobs

Domain create, transfer and update commands of the
[jobs API](/automation/jobs/domain-commands) take the same `custom_fields` as
the single-domain requests. A template's values apply to every instance, and
an instance's value for a field replaces the template's.

Values are checked when you submit the batch. An instance with an invalid
value, or a create or transfer that leaves a required field empty, is
rejected on its own and listed in the batch's errors with its
`instance_index`; the other instances run.

## Read values

Add `include=custom_fields` to
[`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference})
or [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains):

```bash
curl "$OPUSDNS_API_BASE/v1/domains/example.com?include=custom_fields" \
  --header "X-Api-Key: $OPUSDNS_API_KEY"
```

`custom_fields` lists every field that applies to the domain, by priority,
then key, each with the domain's `value`, or `null` when it has none:

```json
{
  "domain_id": "domain_01j7abc123def456ghi789jkm0",
  "name": "example.com",
  "custom_fields": [
    {
      "custom_field_id": "custom_field_01jxe8k5f2e6kbn5w4m3f1q9za",
      "key": "cost_centre",
      "label": "Cost centre",
      "type": "select",
      "config": { "options": ["Marketing", "Engineering", "Sales"], "default": "Marketing" },
      "required": true,
      "visible": true,
      "priority": 10,
      "inherited": false,
      "value": "Engineering"
    }
  ]
}
```

The fields are those of the domain's owner: when you list the domains of a
sub-organization, you see the fields that apply to that sub-organization.

## Filter domains by value

Pass `custom_field=<key>:<text>` to
[`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains):

```bash
curl "$OPUSDNS_API_BASE/v1/domains?custom_field=cost_centre:engineering&include=custom_fields" \
  --header "X-Api-Key: $OPUSDNS_API_KEY"
```

- A `string` or `text` field's value must contain the text; a `select`
  field's value must equal it. `number`, `boolean` and `price` fields cannot
  be filtered on.
- Case, accents and surrounding spaces are ignored, and `%` and `_` are plain
  characters, not wildcards.
- The parameter is split at the first `:`, so the text may contain more.
- Repeat it, up to 5 times, to require every filter to match.

Filtering does not add `custom_fields` to the results; add
`include=custom_fields` for that.

## Reports and history

The domain inventory report has a column for each field, named
`custom_field.<key>`. A price field takes two columns,
`custom_field.<key>.amount` and `custom_field.<key>.currency`. See
[`POST /v1/reports`](/api-reference#tag/report/POST/v1/reports).

Setting and removing values is recorded in the domain's history, with the old
and the new value. See
[`GET /v1/archive/object-logs/{object_id}`](/api-reference#tag/archive/GET/v1/archive/object-logs/{object_id}).

## Related API Reference

- [`GET /v1/custom-fields`](/api-reference#tag/custom-field/GET/v1/custom-fields)
- [`POST /v1/custom-fields`](/api-reference#tag/custom-field/POST/v1/custom-fields)
- [`GET /v1/custom-fields/{custom_field_id}`](/api-reference#tag/custom-field/GET/v1/custom-fields/{custom_field_id})
- [`PATCH /v1/custom-fields/{custom_field_id}`](/api-reference#tag/custom-field/PATCH/v1/custom-fields/{custom_field_id})
- [`DELETE /v1/custom-fields/{custom_field_id}`](/api-reference#tag/custom-field/DELETE/v1/custom-fields/{custom_field_id})
- [`POST /v1/custom-fields/objects`](/api-reference#tag/custom-field/POST/v1/custom-fields/objects)
- [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains)
- [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
