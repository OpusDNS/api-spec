# Custom fields in the dashboard

Custom fields let you store your own business data with each domain, such as a
cost centre, a customer reference, your resale price or a contract term. Your
team can see this data in the dashboard and use it to find the right domains.

This guide shows you how to set up custom fields and manage their values in the
[OpusDNS dashboard](https://app.opusdns.com/). You don't need the API for any of
these steps. If you want your own systems to set the values, see
[Custom fields](/products/custom-fields/overview) for the API guide.

## Before you start

What you can do with custom fields depends on your user role and its
permissions:

| Action | Required permission |
| --- | --- |
| View the custom fields settings | `custom_fields:read` |
| Add, edit and reorder fields | `custom_fields:manage` |
| Change values on many domains at once | `custom_fields:manage` |
| Delete fields | `custom_fields:delete` |
| Change values on a single domain | `domains:manage` |

If you can't see a page or button described in this guide, ask your
organization's administrator to check your permissions. Learn more in
[Roles & permissions](/account/organizations/roles).

## Set up a field

Open **Settings** and choose
[**Custom fields**](https://app.opusdns.com/settings/custom-fields). The page
lists every field that applies to your domains, with its type, its default value
and whether it is required.

![Custom fields settings page with six example fields](/images/custom-fields-list.png)

To add a field:

1. Click **Add custom field**.
2. Enter a **Label**. This is the name your team sees, such as "Cost centre".
3. Check the **Key**. The dashboard suggests one based on the label. The key
   identifies the field in the API and in exports.
4. Choose a **Type**, then fill in the settings for that type.
5. Set a **Default value** if most new domains should start with the same value.
6. Choose whether the field is **Required** and **Visible**.
7. Click **Create**.

<img src="/images/custom-fields-create.png" alt="Add custom field form for a cost centre with three choices" width="500" />

<scalar-callout type="warning">
You can't change the key or the type after you create the field. If your systems use the API, agree on both with your developers first.
</scalar-callout>

### Choose the right type

| Type | Use it for | What you can set |
| --- | --- | --- |
| **Text** | Short values such as a customer reference or an order number | Maximum length |
| **Long text** | Notes and longer descriptions | Maximum length |
| **Number** | Quantities, such as a contract term in months | Minimum and maximum |
| **Yes / No** | Simple facts, such as whether you manage the domain for the customer | Only a default value |
| **Choice** | A fixed list, such as cost centres or departments | The choices and their order |
| **Price** | An amount with its currency, such as your resale price | The allowed currencies |

Every type can also have a default value. If only certain values are valid, use
**Choice** instead of **Text**. Everyone then picks from the same list, which
keeps your filters and reports accurate.

### Required fields

Turn on **Required** if every new domain must have a value when it is registered
or transferred in. If the field has a default value, it is used when no other
value is entered.

Your existing domains are not affected. You can add their values whenever it
suits you, for example by
[updating many domains at once](#change-values-on-many-domains).

<scalar-callout type="warning">
If a required field has no default value, registrations and transfers without a value are refused. This includes requests your systems send through the API, so update your integrations first.
</scalar-callout>

### Visible and hidden fields

Visible fields appear on the domain page, in checkout and as columns in the
domain list. Turn off **Visible** for data that your team doesn't need every
day, such as values that only your systems use.

Hidden fields keep their values, and you can still show them as columns in the
domain list. Required fields always appear on the domain page and in checkout,
even if they are hidden.

### Edit, reorder or delete a field

- **Edit:** Click the pencil icon. You can change everything except the key and
  the type. If you remove a choice, domains that already use it keep it until
  someone selects a new one.
- **Reorder:** Drag the handle at the start of the row. The domain page and
  checkout use the same order.
- **Delete:** Click the trash icon and confirm.

<scalar-callout type="danger">
Deleting a field also deletes its values on every domain, including the domains of your sub-organizations. This can't be undone. If you only want to hide a field and keep its values, turn off <strong>Required</strong> and <strong>Visible</strong> instead.
</scalar-callout>

### Fields shared with sub-organizations

Your fields also apply to the domains of your sub-organizations. In their
dashboard, these fields are marked **Inherited** in the **Source** column.
Sub-organizations can enter values for inherited fields, but only the
organization that created a field can edit or delete it.

To set up fields with the API, see
[Define a field](/products/custom-fields/overview#define-a-field).

## Enter values when you register or transfer domains

In checkout, the **Domain fields** section shows one row for each domain in your
order. Default values are already filled in, and required fields are marked with
an asterisk (*).

![Domain fields section in checkout with three domains](/images/custom-fields-checkout.png)

To use the same value for the whole order, select a field below the table, enter
the value and click **Apply to all domains**. This replaces any values already
entered for that field.

You need to fill in all required fields before you can continue.

To send values with your API orders, see
[When you register or transfer a domain](/products/custom-fields/overview#when-you-register-or-transfer-a-domain).

## Enter values on a domain

Open a domain from the [domain list](https://app.opusdns.com/domains). The
**Domain fields** card on the **Overview** tab shows its current values.

![Domain fields card on the domain overview](/images/custom-fields-domain-overview.png)

To change them, click **Edit**, update the values and click **Save**. To remove a
value, clear the field. Required fields can't be left empty.

<img src="/images/custom-fields-domain-edit.png" alt="Edit domain fields form" width="500" />

Custom field values are never sent to the registry. The domain's **History** tab
records every change with the old and the new value.

To update a domain's values with the API, see
[On an existing domain](/products/custom-fields/overview#on-an-existing-domain).

## Change values on many domains

You can update many domains in one step, for example when a customer changes
contract or when you add a new field and want to fill it in for your existing
domains.

1. Open the [domain list](https://app.opusdns.com/domains) and select the domains
   you want to change. Filter the list first to find them faster.
2. Click **Update Domain Fields** in the bar that appears at the bottom.

   ![Domain list with three domains selected and the action bar](/images/custom-fields-bulk-select.png)

3. Select each field you want to change and enter the new value. Fields you don't
   select stay as they are.
4. Click **Save**.

<img src="/images/custom-fields-bulk-update.png" alt="Update domain fields form with two fields selected" width="500" />

<scalar-callout type="warning">
If you select a field and leave it empty, its value is removed from every selected domain. Required fields can't be left empty.
</scalar-callout>

To make bulk changes with the API, see
[On many domains at once](/products/custom-fields/overview#on-many-domains-at-once).

## Find domains by value

Visible fields appear as columns in the
[domain list](https://app.opusdns.com/domains), so you can compare values across
your domains. To choose which columns to show, click the arrow next to
**Refresh**. You can also turn on columns for hidden fields there.

To find domains with a specific value:

1. Click **More filters** above the list.
2. Under **Domain fields**, select a field.
3. Select a choice, or enter the text you are looking for.

<img src="/images/custom-fields-filter-menu.png" alt="More filters menu with the custom fields under Domain fields" width="500" />

The list now shows only the matching domains. You can combine filters. For
example, filter by cost centre and expiry date to see a department's upcoming
renewals.

![Domain list filtered by the Marketing cost centre](/images/custom-fields-filter.png)

You can filter by **Text**, **Long text** and **Choice** fields. Text filters
find any value that contains the text you enter and ignore upper and lower case.
You can't filter by **Number**, **Yes / No** or **Price** fields, but you can
show them as columns.

To keep a filter you use often above the list, click the pin icon next to its
name in **More filters**.

To filter domains with the API, see
[Filter domains by value](/products/custom-fields/overview#filter-domains-by-value).

## Use the values in reports

The domain inventory report includes your custom fields, so you can share the
data with your finance team or use it for customer billing. To create one, open
**Services**, then [**Reports**](https://app.opusdns.com/services/reports).

To see how the columns are named, see
[Reports and history](/products/custom-fields/overview#reports-and-history).

## Next steps

- [Set and read custom field values with the API](/products/custom-fields/overview)
- [Manage roles and permissions for your team](/account/organizations/roles)
