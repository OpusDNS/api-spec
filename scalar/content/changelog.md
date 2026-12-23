# Changelog

Track notable updates to the OpusDNS API and developer documentation here.

## 2026

### DATE: set when both ways to renew are on in production

- Added **renewing connected domains**. You can now renew a domain at another
  registrar with
  [`POST /v1/domains/{domain_reference}/renew`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/renew).
  OpusDNS renews it at that registrar, or transfers it to OpusDNS if you turn on
  `transfer_on_renewal` for the connected account. See
  [Renew a connected domain](/products/connected-registrars/renew).

### 22 December 2026

- Added the **change of registrant endpoint**.
  [`POST /v1/domains/{domain_reference}/registrant-change`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/registrant-change)
  moves a domain to a new registrant with one request for every TLD, and
  returns a registrant change whose `status` says whether the change is done or
  waits for a confirmation. The policy of each TLD is in
  `contacts.registrant_change_policy` of
  [`GET /v1/tlds/{tld}`](/api-reference#tag/tld/GET/v1/tlds/{tld}). Changes of
  registrant on `.be`, `.lu`, `.lt`, `.no`, `.ro` and `.ee` are made through
  this endpoint only. See [Change the registrant](/products/domains/registrant-change).
- Added **registrant changes for `.pt`**, and for domains that OpusDNS manages
  manually at the registry. The request answers `pending_manual`, and the
  OpusDNS support team carries out the change with the registry. See
  [TLDs changed manually](/products/domains/registrant-change#tlds-changed-manually).
- Added the batch command **`domain_registrant_change_bulk`**, which changes
  the registrant of up to 1000 domains in one batch.
- Added a **cancellation fee for `.lu` registrant changes**. A change that is
  withdrawn, rejected or expires is charged this fee as a separate transaction
  with the `product_type` `cancel_fee`. A completed change does not incur it.
- Changed the **[Transfers](/transfers/overview#steps-per-tld)** pages to be
  listed by TLD. The overview shows the TLDs whose steps differ from a standard
  transfer in one table, and each page is named after its TLDs.

### 21 December 2026

- Changed **the link in the confirmation mail**.
  It now opens the confirmation page directly instead of passing through `GET /v1/contacts/verify`.
  Links in mails sent before keep working until they expire, 15 days after their mail.
- Deprecated **`GET /v1/contacts/verify`**, to be removed with the per-contact verification routes: from sandbox on 5 January 2027 and from production on 12 January 2027.
  It only served the link in the confirmation mail and was never meant for integrations.
  See [Contact verification routes going away](/news/contact-verification-routes).

### 18 December 2026

- Onboarded **[`.web`](/tld-knowledge-base/gtlds/web)** (VeriSign, Inc.).
  Published its TLD Knowledge Base page. The Sunrise phase runs until 11 January
  2027, the limited registration phase from 12 January to 5 April 2027, and
  general availability begins on 6 April 2027.
- Changed **[`.dk`](/tld-knowledge-base/cctlds/dk#transfers) transfers to take
  no contacts**. A registrant is no longer required on
  [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer),
  and a contact supplied in any role is refused with `422`. The domain keeps its
  current holder. Previously, a transfer sent with a registrant was accepted but
  never completed.
- Added a **cancellation fee for `.lu` transfers**. A transfer to OpusDNS that
  is canceled, rejected or expires is charged this fee as a separate
  transaction with the `product_type` `cancel_fee`, and the amount reserved for
  the transfer is released in full. A completed transfer does not incur it. See
  the [`.lu` TLD Knowledge Base](/tld-knowledge-base/cctlds/lu) page.
- Added **`transfer_on_renewal` to connected registrar accounts**. It decides
  whether renewing a domain of the account transfers the domain to OpusDNS. It
  is off by default. Turn it on with
  [`PATCH /v1/connect/registrars/{registrar_credential_id}`](/api-reference#tag/connect/PATCH/v1/connect/registrars/{registrar_credential_id}).

### 16 December 2026

- Changed **the answer when a registrar refuses a change** of a
  [domain at another registrar](/products/domains/external-registrar).
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  now returns the new code `ERROR_DOMAIN_REGISTRAR_UPDATE_REJECTED`. The status
  is `422` when the registrar refuses the request and `409` when the domain's
  current state prevents the change. Nothing was changed in either case. Until
  now, both returned `502 ERROR_DOMAIN_REGISTRAR_UPDATE_FAILED`. That code
  remains for changes that failed.
- Fixed **sending nameservers the domain already has**. The request now returns
  `200` and nothing is sent to the registrar. The order of the nameservers
  doesn't matter.

### 15 December 2026

- Changed the **`202` of
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})**
  for a [domain at another registrar](/products/domains/external-registrar)
  whose registrar finishes the change later. It has no body any more, only a
  `Location` header to follow; today it points at the job following the change,
  [`GET /v1/job/{job_id}`](/api-reference#tag/jobs/GET/v1/job/{job_id}). The
  outcome is still the domain's `MODIFICATION` event, whose `request_id` is
  that job's id. **This is a breaking change** if you read
  `request_id` from the `202` body.
- Removed **`tax_rate` from organizations**. It has never affected billing:
  the tax charged on a transaction is the `tax_rate` of that transaction, which
  [`GET /v1/organizations/{organization_id}/transactions`](/api-reference#tag/organization/GET/v1/organizations/{organization_id}/transactions)
  returns.
  - [`POST /v1/organizations`](/api-reference#tag/organization/POST/v1/organizations),
    [`PATCH /v1/organizations/{organization_id}`](/api-reference#tag/organization/PATCH/v1/organizations/{organization_id})
    and [`POST /v1/auth/signup`](/api-reference#tag/authentication/POST/v1/auth/signup)
    ignore a `tax_rate` sent in the request instead of storing it.
  - Organization responses, such as
    [`GET /v1/organizations/{organization_id}`](/api-reference#tag/organization/GET/v1/organizations/{organization_id}),
    no longer contain `tax_rate`.
- Added **[Connected registrars](/products/connected-registrars/connect)** to
  the guides: how to connect an account at another registrar and follow its
  sync, and how to
  [transfer a connected domain to OpusDNS](/products/connected-registrars/transfer-to-opusdns)
  with [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer)
  without its auth code. [What OpusDNS can do per registrar](/products/connected-registrars/registrars)
  lists what OpusDNS can change on a domain you still hold there.
- Added the **[Transfers](/transfers/overview)** tab: how a transfer to OpusDNS
  works, one page per transfer pattern, and one page per registrar with the
  steps OpusDNS takes for you and the steps you take.
- Added [Retrieve a connected domain](/products/connected-registrars/retrieve)
  and, marked experimental,
  [Renew a connected domain](/products/connected-registrars/renew) to the
  Connected registrars guides.

### 14 December 2026

- Changed **the contact `attributes` on the domain response to show the
  attributes in use**. Each entry of `contacts[]` returned by
  [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference}),
  [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains) and the domain
  create, transfer and update responses now carries the attributes the domain
  uses for that contact in that role: the ones you sent with the contact, else
  the ones from its linked contact attribute set, else the default applied when
  the TLD requires a value and you sent none, such as the `.nl` legal form
  (`SIDN_LEGAL_FORM`: `ANDERS` for a contact with an organization, `PERSOON`
  otherwise). Until now only the attributes you sent inline were reported.
  Sending a value shown there back on
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  changes nothing.
- Changed **nameservers in domain requests** at registries that manage
  nameservers as host objects, such as `.com`, `.net` and `.nl`. A domain
  request now sets glue and creates nameservers only for the domain itself
  and names below it, such as `ns1.example.com` on `example.com`.
  - `ip_addresses` on any other nameserver is refused with `422`, naming the
    nameserver. This holds for
    [`POST /v1/domains`](/api-reference#tag/domain/POST/v1/domains),
    [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer),
    [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
    and the domain jobs. Send that nameserver without `ip_addresses`, and set
    its glue with the [host endpoints](/api-reference#tag/host) instead.
  - A domain request no longer creates a new nameserver under another domain
    held at OpusDNS, including another of your own; it is refused with `422`.
    Create the nameserver with
    [`POST /v1/hosts`](/api-reference#tag/host/POST/v1/hosts) first, then use
    it.
  - Any domain can still use a nameserver that already exists. Registries
    that store glue on each domain, such as `.de`, `.eu` and `.at`, are not
    affected.

  See [Host objects (glue records)](/products/domains/host-objects).

### 10 December 2026

- Added **custom fields**: your own typed data on domains, such as a cost
  centre, an order number or the price you charge your customer.
  - Define fields with
    [`POST /v1/custom-fields`](/api-reference#tag/custom-field/POST/v1/custom-fields)
    and manage them with the other
    [custom field endpoints](/api-reference#tag/custom-field). A field has a
    `key`, a `type` (`string`, `text`, `number`, `boolean`, `select` or
    `price`), a `config` with its limits and default, and can be required.
    Sub-organizations see the fields of the organizations above them,
    read-only.
  - Set values when you register or transfer a domain, with `custom_fields`
    on [`POST /v1/domains`](/api-reference#tag/domain/POST/v1/domains) and
    [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer),
    in batch jobs, or later with `custom_fields` on
    [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference}).
    A request that leaves a required field without a value is refused with
    `422`, naming the missing keys.
  - Set values on up to 250 domains at once with
    [`POST /v1/custom-fields/objects`](/api-reference#tag/custom-field/POST/v1/custom-fields/objects),
    which also works on domains a domain update refuses, such as locked or
    pending ones.
  - Read values with `include=custom_fields` on
    [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference})
    and [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains), and
    filter the list by value with `custom_field=<key>:<term>`. The domain
    inventory report has a column for each field, and value changes appear in
    the domain's history.

### 8 December 2026

- Changed **the renewal answer**. Every renewal now answers with `status`
  (`renewed` | `already_renewed` | `pending`) and `method` (`opusdns` |
  `transfer_in` | `connected_registrar`). `method` tells how the domain is
  renewed and who pays for it. The answer is `200` when the renewal is done
  and `202` while it is pending. A pending answer has no `new_expiry_date`.
  The `202` of a renewal that transfers the domain into OpusDNS now answers
  `status: pending` and `method: transfer_in` instead of
  `status: transfer_pending`.
- Changed **`ALIAS` records**. An `ALIAS` record is now accepted only at the
  zone apex, and only in a zone without DNSSEC. Our nameservers can serve an
  `ALIAS` only there.
  - A request that writes an `ALIAS` below the apex, or into a zone with
    DNSSEC enabled, is refused with `422`. This holds for
    [`POST /v1/dns`](/api-reference#tag/dns/POST/v1/dns),
    [`PUT /v1/dns/{zone_name}/rrsets`](/api-reference#tag/dns/PUT/v1/dns/{zone_name}/rrsets),
    [`PATCH /v1/dns/{zone_name}/rrsets`](/api-reference#tag/dns/PATCH/v1/dns/{zone_name}/rrsets)
    and
    [`PATCH /v1/dns/{zone_name}/records`](/api-reference#tag/dns/PATCH/v1/dns/{zone_name}/records).
  - [`POST /v1/dns/{zone_name}/dnssec/enable`](/api-reference#tag/dns/POST/v1/dns/{zone_name}/dnssec/enable)
    is refused with `422` while the zone holds an `ALIAS` record. Replace it
    with `A` and `AAAA` records first.
  - Below the apex, use a `CNAME` or `A` and `AAAA` records instead. An `MX`
    record must point at a host name that has `A` or `AAAA` records, not at a
    `CNAME`.

  See [Add an ALIAS record at the apex](/products/dns/manage-records#add-an-alias-record-at-the-apex).

### 3 December 2026

- Changed **the answer to a request refused by your IP restrictions**. It is
  still `401`, now with the `code` `ERROR_IP_NOT_ALLOWED` and the `type`
  `ip-not-allowed` in place of `ERROR_INVALID_TOKEN` and
  `invalid-token-authentication`, so it can be told apart from a wrong or
  expired API key or token. `request_ip` still names the refused address.
  This holds for an API key, a token request
  ([`POST /v1/auth/token`](/api-reference#tag/authentication/POST/v1/auth/token))
  and an organization token. A wrong secret, or an expired or inactive key or
  token, keeps its answer. See
  [IP restrictions](/account/organizations/ip-restrictions).

- Added **changes to domains held at another registrar**.
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  on a domain with the `EXTERNAL` status tag sets or removes its transfer lock
  (`clientTransferProhibited` in `status_changes`) or replaces its
  nameservers, one of the two per request, at the registrar that holds it.
  Other fields are refused with `422`
  (`ERROR_DOMAIN_UPDATE_NOT_SUPPORTED_BY_REGISTRAR`). If the registrar
  finishes the change later, the response is `202`, the domain carries the
  `UPDATE_PENDING` status tag, and the outcome is reported as a `MODIFICATION`
  domain event. See
  [Domains at another registrar](/products/domains/external-registrar), which
  lists the changes each registrar supports.

- Changed **[`.it`](/tld-knowledge-base/cctlds/it) contacts**.
  `.it` domains now have a registrant only: `admin`, `tech` and `billing` contacts sent on a create, an update or an inbound transfer are ignored rather than refused, and [`GET /v1/tlds/it`](/api-reference#tag/tld/GET/v1/tlds/{tld}) lists the registrant as the only supported role.
  Domains registered before keep their admin and tech contacts.
  The registrant is registered under a single name, the organization for a legal entity and the full name for a natural person, and without a fax number.

- Added **the registry's verification page to verification cases**. Each
  case now carries `verification_url`, the page where the registrant verifies
  with the registry: in `active_verifications` on domain reads, in
  [`GET /v1/domains/{domain_reference}/verifications`](/api-reference#tag/domain/GET/v1/domains/{domain_reference}/verifications)
  and in
  [`GET /v1/contacts/{contact_id}/verification-cases`](/api-reference#tag/contact/GET/v1/contacts/{contact_id}/verification-cases).
  It is set on [`.be`](/tld-knowledge-base/cctlds/be) cases and is `null` on
  the others. A `.be` case has no claims to attest: it closes once the holder
  verifies on that page, so show the link to the holder. See
  [Registries](/products/contacts/verification-cases#registries).

- Added **the `EURID_COUNTRY_OF_CITIZENSHIP` contact attribute on
  [`.eu`](/tld-knowledge-base/cctlds/eu)**. `.eu` is open to citizens of a
  country of the European Economic Area (EEA) wherever they live, and a natural
  person registrant who lives outside the EEA declares that citizenship with
  this attribute. It is required for such a registrant, optional for a natural
  person who lives in the EEA, and refused for an organization. A registration
  with [`POST /v1/domains`](/api-reference#tag/domain/POST/v1/domains), a
  transfer with
  [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer)
  or a change of registrant with
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  that does not follow these rules is refused with `422`. The registrant's
  `country` remains the country of residence and must be in the EEA unless the
  attribute is sent, which `.eu` now declares as its local presence
  requirement. See
  [Registrant eligibility](/tld-knowledge-base/cctlds/eu#registrant-eligibility)
  on the `.eu` TLD Knowledge Base page.

- Changed **[`.ro`](/tld-knowledge-base/cctlds/ro) domains to keep no auth
  code**. Registrations and transfers no longer store an `auth_code`, so it
  is `null` on the domain, and one supplied on
  [`POST /v1/domains`](/api-reference#tag/domain/POST/v1/domains) is ignored.
  The domain holder requests the transfer key in the registry's domain portal.

- Changed **[`.ro`](/tld-knowledge-base/cctlds/ro) transfers to take no
  contacts**. A registrant is no longer required on
  [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer),
  and a contact supplied in any role is refused with `422`. The domain keeps
  its current holder.

### 23 November 2026

- Removed **the `/v1/domain-forwards/metrics` routes**: `/metrics`,
  `/metrics/time-series`, `/metrics/browser`, `/metrics/platform`,
  `/metrics/user-agent`, `/metrics/referrer`, `/metrics/geo`,
  `/metrics/status-code` and `/metrics/visits-by-key` now answer 404. Use
  [`GET /v1/domain-forwards/statistics`](/api-reference#tag/domain-forward/GET/v1/domain-forwards/statistics):
  `totals` holds the counts of `/metrics`, `buckets` the time series, and
  `breakdown` the top lists. Its `forward` filter takes the place of the
  `hostname` of the metrics routes, and `start_date`/`end_date` the place of
  `time_range`. See
  [Statistics](/products/dns/domain-forwarding/metrics#statistics), which maps
  each removed route to the statistics route.

### 18 November 2026

- Changed **domain lookups to find an internationalized domain name (IDN) in
  either form**.
  [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference})
  and the other `/v1/domains/{domain_reference}/…` endpoints find a domain by
  its Unicode name (`dömäin.example`) or its ASCII form
  (`xn--dmin-moa0i.example`). If a Unicode name is refused with 422 in the
  path, send its ASCII form.
  In [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains), the `name`
  filter matches either form, and `search` matches part of a name in either
  form and ignores accents: `dömä` and `doma` both find `xn--dmin-moa0i.example`.
  `name` in a response can be either form; compare domains by `name_ace`.

### 17 November 2026

- Added **both forms of an internationalized domain name (IDN) to responses**:
  `domain_ace` and `domain_unicode` on each result of
  [`GET /v1/domains/check`](/api-reference#tag/domain/GET/v1/domains/check) and
  [`GET /v1/availability`](/api-reference#tag/availability/GET/v1/availability)
  (and its stream), `name_ace` and `name_unicode` on a domain. A name can be
  sent in Unicode (`dömäin.example`) or in its ASCII form
  (`xn--dmin-moa0i.example`); registration accepts Unicode in Latin script. See
  [Internationalized domain names](/products/domains/register#internationalized-domain-names).

### 16 November 2026

- Added the **`forward` filter** to
  [`GET /v1/domain-forwards/statistics`](/api-reference#tag/domain-forward/GET/v1/domain-forwards/statistics).
  It counts the redirects of a forward, a wildcard forward such as `*.example.com` included, and can be repeated: `forward=example.com&forward=*.example.com` counts a domain and its wildcard together.
  `hostname` counts the redirects requested for one host name, whichever forward served them, so it never matches a wildcard forward.
  When you move from the `/v1/domain-forwards/metrics` routes, use `forward` in place of their `hostname`.
  See [Statistics](/products/dns/domain-forwarding/metrics#statistics).

### 9 November 2026

- Added **domain forward statistics**:
  [`GET /v1/domain-forwards/statistics`](/api-reference#tag/domain-forward/GET/v1/domain-forwards/statistics) returns the redirects your domain forwards served in a window: totals, a time series and an optional top list.
  Choose the window with `start_date` and `end_date`, or, for hourly buckets, with `start` and `end`, such as the last 24 hours.
  Buckets are hours, days, weeks or months.
  Filter by `hostname`, `domain`, `protocol` and `exclude_bots`, and get a top list by browser, platform, country, status code, user agent, referrer, URL, FQDN, domain, forward or rule.
  A top list of URLs needs a `domain` filter and is built from the daily top 5 paths of that domain.
  It replaces the `/v1/domain-forwards/metrics` routes, which stay available for now and will be deprecated.
  See [Statistics](/products/dns/domain-forwarding/metrics#statistics), including how to migrate from the metrics routes.

- Added **domain forward movers**:
  [`GET /v1/domain-forwards/statistics/movers`](/api-reference#tag/domain-forward/GET/v1/domain-forwards/statistics/movers) lists the domains whose redirects dropped or rose most in the last 7 or 30 days that are over, against the same number of days before them.
  See [Movers](/products/dns/domain-forwarding/metrics#movers).

- Onboarded **[`.co.za`](/tld-knowledge-base/cctlds/co.za)**,
  **[`.net.za`](/tld-knowledge-base/cctlds/net.za)**,
  **[`.org.za`](/tld-knowledge-base/cctlds/org.za)** and
  **[`.web.za`](/tld-knowledge-base/cctlds/web.za)**. Published their TLD
  Knowledge Base pages. Every change to these domains is processed
  asynchronously, and a change of registrant takes 5 days.

### 6 November 2026

- Onboarded **[`.gr`](/tld-knowledge-base/cctlds/gr)** (Greece), with `.com.gr`, `.edu.gr`,
  `.net.gr` and `.org.gr`. Published its TLD Knowledge Base page. Registrations run for 2 years and renewals in steps of 2 years, auth
  codes are sent to the registrant by email, and a deleted domain is removed 15
  days after its expiry date.

### 31 October 2026

- Changed **contacts imported from a registry**.
  When a transfer-in, a domain import or the initial sync of a domain imports its contacts, OpusDNS now stores what the registry returned instead of replacing missing or invalid values with OpusDNS placeholder data.
  A value that fails the [`POST /v1/contacts`](/api-reference#tag/contact/POST/v1/contacts) validation is returned as the registry sent it, a value the registry left out is `null`, and the contact has `completeness` `incomplete` with the failing fields in `incomplete_fields`.
  When the registry refuses to show a contact, a contact with every data field `null` takes its role on a transfer-in or domain import, unless you supplied a contact for that role and the registry lets you replace it; the initial sync of a domain on your own accreditation fails instead.
  An incomplete contact stays on its domain and role; replace it with a complete contact through a domain update before using it anywhere else.

### 28 October 2026

- Deprecated **the per-contact verification routes**, to be removed from sandbox on 5 January 2027 and from production on 12 January 2027:
  [`GET`](/api-reference#tag/contact/GET/v1/contacts/{contact_id}/verification), [`POST`](/api-reference#tag/contact/POST/v1/contacts/{contact_id}/verification), [`PUT`](/api-reference#tag/contact/PUT/v1/contacts/{contact_id}/verification) and [`DELETE /v1/contacts/{contact_id}/verification`](/api-reference#tag/contact/DELETE/v1/contacts/{contact_id}/verification), and `GET` and `PUT /v1/contacts/verification`.
  Their replacements:
  - To see what a contact is asked to verify, read [`GET /v1/contacts/{contact_id}/verification-cases`](/api-reference#tag/contact/GET/v1/contacts/{contact_id}/verification-cases); for what is verified, [`GET /v1/contacts/{contact_id}/verifications`](/api-reference#tag/contact/GET/v1/contacts/{contact_id}/verifications).
  - Starting a verification yourself has no replacement: an ICANN case mails the registrant when it opens. To mail again, use [`POST /v1/domains/{domain_reference}/verifications/{verification_id}/resend`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/verifications/{verification_id}/resend).
  - An organization with delegated contact verification confirms an email address by attesting the `EMAIL` claim with `REACHABILITY` and `EMAIL_VER_TRANSACTION_LOG`, instead of `type=api` and the `PUT` with its token.
  - There is nothing to cancel: an ICANN case ends with its domain.
  `GET /v1/contacts/verify`, the link in confirmation mails sent until 21 December 2026, is removed on the same dates.
  See [Contact verification routes going away](/news/contact-verification-routes).

- Changed **the link in the confirmation mail**.
  Each mail now carries its own link, valid for 15 days, and a new mail no longer ends the links of earlier ones.
  Links from mails sent before 28 October work as before, until they expire or a new mail replaces them.

### 27 October 2026

- Added **reminders for ICANN cases**.
  While an ICANN case is `OPEN` or `OVERDUE`, OpusDNS reminds the registrant at the offsets of the TLD's `verification_policies.email_verification.communication.timedelta`, with at most one scheduled reminder per email address in 24 hours.
  The case history counts them, without the first mail, in `reminders_sent` and dates the last one in `last_reminder_sent_on`.
  Organizations that confirm their registrants' emails themselves get a `REMINDER` event instead of each reminder mail; accept the new subtype.
  See [Reminders](/products/contacts/verification-cases#reminders).

- Added **resending the confirmation mail**:
  [`POST /v1/domains/{domain_reference}/verifications/{verification_id}/resend`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/verifications/{verification_id}/resend) mails the registrant of an open ICANN case a new link now.
  It answers `409` with a `reason` when there is nothing to resend, and `429` with `Retry-After` within 15 minutes of the last mail.
  See [Resending the mail](/products/contacts/verification-cases#resending-the-mail).

- Changed **`OVERDUE` on verification cases**.
  An `OPEN` case, of any source, now becomes `OVERDUE` within 15 minutes after its `verification` deadline passes, and logs an `OVERDUE` event.

- Added **the verification cases of a contact**:
  [`GET /v1/contacts/{contact_id}/verification-cases`](/api-reference#tag/contact/GET/v1/contacts/{contact_id}/verification-cases) lists the cases about a contact on your organization's domains, active and closed, with the domain each one is on.
  See [Cases of a contact](/products/contacts/verification-cases#cases-of-a-contact).

### 26 October 2026

- Added **ICANN verification cases**.
  Where a TLD's `verification_policies.email_verification` asks for it, a registration, a completed inbound transfer, or a registrant change to a new email address opens an `ICANN` case on the domain, with the claim `email` and a `verification` deadline from the policy's `suspension_delay`.
  OpusDNS emails the registrant a confirmation link, and the confirmation satisfies every active ICANN case of that email address in your organization.
  A case whose registrant email is already confirmed in your organization opens as `SATISFIED`.
  See [ICANN cases](/products/contacts/verification-cases#icann-cases).

- Changed **attestations of organizations with delegated contact verification**.
  An attested `EMAIL` claim with the method `REACHABILITY` and the proof `EMAIL_VER_TRANSACTION_LOG` satisfies the open ICANN cases of that email address in the organization.
  See [ICANN email confirmation](/products/contacts/attestation-workflow#icann-email-confirmation).

### 23 October 2026

- Added **the names of a zone answered with NXDOMAIN**:
  [`GET /v1/dns/{zone_name}/statistics/nxdomains`](/api-reference#tag/dns/GET/v1/dns/{zone_name}/statistics/nxdomains)
  lists the names queried in your zone that do not exist in it, with the type
  they were queried with, summed over a window of up to 31 days and ordered by
  count. Use it to find what causes the NXDOMAIN answers of
  [`GET /v1/dns/{zone_name}/statistics`](/api-reference#tag/dns/GET/v1/dns/{zone_name}/statistics):
  typos, removed records, or clients probing for names such as `autodiscover`.
  It takes `start_date` and `end_date` like the zone statistics, an optional
  `qtype`, and `page` and `page_size` like
  [`GET /v1/dns/statistics/inactive-zones`](/api-reference#tag/dns/GET/v1/dns/statistics/inactive-zones).
  A name is listed only on days with more than 30 NXDOMAIN answers to it, so
  `totals.listed_nxdomain_count` can be lower than `totals.nxdomain_count`,
  all NXDOMAIN answers of the zone. The names are kept for 30 days plus today
  and are updated hourly; `data_complete_to` is the newest day whose list is
  final, usually yesterday. They are collected from 23 October 2026 on.

- Added **verification cases on domains**.
  When a registry asks to verify a registrant, OpusDNS opens a verification case on each affected domain and tracks it until the registry reports the verification as done.
  Domain reads from [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains) and [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference}) carry the active cases in `active_verifications`, oldest first, and an empty list when none is active.
  [`GET /v1/domains/{domain_reference}/verifications`](/api-reference#tag/domain/GET/v1/domains/{domain_reference}/verifications) lists a domain's cases, active and closed, with how each one ended.
  The status tag `VERIFICATION_REQUIRED` is now set exactly while a domain has an active case.
  See [Verification cases](/products/contacts/verification-cases).

- Deprecated **`verification_required` on domain reads**.
  It merges all active cases into one list of claims and the earliest date per deadline type; read `active_verifications` instead.
  Its `sources` field is removed: each case in `active_verifications` carries its own `source`.

- Added **the `verification` deadline type**.
  It is the date to complete a verification by: present whenever a case has any date, and the earliest of them.
  DENIC cases now list it next to `dedelegation` and `deletion`, usually with the `dedelegation` date.
  It appears in `active_verifications`, the case history and verification events.

- Extended **verification events**.
  `event_data.details` carries the case's `verification_id` and `source`, the subtype `OVERDUE` marks a passed verification deadline, and claims can include `legal_entity`.
  Accept event types, subtypes and detail values your integration does not know yet, rather than generating closed enums from the API spec.
  See [Verification details](/automation/events/event-object#verification-details).

- Changed **DENIC attestations**.
  Attestations with different methods, proofs or references in one request are no longer rejected with `ERROR_DOMAIN_VERIFICATION_INCONSISTENT_METHOD_PROOF`; they are sent to DENIC as separate entries.
  Every attestation DENIC can record needs an `attestation_reference`, otherwise the request is rejected with `400` and `ERROR_DOMAIN_VERIFICATION_MISSING_REFERENCE`.
  OpusDNS sends the attestations once they cover every claim DENIC asks for, then syncs the contact's domains.
  See [Registry-specific constraints](/products/contacts/attestation-workflow#registry-specific-constraints).

- Added **nic.at domain holder verification**.
  A nic.at verification request opens a case that asks for name, address and email, with nic.at's date as its `verification` deadline.
  Once the registrant's name (or legal entity), address and email are attested, OpusDNS sends nic.at a verification report for each nic.at handle of the contact.
  See [`.at` operations](/products/tld-operations/at#domain-holder-verification).

- Changed **registrant changes during a verification**.
  A registrant change moves the domain's active registry case to the new registrant, with the same claims and deadlines.

### 21 October 2026

- Documented **the change of registrant on [`.it`](/tld-knowledge-base/cctlds/it)
  as a regular domain update**. The registry applies a new registrant sent with
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  immediately, together with a new auth code. The
  [`.it` TLD Knowledge Base](/tld-knowledge-base/cctlds/it) page stated that the
  registrant could not be replaced with a domain update; it now describes how to
  change the holder.

- Changed **`N.A.` as the `NIC_IT_REG_CODE` of a `non_profit` registrant on
  [`.it`](/tld-knowledge-base/cctlds/it) to be refused** with `422` and
  `ERROR_POLICY_VALIDATION`, since NIC.IT no longer accepts it. Such a request
  used to fail with a registry error. A `non_profit` registrant carries its
  11-digit Partita IVA or numeric Codice Fiscale instead.

- Corrected **the auth code length on [`.it`](/tld-knowledge-base/cctlds/it)**.
  The registry accepts auth codes of 8 to 32 characters, so
  [`POST /v1/domains`](/api-reference#tag/domain/POST/v1/domains) and
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  now refuse a shorter `auth_code` with `422`. Until now it was sent to the
  registry, which rejected it. The TLD Knowledge Base page listed 6 to 32
  characters.

- Added **DNS statistics for your whole organization**:
  [`GET /v1/dns/statistics`](/api-reference#tag/dns/GET/v1/dns/statistics)
  counts the DNS queries answered for all zones of your organization, how many
  of them were answered with NXDOMAIN, and how many zones had queries, per day,
  week or month. It takes the parameters of
  [`GET /v1/dns/{zone_name}/statistics`](/api-reference#tag/dns/GET/v1/dns/{zone_name}/statistics),
  and with `include_sub_organizations=true` it counts the zones of your
  sub-organizations too. A zone counts for its current owner with its whole
  history: a zone moved to your organization brings its earlier queries along,
  and a deleted zone no longer counts. Three lists cover a fixed period of 7,
  30 or 90 days that ends on the newest day with data:
  - [`GET /v1/dns/statistics/top-zones`](/api-reference#tag/dns/GET/v1/dns/statistics/top-zones)
    ranks your zones by queries, NXDOMAIN answers or NXDOMAIN share.
  - [`GET /v1/dns/statistics/inactive-zones`](/api-reference#tag/dns/GET/v1/dns/statistics/inactive-zones)
    lists the zones that answered no query. Such a zone is most likely not
    delegated to the OpusDNS nameservers.
  - [`GET /v1/dns/statistics/movers`](/api-reference#tag/dns/GET/v1/dns/statistics/movers)
    lists the zones whose queries dropped or rose most against the 7 or 30 days
    before.

  The numbers are recomputed after each new day of data and after zones change
  owner or are deleted; `statistics_updated_at` tells when. You need permission
  to view your organization's DNS zones.

### 20 October 2026

- Added **zone statistics**:
  [`GET /v1/dns/{zone_name}/statistics`](/api-reference#tag/dns/GET/v1/dns/{zone_name}/statistics)
  returns how many DNS queries the zone answered, and how many of them were
  answered with NXDOMAIN, per day, week or month (`granularity`) between
  `start_date` and `end_date` (inclusive, UTC). It takes the same parameters as
  [`GET /v1/domains/statistics`](/api-reference#tag/domain/GET/v1/domains/statistics).
  A window may span up to 366 days per day or week and up to 120 months per
  month. You need permission to view the zone.

  Every bucket the window touches is present, so the series can be charted as
  is; a bucket marked `partial` covers only part of its span: it reaches
  outside the window, part of it lies outside the collected data, or the zone
  was created during it. Statistics are collected once a day, so the newest day
  with data is usually yesterday. `data_available_from` and `data_available_to`
  give the days the statistics cover for the zone; they never start before the
  zone was created, so a zone that existed before under another owner does not
  show that owner's queries.
- Changed **a change of registrant through
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  on [`.lu`](/tld-knowledge-base/cctlds/lu), [`.ro`](/tld-knowledge-base/cctlds/ro),
  [`.be`](/tld-knowledge-base/cctlds/be), [`.lt`](/tld-knowledge-base/cctlds/lt),
  [`.pt`](/tld-knowledge-base/cctlds/pt), `.ee` and
  [`.no`](/tld-knowledge-base/cctlds/no) to be refused** with a `422` problem
  whose `code` is `ERROR_DOMAIN_REGISTRANT_CHANGE_NOT_SUPPORTED`. These
  registries change the registrant only through their own process, which the
  API does not support yet. On `.ro`, such a request used to return `200`
  while the registrant stayed the same. On `.be` and `.ee`, it was sent to the
  registry as a regular domain update. On `.lu`, `.pt`, `.lt` and `.no`, it
  was already refused, with the `code` `ERROR_POLICY_VALIDATION` on `.lu` and
  `ERROR_REGISTRY_POLICY` on the others. A request that repeats the current
  registrant behaves as before. On `.lu`, a domain update cannot include the
  registrant at all, so `contacts` must leave it out.

### 19 October 2026

- Onboarded **[`.one`](/tld-knowledge-base/gtlds/one)** (One.com A/S), served
  over the GoDaddy registry backend. Published its TLD Knowledge Base page. It
  locks a domain for 60 days after a registration or a transfer.

### 16 October 2026

- Documented **the change of registrant on [`.eu`](/tld-knowledge-base/cctlds/eu)
  and [`.lv`](/tld-knowledge-base/cctlds/lv) as a regular domain update**. Both
  registries apply a new registrant sent with
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  immediately, without a pending state, so `contacts.registrant_change` in
  [`GET /v1/tlds/{tld}`](/api-reference#tag/tld/GET/v1/tlds/{tld}) now returns
  `update` instead of `trade` for both TLDs. The
  [`.lv` TLD Knowledge Base](/tld-knowledge-base/cctlds/lv) page stated that the
  registrant could not be changed with a domain update; it now describes how to
  change the holder.

### 15 October 2026

- Added **`changes` to object logs** on
  [`GET /v1/archive/object-logs`](/api-reference#tag/archive/GET/v1/archive/object-logs)
  and
  [`GET /v1/archive/object-logs/{object_id}`](/api-reference#tag/archive/GET/v1/archive/object-logs/{object_id}).
  `details` holds the whole object after the action, so telling what an action
  changed used to mean comparing two logs, and the previous one is often not
  on the same page. Each log now lists the fields that differ from the
  object's previous log in the same organization, as
  `[{field, old_value, new_value}]`. `field` is a dot path such as
  `contacts.registrant`. Arrays are compared regardless of order and reported
  whole, `updated_on` is not compared, and sensitive values such as
  `auth_code` read `***REDACTED***`. An empty list means nothing changed.
  `null` means there was nothing to compare with: the object's first log in
  the organization, or a log written before this release.

- Added **contacts to the object logs**. Creating, updating and deleting a
  contact now writes a log with `object_type` `ContactEventResponse`.

- Fixed **`created_on` of object logs** to be the time of the action. It was
  the time the log was stored, up to 30 seconds later and the same for logs
  stored together, which could list two actions on one object in the wrong
  order.

### 14 October 2026

- Changed **the archive endpoints to require `audit_logs:read`** instead of
  `organization:read`:
  [`GET /v1/archive/object-logs`](/api-reference#tag/archive/GET/v1/archive/object-logs),
  [`GET /v1/archive/object-logs/{object_id}`](/api-reference#tag/archive/GET/v1/archive/object-logs/{object_id})
  and
  [`GET /v1/archive/request-history`](/api-reference#tag/archive/GET/v1/archive/request-history).
  Object logs hold snapshots of every record type and request history holds
  request and response bodies, so these endpoints now need the permission meant
  for them rather than the one for viewing the organization. The built-in
  `owner`, `admin` and `viewer` roles already have `audit_logs:read`. A custom
  role or API key that reads these endpoints without it now gets `403`; add
  `audit_logs:read` to it. See
  [Roles & permissions](/account/organizations/roles).

### 13 October 2026

- Deprecated **the `X-Datetime-Format` request header**. It has had no effect
  since the RFC 3339 cutover and will be removed from the OpenAPI specification
  and the generated clients on 12 November 2026. The API keeps ignoring the
  header if you send it, but you can stop sending it now. See
  [Timezone-aware datetimes (RFC 3339)](/introduction/datetimes).

### 12 October 2026

- Onboarded **[`.koeln`](/tld-knowledge-base/gtlds/koeln)** and
  **[`.cologne`](/tld-knowledge-base/gtlds/cologne)** (dotKoeln GmbH), both
  served over the RyCE registry backend. Published their TLD Knowledge Base
  pages. Both lock a domain for 60 days after a registration or a transfer.

### 9 October 2026

- Added **[`POST /v1/domains/{domain_reference}/auth-code`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/auth-code)**,
  one endpoint that gets an auth code for a domain on every TLD. `delivery`
  says where the code ends up: `response` returns it in `auth_code`, with
  `auth_code_expires_on` when the registry limits its validity, and
  `registrant_email` means the registry emails it to the registrant (`.be`,
  `.cz`), listing `recipients` when the registry reports them. On `.nl` the
  registry generates the token, so the endpoint returns the current one, and
  on `.eu` and `.lt` a request while a code is still valid returns that code.
  `.lu`, `.uk` and `.ro` have no auth code that can be issued this way and
  answer `422` with `ERROR_DOMAIN_AUTH_CODE_NOT_SUPPORTED`.

- Deprecated **the TLD-specific auth code routes** in favor of the new
  endpoint. `POST /v1/domains/tld-specific/<tld>/{domain_reference}/auth_code/request`
  for `.be`, `.cymru`, `.cz`, `.dk`, `.eu`, `.lt`, `.nu`, `.se` and `.wales`
  keeps working until it is removed.

- Changed **`auth_code` on
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  to be refused on `.nl`, `.eu` and `.ro`** with `422` and
  `ERROR_REGISTRY_POLICY`, since none of these registries accepts a code set
  by the registrar. `.nl` and `.eu` used to fail with a registry error, and
  `.ro` accepted the request without changing anything. Use the new endpoint
  instead.

### 8 October 2026

- Stopped **issuing auth codes on [`.lu`](/tld-knowledge-base/cctlds/lu) and
  [`.uk`](/tld-knowledge-base/cctlds/uk)**. Neither registry uses an auth code
  for transfers, so new domains are stored without `auth_code`, and setting
  one with
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  is refused with `422`.

- Made the **auth code required on [`.wales`](/tld-knowledge-base/gtlds/wales)
  and [`.cymru`](/tld-knowledge-base/gtlds/cymru) transfers**. Both registries
  transfer a domain against its auth code, so an inbound transfer on
  [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer)
  now needs `auth_code`. The TLD Knowledge Base pages listed it as not
  required.

### 7 October 2026

- Made the **`contacts` section optional on [`.io`](/tld-knowledge-base/cctlds/io)
  transfers**. Every contact role on an inbound `.io` transfer now has a minimum
  of `0`, so you can omit `contacts` entirely on
  [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer)
  and on the `domain_transfer` and `domain_transfer_bulk` job commands.

### 28 September 2026

- Onboarded **[`.wien`](/tld-knowledge-base/gtlds/wien)** (punkt.wien GmbH) and
  **[`.tirol`](/tld-knowledge-base/gtlds/tirol)** (punkt Tirol GmbH), both served
  over the RyCE registry backend. Published their TLD Knowledge Base pages. Both
  lock a domain for 60 days after a registration or a transfer.

### 25 September 2026

- Changed **the domain summary to count only your own organization's
  domains**.
  [`GET /v1/domains/summary`](/api-reference#tag/domain/GET/v1/domains/summary)
  counted your organization and all of its sub-organizations in every field.
  `total_count`, `by_status`, `by_status_tag`, `by_tld` and `expiring_soon`
  now cover your own organization's domains alone. `by_organization` still
  lists your organization and each of its sub-organizations with their counts,
  so the whole tree stays visible there, and a sub-organization that shares
  your organization's name no longer takes the bare name as its key. The
  response shape is unchanged; if you have sub-organizations, the numbers are
  lower.

- Changed **domain statistics to count only your own organization's domains by
  default**, the same scope as the domain summary.
  [`GET /v1/domains/statistics`](/api-reference#tag/domain/GET/v1/domains/statistics)
  counted your organization and all of its sub-organizations, with no way to
  ask for your organization alone, so a parent organization's activity figures
  disagreed with its summary. The totals, `buckets` and `breakdown=tld` now
  cover your own organization's domains. Pass `include_sub_organizations=true`
  to count your sub-organizations too, as before.

  **This is a breaking change** if you have sub-organizations: without the new
  parameter your counts are lower than they were. `breakdown=organization`
  ranks your organization against its sub-organizations, so it now needs
  `include_sub_organizations=true` and is refused with `422` without it.

### 23 September 2026

- Added **the product waitlist**. Some products are not generally available yet,
  and reach their first customers through a waitlist rather than a switch you
  can flip yourself.
  [`GET /v1/organizations/product-waitlist`](/api-reference#tag/product-waitlist/GET/v1/organizations/product-waitlist)
  lists the waitlisted products your organization can see and where you stand
  on each: `can_apply` when you may apply, then `pending` once you have,
  `granted` once OpusDNS has switched the product on for you, or `rejected`.
  [`POST /v1/organizations/product-waitlist/{product}/apply`](/api-reference#tag/product-waitlist/POST/v1/organizations/product-waitlist/{product}/apply)
  applies, optionally with a `note` of up to 1000 characters saying what you
  would use the product for - the one thing that helps most when we work through
  the queue.

  Applications are per person: anyone in an invited organization can apply, and
  each of them once per product. A second apply from the same person is refused
  with `409 ERROR_WAITLIST_ALREADY_APPLIED` rather than returning the
  application you already have, so read the list for your current state instead
  of re-applying to check it. A rejected application is reconsidered by OpusDNS,
  never by applying again, and it does not stop your colleagues from applying.
  Applying needs a signed-in user; an API key sees the list with `can_apply`
  always `false`.

  The first product on the waitlist is the **AI Concierge**. A granted
  application enables it for the person who applied - there is nothing further
  to accept, and it appears the next time they load the dashboard. Colleagues
  who also want it apply themselves, or ask us to add them.

  One thing to expect: the set you see is the set you can apply for. A product
  your organization has not been invited to is left out of the list entirely,
  and its apply route answers `404`, so neither response tells you whether such
  a product exists.

### 22 September 2026

- Added the **[OpusDNS PHP client](https://github.com/OpusDNS/opusdns-php-client)**,
  the official PHP library for the API, alongside the
  [Go client](https://github.com/OpusDNS/opusdns-go-client). It installs with
  `composer require opusdns/php-client guzzlehttp/guzzle`. The client is generated
  from the OpenAPI specification published here, so every operation, model and
  enumeration is typed: one service per tag (`$client->domain()`,
  `$client->dns()`), `final readonly class` models with `\DateTimeImmutable`
  timestamps, backed enums, `Paginator` to walk a listing, and a typed exception
  per error status. See the
  [README](https://github.com/OpusDNS/opusdns-php-client) for the full tour.

  - **PHP 8.3 or newer** is required.

- Onboarded **`.com.pt`**, the Portuguese second-level extension. See the
  [`.pt` TLD Knowledge Base](/tld-knowledge-base/cctlds/pt) page.

### 18 September 2026

- Fixed **cancelling an inbound `.uk` transfer**.
  [`DELETE /v1/domains/{domain_reference}/transfer`](/api-reference#tag/domain/DELETE/v1/domains/{domain_reference}/transfer)
  answered `400 ERROR_REGISTRY_REQUEST` for every `.uk` domain, leaving the
  domain in `pendingTransfer` with the transfer's billing reservation held and
  no way out through the API. A `.uk` transfer-in sends no EPP transfer command
  in the first place - completion comes from the losing registrar releasing the
  IPS tag - so there was no registry-side transfer to cancel, and the registry
  refused the attempt before any of the local cleanup ran. The cancel now skips
  that registry call for `.uk` and does what it always meant to: release the
  pending transfer transaction, drop the inbound transfer tag, and remove the
  domain. Every other registry is unchanged. See
  [.uk operations](/products/tld-operations/uk).

- Fixed **the signup rejection when a VAT ID fails its qualified check**. A VAT
  ID that is valid in itself but whose registered company name or city does not
  match the organization you submitted was answered with no `errors` array and a
  message stating the VAT ID was valid - nothing a client could attach to a
  field, and nothing that explained the rejection.
  [`POST /v1/auth/signup`](/api-reference#tag/authentication/POST/v1/auth/signup)
  and
  [`POST /v1/organizations`](/api-reference#tag/organization/POST/v1/organizations)
  now answer with an entry whose `loc` is `["body", "organization", "tax_id"]`,
  typed `vat-company-details-mismatch`, whose `msg` names the detail that
  failed, for example "VAT ID is valid, but its registered company name did not
  match the submitted organization details." Where the member state confirmed
  neither
  field, the message says the details could not be confirmed rather than naming
  one. The VAT ID itself being invalid, unassigned or malformed is unchanged.

### 17 September 2026

- Fixed **DNSSEC key material longer than 255 characters**. A `KEY_DATA` record
  submitted to
  [`PUT /v1/domains/{domain_reference}/dnssec`](/api-reference#tag/domain/PUT/v1/domains/{domain_reference}/dnssec)
  failed with a `500` whenever its `public_key` ran past 255 characters - which
  is every RSA key of 2048 bits or more, at 348 characters for RSA-2048, 520 for
  RSA-3072 and 688 for RSA-4096. Only ECDSA and Ed25519 keys, at 44 to 128
  characters, were short enough to be stored. `public_key` now has no length
  limit, so a key of any algorithm and size is accepted. `DS_DATA` records were
  never affected. See [DNSSEC](/products/domains/dnssec).

### 15 September 2026

- Added a **nameserver filter to the domain list**:
  [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains) now takes
  `nameserver`, and returns the domains with a nameserver whose hostname
  contains that text. `nameserver=ns1.example.com` finds the domains delegating
  to that one host; `nameserver=cloudflare` finds every domain on that provider,
  which is the quickest way to see what a nameserver migration has left to move.

  Only the nameservers a domain currently delegates to are matched - the ones
  reported in its `nameservers` field - so a host it used to point at does not
  bring it back. Matching ignores case, and the text is taken literally, so `%`
  and `_` are not wildcards. A rooted hostname such as `ns1.example.com.` loses
  its trailing dot, but a trailing dot after a single label anchors at a label
  boundary: `ns1.` matches `ns1.example.com` and not `ns10.example.com`. The
  filter combines with the others as usual, for example
  `?nameserver=cloudflare&tld=com`.

  One thing to expect: unlike the other filters, this one reads the nameservers
  of every domain in scope rather than a field on the domain itself, so the
  response is slower - the more so the larger your portfolio.

### 14 September 2026

- Added **domain statistics**:
  [`GET /v1/domains/statistics`](/api-reference#tag/domain/GET/v1/domains/statistics)
  returns how the portfolio of your organization and its sub-organizations
  moved per day, week or month (`granularity`) between `start_date` and
  `end_date` (inclusive, up to 400 days): domains `create`d and `transfer`red
  to OpusDNS, `delete`d and `transfer_out`, plus `renew`als and `restore`s,
  and `net` (created and transferred in, minus deleted and transferred out).
  Optionally restricted to one TLD (`tld=com`) or broken down by
  sub-organization or TLD (`breakdown=organization|tld`).

  Every bucket the window touches is present, so the series can be charted as
  is; a bucket marked `partial` reaches outside the window. Renewals and
  restores are counted once per day a domain was renewed or restored, so a
  domain renewed in two different months counts in both. Domains held at a
  connected external registrar are not counted yet.

  These counts are read from the domain event log, which begins later than the
  domains themselves. `data_available_from` reports the oldest event it holds:
  a window reaching further back is empty before that instant rather than
  genuinely zero. Complements
  [`GET /v1/domains/summary`](/api-reference#tag/domain/GET/v1/domains/summary),
  which reports the current portfolio.

- Launched **whitelabel branding**! Serve the OpusDNS dashboard and its
  transactional emails under your own brand - name, logo, colors, fonts, and
  support links - on a hostname you choose, so your customers never see OpusDNS.
  Manage it end to end from `/v1/whitelabel-branding`. See
  [Whitelabel branding](/account/whitelabel).

  - **Two tiers.** The **base** tier serves you on a subdomain of an
    OpusDNS-owned zone - nothing needed but a name. The **plus** tier serves you
    on your own domain for a fully unbranded experience, verified and provisioned
    for you (with `create_zone` to stand the DNS zone up if needed).

  - **A branding document** (`/v1/whitelabel-branding/document`) drives the look
    and content: your `brand` name and logos, a `theme` with light/dark color
    palettes, radius, and fonts, and `content` for support and legal links,
    footer, email signature, and per-template email copy. Every field is
    optional and falls back to the OpusDNS defaults. The palette covers brand,
    surface, sidebar, table, status, and chart colors - including
    `sidebar_accent`, `sidebar_border`, `table_header`, `table_row`, `body`, and
    `link`. See [Palette colors](/account/whitelabel#palette-colors).

  - **Assets and email previews.** Upload your logos and fonts
    (`/v1/whitelabel-branding/assets`) and preview any transactional email
    against a draft document before you save
    (`/v1/whitelabel-branding/email/preview`).

- Added **eIDAS-based attestation of a contact verification**: an entry sent to
  [`POST /v1/contacts/{contact_id}/verifications/attest`](/api-reference#tag/contact/POST/v1/contacts/{contact_id}/verifications/attest)
  with `"method": "AUTH"` now carries an `eid` object naming the scheme the
  claim was verified under - `eid_scheme` plus a `level_of_assurance` of `LOW`,
  `SUBSTANTIAL` or `HIGH`, which has to be a level that scheme is notified for.
  An `AUTH` attestation without it is rejected, and the stored verification
  reports the eID details back. eIDAS schemes have no official machine-readable
  identifiers, so the ones to use are listed per country, with the levels each
  scheme is notified for. `PHONE_VER_TRANSACTION_LOG` was added to the proofs at
  the same time. See
  [Attesting an eIDAS-based verification](/products/contacts/attestation-workflow#attesting-an-eidas-based-verification).

- Added **verification policies to the TLD specification**:
  [`GET /v1/tlds/{tld}`](/api-reference#tag/tld/GET/v1/tlds/{tld}) now returns
  `verification_policies`, keyed by `identity_verification` and
  `email_verification`, so the verification a registry imposes can be read
  before you send anything rather than discovered from a rejection. Each policy
  states whether it is `enabled`, the `contact_roles` it covers, the `trigger`
  operations that set it off (`domain_registration`, `domain_inbound_transfer`,
  `domain_modification`), its `validity_period`, whether the domain is suspended
  on failure and after what `suspension_delay`, and its `required_claims` - each
  a claim such as `EMAIL`, `PHONE`, `NAME` or `LEGAL_ENTITY`, with the
  `accepted_proofs` the registry takes for it where it restricts them - `.pt`,
  onboarded the same week, is the first TLD to carry one. See
  [TLD specifications](/products/tlds/specifications).

- Onboarded **[`.pt`](/tld-knowledge-base/cctlds/pt)** (Portugal, operated by
  Associação DNS.PT). Published its TLD Knowledge Base page. Portuguese law
  requires the registrant's email address and phone number to be verified before
  the contact can be used, and that verification is valid for three years;
  registrations, inbound transfers and contact changes are refused until it is in
  place, while renewals are exempt. A `.pt` domain carries a domain owner only:
  the administrative and technical roles belong to the registrar and are neither
  accepted on a request nor reported back. Every contact also carries a fiscal
  number, which the registry treats as the contact's unique key.

### 11 September 2026

- Added **domain `attributes` to the bulk update command**: the
  `domain_update_bulk` command submitted to
  [`POST /v1/jobs`](/api-reference#tag/jobs/POST/v1/jobs) takes `attributes` on
  its template and on each instance, validated exactly as
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  validates them, and merged the way the command's other fields are. Until now
  the key was discarded on the way in, so a batch that set one reported success
  having written nothing. The single `domain_update` command takes it too.

  A system-owned or registration-time key, or an empty value clearing a
  protected one, on the template or on any instance rejects the whole batch at
  submit with a `422`, as it already did for bulk create and transfer. Checks
  that depend on the TLD - `monthly` where the registry sells no one-month
  renewal - can only run once the instance resolves to a domain, so they fail
  that instance's job, without a retry, and leave the rest of the batch running.
  See [Domain commands](/automation/jobs/domain-commands).

### 9 September 2026

- Changed **`auto_renew_period` to be the authoritative renewal cadence on every
  write path**. `period` is the term you are buying now; `auto_renew_period` is
  the cadence of the next renewal. They are separate facts, but three paths
  conflated them: a create recorded no cadence at all unless you sent one, the
  `.de` create derived one from `period.unit` and overwrote the value you sent,
  and a transfer-in preferred `period` over the attribute - so a monthly cadence
  asked for on a two-year transfer was silently stored as yearly.

  One rule now applies to every create and transfer-in, `.no` and the retried
  ones included: a cadence you supply wins; otherwise a one-month term derives
  `monthly`, a year-unit or absent term derives `yearly`, and a longer
  month-unit term derives nothing. A cadence already stored is never
  overwritten. An explicit `monthly` on a TLD whose registry sells no one-month
  renewal is refused with a `422` on create and transfer-in, matching the update
  path. Such a request used to answer `201`/`200` and store `yearly`.

### 8 September 2026

- Changed **DNS zone-validation failures to answer `422` with an array of
  errors**. [`POST /v1/dns`](/api-reference#tag/dns/POST/v1/dns),
  [`PATCH /v1/dns/{zone_name}/records`](/api-reference#tag/dns/PATCH/v1/dns/{zone_name}/records)
  and the two rrset routes answered `400`, with `errors` as a dict keyed by
  check name and then by rrset name - a shape that was never documented and that
  no client parsed, so a rejected write surfaced as a generic failure with the
  reason nowhere useful.

  These now answer `422` with `errors` as an array of entries shaped exactly
  like the request-validation errors the API already raises by itself: a `loc`
  anchoring the offending element, such as `["body", "rrsets", 0]`, an `msg`
  spelling the rule out, a `type` naming it (`cname_conflict`), and an `input`
  echoing what you sent. The `type` `dns-zone-validation`, the `code`
  `ERROR_ZONE_VALIDATION_FAILED` and `zone_name` keep the values they had, so
  one parser now covers both kinds of `422` a DNS write can return. Both
  variants are documented side by side on the routes that raise them.

- Fixed **domain `attributes` being dropped on update for every registry but
  DENIC**.
  [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference})
  accepted an `attributes` body for any TLD, but only the `.de` path stored it:
  a PATCH setting `auto_renew_period` on a `.com` answered `200`, wrote nothing
  and logged nothing, and the next renewal kept the old cadence. Every registry
  now stores what you send.

  Two rules come with it. `monthly` is refused where the TLD has no month-unit
  renewal period, so a stored cadence is always one the renewal can honour. And
  records the platform writes at registration - the attestation keys and the
  derived `.no` applicant values - are not writable on update, nor can a
  protected attribute be cleared by sending an empty value.

### 7 September 2026

- Added **inline contact attributes to the domain response**: each entry of
  `contacts[]` returned by
  [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference}),
  [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains) and the domain
  create, transfer and update responses can now carry an `attributes` map
  holding the registry-specific attributes you supplied inline on that contact
  for that role, for example `{"contact_id": "contact_01…", "contact_type":
  "tech", "attributes": {"AFNIC_CONTACT_TYPE": "PM"}}`. The key is omitted for
  contacts submitted without inline attributes, so existing responses are
  unchanged, and attributes applied from a linked contact attribute set are not
  reported.

### 2 September 2026

- Changed **independent billing for suborganizations to require approval**:
  `billing_mode: "independent"` on
  [`POST /v1/organizations`](/api-reference#tag/organization/POST/v1/organizations)
  is now accepted only for top-level organizations that have been enabled for
  the feature. Other requests are rejected with `422
  ERROR_INDEPENDENT_BILLING_NOT_APPROVED`; consolidated billing and existing
  independent suborganizations are unaffected. Contact
  [support@opusdns.com](mailto:support@opusdns.com) for more information about
  this feature. See [Billing modes](/account/organizations/manage#billing-modes).

- Changed **the production environment to serve timezone-aware (RFC 3339)
  datetimes by default**, completing the staged cutover: every datetime in a
  public `/v1` response now carries a trailing `Z`. The `X-Datetime-Format:
  rfc3339` header remains accepted and is now a no-op. See
  [Timezone-aware datetimes (RFC 3339)](/introduction/datetimes).

- Added **the registrar credential to domains held at a connected registrar**:
  request `include=registrar_credential` on
  [`GET /v1/domains`](/api-reference#tag/domain/GET/v1/domains) or
  [`GET /v1/domains/{domain_reference}`](/api-reference#tag/domain/GET/v1/domains/{domain_reference})
  and each domain synced from a connected registrar carries a
  `registrar_credential` object with its `registrar_credential_id`, `name` and
  `registrar`; natively registered domains return `null`. The domain list also
  gained two repeatable filters, `registrar_credential_id` and `registrar`, so
  you can list the domains behind one credential or one registrar. Values
  within a parameter are OR-ed and the two parameters are AND-ed, as with `tld`
  and `tag_ids`.

- Changed **domain `attributes` values to be validated**: `auto_renew_period`
  accepts only `monthly` or `yearly`, and any other value is rejected with a
  `422` naming the accepted values, on domain create, transfer-in and update and
  at bulk job submission. Keys the platform writes itself
  (`verification_required`, `nor_id_declaration`, `nor_id_declaration_token`,
  `punktum_dk_tracking_no`) are now rejected if supplied, as the promotion keys
  already were. The `attributes` field in the API Reference now lists every
  key with its accepted values, the TLDs it applies to and whether it is read
  from the request or written by the platform. Changing `auto_renew_period`
  takes effect at the next renewal; the current expiry date does not move.

### 1 September 2026

- Onboarded **[`.bayern`](/tld-knowledge-base/gtlds/bayern)** (Bayern Connect
  GmbH) and **[`.nrw`](/tld-knowledge-base/gtlds/nrw)** (Minds + Machines GmbH),
  both served over the Tango registry backend. Published their TLD Knowledge Base
  pages. Both lock a domain for 60 days after a registration or a transfer.
  `.nrw` additionally requires the domain owner to hold a physical address in
  Germany.

- Onboarded **[`.berlin`](/tld-knowledge-base/gtlds/berlin)** and
  **[`.hamburg`](/tld-knowledge-base/gtlds/hamburg)** (both operated by TLD-BOX
  Registrydienstleistungen GmbH). Published their TLD Knowledge Base pages. Both
  require a domain owner, administrative and technical contact, each carrying a
  physical address, and both lock a domain for 60 days after a registration or a
  transfer.

- Onboarded **[`.dk`](/tld-knowledge-base/cctlds/dk)** (Denmark, operated by
  Punktum dk). Published its TLD Knowledge Base page. A `.dk` registration is an
  application rather than an allocation: the registry queues it, and the domain is
  activated only once the registrant's data and ID control has completed. That
  control is run by Punktum dk, using MitID for registrants residing in Denmark
  and a risk assessment for everyone else.

### 28 August 2026

- Onboarded **[`.mx`](/tld-knowledge-base/cctlds/mx)** (Mexico, operated by
  Registry .MX) together with its second-level extensions `.com.mx` and
  `.org.mx`. Published its TLD Knowledge Base page.

### 27 August 2026

- Added **an `in_use` filter to the contact list**: `GET /v1/contacts?in_use=true`
  returns only contacts attached to at least one domain, and `in_use=false` only
  contacts attached to none. A contact counts as in use through any role -
  registrant, admin, tech, or billing. Omitting the parameter keeps the
  unfiltered listing. See
  [`GET /v1/contacts`](/api-reference#tag/contact/GET/v1/contacts).

### 25 August 2026

- Onboarded **[`.se`](/tld-knowledge-base/cctlds/se)** (Sweden) and
  **[`.nu`](/tld-knowledge-base/cctlds/nu)** (Niue), both operated by
  Internetstiftelsen (The Swedish Internet Foundation). Published their TLD
  Knowledge Base pages. For both TLDs the registry owns the auth code — request a
  fresh one with
  [`POST /v1/domains/tld-specific/se/{domain_reference}/auth_code/request`](/api-reference#tag/domain-tld-specific/POST/v1/domains/tld-specific/se/{domain_reference}/auth_code/request)
  (or the `.nu` equivalent), which invalidates the previous code — and transfers
  complete immediately, with no pending window.

- Released **the OpusDNS MCP server**, documented under the new **MCP** tab. It is
  a hosted [Model Context Protocol](https://modelcontextprotocol.io) endpoint at
  `https://api.opusdns.com/mcp` (sandbox: `https://sandbox.opusdns.com/mcp`) that
  lets an AI client work with your account through nine tools: catalog search and
  single operations, portfolio reads that project only the fields you ask for, and
  multi-domain changes submitted as [Jobs](/automation/jobs/overview) batches
  rather than a loop. Sign-in is browser OAuth and API keys are not accepted;
  everything that is not a read is blocked server-side until you explicitly
  approve it, and the approval is bound to the exact action, including the
  resolved list of domains for a bulk change. The new pages cover connecting each
  client, worked workflows, approvals, bulk operations, what the agent can see,
  and troubleshooting. See [OpusDNS MCP server](/mcp-server).

- Added **an exclusionary tag filter mode**: `match_none` returns only the objects
  carrying **none** of the listed tags, including objects that carry no tags at
  all. It is accepted wherever `match_any` and `match_all` already were —
  `tag_mode` on `GET /v1/domains`, `GET /v1/contacts` and `GET /v1/dns`, and
  `status_tag_mode` on `GET /v1/domains` and `GET /v1/contacts`. See
  [User tags](/automation/tags/user-tags#filter-domains-by-user-tags) and
  [Status tags](/automation/tags/status-tags#filter-mode).

- Added **status tag counts to the domain summary**: `GET /v1/domains/summary`
  now returns a `by_status_tag` breakdown alongside `by_status`, `by_tld`, and
  `by_organization`. Only status tags with at least one domain are included, so
  the map is empty rather than zero-filled when nothing is tagged.

- Fixed **`match_all` tag filtering when the same tag is repeated** in the query
  string. `?status_tags=X&status_tags=X` compared a distinct-tag count against
  the number of values supplied and therefore matched nothing; repeated values
  are now collapsed.

- Added **`create_zone` to whitelabel Plus onboarding**. A Plus create or upgrade
  can now ask OpusDNS to create the customer's DNS zone as part of onboarding
  instead of requiring a separate zone create first. The flag is remembered and
  re-applied on every recheck, and a caller who created without it can opt in on
  a later recheck. A zone that cannot be created fails onboarding with the new
  `zone_create_failed` code. Domain verification is unchanged — the customer
  still has to delegate the domain to the OpusDNS nameservers.

- Documented **the AFNIC contact attributes** on the TLD Knowledge Base pages for
  [`.fr`](/tld-knowledge-base/cctlds/fr#contact-attributes),
  [`.re`](/tld-knowledge-base/cctlds/re#contact-attributes),
  [`.pm`](/tld-knowledge-base/cctlds/pm#contact-attributes),
  [`.wf`](/tld-knowledge-base/cctlds/wf#contact-attributes),
  [`.yt`](/tld-knowledge-base/cctlds/yt#contact-attributes) and
  [`.tf`](/tld-knowledge-base/cctlds/tf#contact-attributes) — the `PP`/`PM`
  split, the identifiers each legal status accepts, the association rules, and
  the fact that AFNIC requires the attributes on every contact role rather than
  on the registrant alone.

### 24 August 2026

- Added **spec-selection overrides to the TLD specification endpoint**.
  `GET /v1/tlds/{tld}` accepts optional `backend`, `customer_spec_ref`, and
  `version` query parameters to read a specific registry backend's specification
  instead of the one resolved for your organization. Omitting them keeps the
  existing behaviour.

- Changed **`.dk` contact pre-verification to be optional**. Punktum dk runs its
  own data and identity control and reports the outcome over poll;
  `PUNKTUM_DK_CONTACT_VERIFIED` previously had to be asserted on every `.dk`
  contact. It is now an optional attribute — omit it to let the registry perform
  the control, or assert it to declare the contact already verified.

### 22 August 2026

- Added **the `DNSSEC_PENDING` status tag**. A domain carries it while a deferred
  DNSSEC registry submission is being retried, so a zone that reads as signed
  while the parent still holds no DS is visible rather than silently
  misreported. The tag is removed on every terminal outcome. See
  [Status tags](/automation/tags/status-tags).

### 21 August 2026

- Changed **enabling DNSSEC to complete asynchronously when the registry defers
  the DS submission**. Some registries — DENIC among them — check the domain's
  public nameservers before accepting a DS and reject a submission made before
  the new key material has propagated. Rather than failing, the zone stays
  signed and the submission is retried in the background for roughly 16 minutes;
  if that budget runs out, DNSSEC is switched back off and the registry's own
  diagnostic reaches you as a domain modification failure event.

  `POST /v1/domains/{domain_reference}/dnssec/enable` and
  `POST /v1/dns/{zone_name}/dnssec/enable` now answer **`202 Accepted`** when the
  submission was deferred, instead of always answering `200`. A concurrent
  disable that supersedes the enable returns **`409 Conflict`** with
  `ERROR_DOMAIN_DNSSEC_ENABLE_SUPERSEDED`. On the zone route, `DnsChangesResponse`
  carries the outcome in `dnssec_registry_publish` — `published`, `deferred`,
  `skipped`, `withdrawn`, or `failed`, and `null` when the response makes no
  statement about a registry submission. A signed zone with no DS at the parent
  resolves as unsigned, so the intermediate state is safe. See
  [Domain DNSSEC](/products/domains/dnssec).

- Fixed **IDN registrations on Verisign TLDs**. Registering an internationalized
  domain under `.com`, `.net`, `.cc`, or `.name` failed at the registry with
  `Language tag required for IDN label domain names`, because the required
  language tag was not sent. It is now included on registration.

### 20 August 2026

- Added **typed credential errors to registrar sync**. When a connected
  registrar rejects the stored credentials, the sync status now reports a stable
  `error_code` — `ERROR_CREDENTIAL_AUTH` when the credentials were rejected, or
  `ERROR_CREDENTIAL_ACCESS` when the account denied access (for example, a
  calling IP that is not allowlisted) — alongside an actionable `error_message`
  and the registrar's own diagnostic in `error_detail`. These failures are no
  longer retried, so they surface immediately instead of after several minutes
  of backoff.

- Added **the `IMPORT_REQUESTED` and `IMPORT_PENDING` status tags**, carried by
  domains during a bulk import while their initial registry synchronization is
  queued and then running. See
  [Status tags](/automation/tags/status-tags).

### 19 August 2026

- Added **the `EXTERNAL` status tag**, assigned to every domain mirrored into
  your portfolio from a connected external registrar. It distinguishes mirrored
  domains from the ones OpusDNS sponsors, and can be filtered on like any other
  status tag. See [Status tags](/automation/tags/status-tags).

- Added **the billing period to the whitelabel subscription block**. The nested
  `subscription` object now carries `period` in the same shape the create body
  accepts (`{"value": 1, "unit": "m"}`), so a client can tell whether a
  whitelabel renews monthly or yearly without a second lookup.

- Changed **`.dk` contact validation to run before the request reaches the
  registry**. `PUNKTUM_DK_CVR` is required for a Danish legal entity and refused
  on a Danish individual, and `PUNKTUM_DK_SOLE_PROPRIETORSHIP` is refused on any
  Danish contact — all three previously failed only once Punktum dk saw them.
  EU/EEA legal entities outside Denmark may still supply a CVR and are not
  required to.

### 18 August 2026

- Changed **the sandbox environment to serve timezone-aware (RFC 3339) datetimes
  by default**, on schedule per the announced staged cutover. Every datetime in
  public `/v1` responses from sandbox now carries the explicit UTC designator
  (trailing `Z`); the `X-Datetime-Format: rfc3339` header remains accepted there
  and is now a no-op. Production follows on Tuesday, 2026-09-01. See
  [Timezone-aware datetimes (RFC 3339)](/introduction/datetimes) for
  migration guidance.

- Added **a `read_only` flag to the domain object**: a domain marked read-only
  is listed in your portfolio but cannot be managed — updates, renewals, and
  deletions are rejected. OpusDNS sets and removes the flag; it cannot be
  changed through the API. It is used for domains imported ahead of a
  migration, domains locked for legal reasons, and domains managed at an
  external registrar. The flag is included in every domain response and
  `GET /v1/domains` accepts a `read_only` query parameter to filter by it. See
  [The domain object](/products/domains/domain-object) and
  [Read-only domains](/products/domains/manage#read-only-domains).

### 14 August 2026

- Added **postal code validation on contacts**: `postal_code` is validated
  against the country's published format for an initial set of 16 countries
  (`AT`, `BE`, `CA`, `CH`, `CZ`, `DE`, `DK`, `ES`, `FR`, `GB`, `IT`, `LU`,
  `NL`, `NO`, `SE`, `US`). Contacts in every other country are unaffected. An
  invalid postal code returns a `422` request-validation error whose error
  `type` is `invalid_postal_code`, locating the `postal_code` field. A postal
  code containing non-ASCII characters is rejected for every country, because
  it cannot be transmitted to a registry. See
  [Postal codes](/products/contacts/postal-codes).

- Changed **postal codes to be stored in a canonical form**: Dutch postal codes
  are stored in the official national notation (`1234 AB` — both `1234AB` and
  `1234 ab` are accepted), cross-border country prefixes are stripped
  (`D-26133` → `26133` for a `DE` contact), and US ZIP+4 is normalized to the
  hyphenated form (`12345 6789` → `12345-6789`). Existing Dutch contact data
  was migrated to the canonical form. See
  [What gets stored](/products/contacts/postal-codes#what-gets-stored).

- Added **the registry's own field-level validation messages** to registry
  errors. Where a registry reports which field it refused, an
  `ERROR_REGISTRY_POLICY` on a domain or contact operation now carries that text
  in `detail` after the generic result code, instead of the result code text
  alone. For a `.nl` postcode rejected by SIDN, `detail` now ends with
  `Contact address group: A postcode has to be four numbers and two letters.`

### 11 August 2026

- Onboarded the Welsh geographic TLDs
  **[`.wales`](/tld-knowledge-base/gtlds/wales)** and
  **[`.cymru`](/tld-knowledge-base/gtlds/cymru)** (operated by Nominet).
  Published their TLD Knowledge Base pages.

### 10 August 2026

- Onboarded **[`.pl`](/tld-knowledge-base/cctlds/pl)** (Poland) together with
  its second-level extensions `.com.pl`, `.net.pl`, and `.org.pl`;
  **[`.gg`](/tld-knowledge-base/cctlds/gg)** (Guernsey) together with `.co.gg`,
  `.net.gg`, and `.org.gg`; and **[`.je`](/tld-knowledge-base/cctlds/je)**
  (Jersey) together with `.co.je`, `.net.je`, and `.org.je`. Published their TLD
  Knowledge Base pages.

- Onboarded the Belgian geographic TLDs
  **[`.brussels`](/tld-knowledge-base/gtlds/brussels)** and
  **[`.vlaanderen`](/tld-knowledge-base/gtlds/vlaanderen)**. Published their TLD
  Knowledge Base pages.

### 04 August 2026

- Added **sub-zone delegation**: NS records below the zone apex are now
  fully supported on every zone endpoint — include them when creating a zone,
  or manage them with the RRset and record PATCH endpoints like any other
  record type. OpusDNS nameservers serve the delegation as a standard DNS
  referral. Delegations from DNSSEC-signed zones are insecure delegations
  (child DS records are not supported). See
  [Delegate a subdomain](/products/dns/subzone-delegation).

- Changed **writes targeting system-managed records to return errors instead
  of silently doing nothing**. Previously, a `PUT`/`PATCH` that tried to
  modify or remove the zone apex NS, SOA, DNSKEY, or DS records could return
  `204 No Content` while the request had no effect. These now return
  `409 Conflict` with a `protected_reason`. Zone responses also report
  `protected: true` consistently for every system-managed RRset. If your
  integration echoes a full zone read back into a write, filter out RRsets
  with `protected: true` first — see
  [Protected records](/products/dns/zone-object#protected-records).

### 03 August 2026

- Onboarded **[`.lt`](/tld-knowledge-base/cctlds/lt)** (Lithuania) and
  **[`.ws`](/tld-knowledge-base/cctlds/ws)** (Samoa). Published their TLD
  Knowledge Base pages.

### 31 July 2026

- Onboarded **[`.vegas`](/tld-knowledge-base/gtlds/vegas)**. Published its TLD
  Knowledge Base page.

### 30 July 2026

- Onboarded **[`.no`](/tld-knowledge-base/cctlds/no)** (Norway). Published its
  TLD Knowledge Base page.

- Added **outbound transfer resolution** — approve or reject a pending
  transfer of a domain away from OpusDNS directly via the API:
  `POST /v1/domains/{domain_reference}/transfer/outbound` with an `action` of
  `approve` or `reject`. Approving acknowledges the transfer at the registry;
  the domain remains in your account until the registry confirms the transfer
  has completed. Requires the domain to have a pending transfer, and is
  available for TLDs whose registry lets the losing registrar act on
  transfers. See
  [Outbound transfers](/products/domains/transfer#outbound-transfers).

### 22 July 2026

- Onboarded **[`.si`](/tld-knowledge-base/cctlds/si)** (Slovenia). Published its
  TLD Knowledge Base page.

### 17 July 2026

- Onboarded **[`.lv`](/tld-knowledge-base/cctlds/lv)** (Latvia) together with
  its second-level extensions `.asn.lv`, `.com.lv`, `.conf.lv`, `.edu.lv`,
  `.id.lv`, `.net.lv`, and `.org.lv`. Published its TLD Knowledge Base page.

- Added **independent billing for suborganizations**: create a suborganization
  with `billing_mode: "independent"` and it gets its own wallet, invoices, and
  payment methods instead of rolling up to your account. Consolidated billing
  remains the default and is unchanged. Also added the monthly
  **suborganization billing transactions report** covering spend across your
  whole organization tree. See
  [Billing modes](/account/organizations/manage#billing-modes).

- Added **opt-in RFC 3339 datetimes**: send the `X-Datetime-Format: rfc3339`
  request header on any public `/v1` endpoint and every datetime in the response
  is returned as timezone-aware UTC with a trailing `Z`. This fixes clients (such
  as JavaScript's `new Date()`) that misparse today's marker-less timestamps as
  local time. The tz-aware format becomes the default per environment on a staged
  schedule, after which the header is a no-op. See
  [Timezone-aware datetimes (RFC 3339)](/introduction/datetimes) for
  the cutover dates and migration guidance.

### 10 July 2026

- Added **automatic DNSSEC reconciliation** on inbound transfers and nameserver
  changes. Stale DS records imported from a previous DNS provider — which could
  previously break resolution (`SERVFAIL`) once a domain moved to OpusDNS
  nameservers — are now removed or replaced automatically. Domains on external
  nameservers are never touched. See
  [Automatic DNSSEC reconciliation](/products/domains/dnssec#automatic-dnssec-reconciliation).

### 08 July 2026

- Onboarded **3 IDN gTLDs** operated by Public Interest Registry:
  [`.xn--c1avg`](/tld-knowledge-base/gtlds/xn--c1avg) (.орг),
  [`.xn--i1b6b1a6a2e`](/tld-knowledge-base/gtlds/xn--i1b6b1a6a2e) (.संगठन), and
  [`.xn--nqv7f`](/tld-knowledge-base/gtlds/xn--nqv7f) (.机构). Their TLD Knowledge
  Base pages are published.
- Onboarded **[`.juegos`](/tld-knowledge-base/gtlds/juegos)**. Its TLD Knowledge
  Base page is published.

### 07 July 2026

- Onboarded **[`.lu`](/tld-knowledge-base/cctlds/lu)** (Luxembourg). Published
  its TLD Knowledge Base page.

### 06 July 2026

- Onboarded **`.co.at`** and **`.or.at`**, the Austrian second-level
  extensions. See the [`.at` TLD Knowledge Base](/tld-knowledge-base/cctlds/at)
  page.

### 02 July 2026

- Onboarded **8 new gTLDs**: [`.to`](/tld-knowledge-base/cctlds/to) (Tonga),
  [`.country`](/tld-knowledge-base/gtlds/country),
  [`.diy`](/tld-knowledge-base/gtlds/diy),
  [`.food`](/tld-knowledge-base/gtlds/food),
  [`.hiv`](/tld-knowledge-base/gtlds/hiv),
  [`.lifestyle`](/tld-knowledge-base/gtlds/lifestyle),
  [`.living`](/tld-knowledge-base/gtlds/living), and
  [`.sexy`](/tld-knowledge-base/gtlds/sexy). Published their TLD Knowledge Base
  pages.

### 30 June 2026

- Made the **`contacts` section optional on domain transfers**. For TLDs that do
  not require any contacts on an inbound transfer - where every supported contact
  role has a minimum of `0` in the TLD specification (for example `.ca` and
  `.ch`) - you can
  now omit `contacts` entirely instead of sending an empty object. This applies to
  `POST /v1/domains/transfer` as well as the `domain_transfer` and
  `domain_transfer_bulk` job commands. TLDs that require one or more contact roles
  still reject transfers submitted without them.

### 26 June 2026

- Onboarded **13 new gTLDs**: [`.best`](/tld-knowledge-base/gtlds/best),
  [`.cam`](/tld-knowledge-base/gtlds/cam),
  [`.case`](/tld-knowledge-base/gtlds/case),
  [`.dealer`](/tld-knowledge-base/gtlds/dealer),
  [`.fans`](/tld-knowledge-base/gtlds/fans),
  [`.frl`](/tld-knowledge-base/gtlds/frl),
  [`.help`](/tld-knowledge-base/gtlds/help),
  [`.inc`](/tld-knowledge-base/gtlds/inc),
  [`.kred`](/tld-knowledge-base/gtlds/kred),
  [`.luxury`](/tld-knowledge-base/gtlds/luxury),
  [`.ooo`](/tld-knowledge-base/gtlds/ooo),
  [`.reit`](/tld-knowledge-base/gtlds/reit), and
  [`.saarland`](/tld-knowledge-base/gtlds/saarland). Published their TLD
  Knowledge Base pages.

### 25 June 2026

- Onboarded **[`.name`](/tld-knowledge-base/gtlds/name)** and
  **[`.cc`](/tld-knowledge-base/cctlds/cc)**. Published their TLD Knowledge Base
  pages.

### 24 June 2026

- Onboarded **[`.blog`](/tld-knowledge-base/gtlds/blog)**. Published its TLD
  Knowledge Base page.

### 21 June 2026

- Added **vanity nameservers** — serve your DNS zones under your own branded
  nameserver names (for example `ns1.example.com`) while OpusDNS continues to
  answer the DNS. Create and manage vanity nameserver sets with
  `POST`/`GET`/`DELETE /v1/vanity-nameserver-sets`, choose an organization
  default with `PATCH /v1/vanity-nameserver-sets/{set_id}/default`, and brand
  individual zones via `vanity_nameserver_set_id` (on zone creation, or with
  `PATCH /v1/dns/{zone_name}/vanity-set`).
- Added the **`/check` diagnostic** — `POST /v1/vanity-nameserver-sets/check`
  reports whether a set's nameservers resolve to the anycast pool, whether glue
  is in place, and what (if anything) still needs publishing.
- Published the [Vanity nameservers](/products/dns/vanity-nameservers) guide.

### 19 June 2026

- Onboarded **21 new TLDs**, including the Bahrain ccTLD bundle and its
  Arabic-script variant:
  - [`.bh`](/tld-knowledge-base/cctlds/bh),
    [`.biz.bh`](/tld-knowledge-base/cctlds/biz.bh),
    [`.cc.bh`](/tld-knowledge-base/cctlds/cc.bh),
    [`.com.bh`](/tld-knowledge-base/cctlds/com.bh),
    [`.edu.bh`](/tld-knowledge-base/cctlds/edu.bh),
    [`.info.bh`](/tld-knowledge-base/cctlds/info.bh),
    [`.me.bh`](/tld-knowledge-base/cctlds/me.bh),
    [`.name.bh`](/tld-knowledge-base/cctlds/name.bh),
    [`.net.bh`](/tld-knowledge-base/cctlds/net.bh),
    [`.org.bh`](/tld-knowledge-base/cctlds/org.bh), and
    [`.xn--mgbcpq6gpa1a`](/tld-knowledge-base/gtlds/xn--mgbcpq6gpa1a) (Bahrain)
  - [`.co.nl`](/tld-knowledge-base/cctlds/co.nl),
    [`.co.no`](/tld-knowledge-base/cctlds/co.no),
    [`.co.com`](/tld-knowledge-base/gtlds/co.com)
  - [`.fm`](/tld-knowledge-base/cctlds/fm) (Micronesia),
    [`.fo`](/tld-knowledge-base/cctlds/fo) (Faroe Islands),
    [`.gd`](/tld-knowledge-base/cctlds/gd) (Grenada),
    [`.gl`](/tld-knowledge-base/cctlds/gl) (Greenland),
    [`.radio.am`](/tld-knowledge-base/cctlds/radio.am),
    [`.radio.fm`](/tld-knowledge-base/cctlds/radio.fm),
    [`.vg`](/tld-knowledge-base/cctlds/vg) (British Virgin Islands)
- Published their TLD Knowledge Base pages.

### 18 June 2026

- Onboarded **[`.it`](/tld-knowledge-base/cctlds/it)** (Italy),
  **[`.sk`](/tld-knowledge-base/cctlds/sk)** and **`.org.sk`** (Slovakia), and
  **[`.latino`](/tld-knowledge-base/gtlds/latino)**. Published their TLD
  Knowledge Base pages.

### 17 June 2026

- Onboarded **[`.cloud`](/tld-knowledge-base/gtlds/cloud)**. Published its TLD
  Knowledge Base page.

### 16 June 2026

- Released the **role-based permissions** system. Access is now governed by
  roles built from `resource:scope` permissions (scopes: `read`, `manage`,
  `delete`).
- Added **built-in roles** — `admin`, `viewer`, `domain_manager`, `dns_manager`,
  and `billing_manager` — available in every organization.
- Added **custom roles** — define organization-owned roles with exactly the
  permissions you need via `POST /v1/organizations/roles`, and manage them with
  `GET`/`PATCH`/`DELETE /v1/organizations/roles/{label}`. Retrieve the grantable
  permission catalog from `GET /v1/organizations/role-permissions`.
- Added **per-user role assignment** — `GET` and `PUT /v1/users/{user_id}/role`
  set a user's built-in or custom role. API keys are granted a role at issuance.
- Published the [Roles & permissions](/account/organizations/roles) guide and a
  roles section in [User management](/account/users).

### 15 June 2026

- Onboarded **[`.cz`](/tld-knowledge-base/cctlds/cz)** (Czechia). Published its
  TLD Knowledge Base page.

### 12 June 2026

- Added **host object management** — create, retrieve, update, and delete
  nameserver host objects (glue records) for hostnames subordinate to domains
  in your account: `POST /v1/hosts` and
  `GET`/`PUT`/`DELETE /v1/hosts/{host_reference}`. Hosts can be referenced by
  ID or hostname.
- Published the [Host objects (glue records)](/products/domains/host-objects)
  guide and linked it from the nameservers, registration, and transfer guides.

- Added **batch retry** — re-attempt jobs in a batch that ended in `failed` or
  `dead_letter` state without rebuilding the batch.
  `POST /v1/jobs/{batch_id}/retry` re-queues all eligible jobs in one call;
  jobs in any other state are left untouched.
- Added an optional repeatable `error_class` query parameter on batch retry to
  re-attempt only specific failure types (for example,
  `?error_class=BillingInsufficientFundsError` after an account top-up).
  Multiple values are OR'd.
- Added **single-job retry** — `POST /v1/job/{job_id}/retry` re-queues an
  individual `failed` or `dead_letter` job. Retrying a job in any other state
  returns `409 Conflict`.
- Updated the [Managing batches](/automation/jobs/managing-batches) guide with
  retry usage, including how `error_class` filtering helps recover from
  mixed-failure batches.

### 12 May 2026

- Added **status tags** — system-managed labels that are automatically assigned
  to domains based on their state. The first status tag type is
  `VERIFICATION_REQUIRED`, applied when a registry mandates holder verification.
- Domain list endpoints now support `status_tags` and `status_tag_mode` filters
  to find domains by their current status conditions.
- When requesting `include=tags`, domain responses now return both user `tags`
  and `status_tags` in separate arrays.
- Published the [User tags](/automation/tags/user-tags) and
  [Status tags](/automation/tags/status-tags) documentation guides.

### 08 May 2026

- Released the V1 event payload format. All events now use a standardized
  `event_data` structure with `version`, `message`, optional `error`, and
  optional `details` fields. See [the event object](/automation/events/event-object)
  for the full schema.
- Changed the event ID prefix from `epp_event_` to `event_`.
- Added typed `details` for renewal events (`expires_on`) and verification
  events (`verification_deadlines`, `verification_claims`, `registrants`).
- Migrated all existing production events to the V1 payload format.
- Removed the `source` field from the event response.

### 05 May 2026

- Launched the new OpusDNS API Docs experience, including guides for
  authentication, domains, DNS, forwarding, jobs, events, account management,
  and TLD-specific operations.
- Published authentication documentation covering token retrieval, header usage,
  and credential management.
- Published the Reports API and Tags API in the public OpenAPI schema.
- Documented bulk DNS-zone command behavior in the Jobs guide.

### 23 April 2026

- Added the Tags API and expanded tagging across domains, contacts, and DNS
  zones.
- Added bulk tagging endpoints for applying tags to many resources at once.
- Added `tag_ids` filters for domain lists and search, plus tag support in
  inventory and DNS-zone CSV exports.
- Added an `is_premium` filter for domain listings.
- Added additional DNS record type support: `HTTPS`, `SVCB`, `NAPTR`, `SSHFP`,
  and `CERT`.
- Added `dnssec_status` support to bulk DNS-zone updates.
- Added `domain_forwards`, `expiring_domains`, and `email_forwards` report
  types.
- Added new default nameservers for staging and sandbox environments.
- Improved DNS record handling for duplicate records and fully qualified domain
  name comparisons.

### 16 April 2026

- Added premium-domain handling.
- Added EPP fee and charge support for domain pricing workflows.
- Added trademark-claims support for domain availability and registration
  workflows.
- Added support for retrieving trademark notices and accepting claims during
  domain registration.
- Added required attestation handling for `.music` and `.travel` registrations.
- Expanded TLD and registry coverage:
  - `.co`
  - `.mobile`
  - `.music`
  - `.link`
  - `.name`
  - `.cc`
  - `.us`
  - `.ua`
  - `.nl`
  - Google Registry TLDs

### 31 March 2026

- Published job batches and reports in the public API schema.
- Added the Reports API, including asynchronous report generation, downloads,
  filtering, pagination, and DNS zone report types.
- Added downloadable report archives.
- Added generic filterable report endpoints and standardized report field names.
- Improved Jobs API list responses with typed payloads, labels, sorting, and
  server-side status filtering.
- Added multi-value status filtering for batch jobs.
- Added filtering and sorting across jobs and batches, including status,
  correlation ID, and topic filters.
- Added batch domain-exists checks and streaming domain availability requests.

### 12 February 2026

- Expanded the Jobs API with bulk domain operations, DNS zone updates, DNS patch
  operations, contact creation, parking operations, and pause/resume controls.
- Added bulk multi-domain commands, bulk DNS-zone update commands, and DNS-zone
  patch batches.
- Added bulk contact creation and single contact creation as Jobs API commands.
- Added bulk parking operations.
- Added job ownership checks and the `MANAGE_JOBS` permission.
- Added support for domain names or `domain_id` values in bulk domain update
  payloads.
- Added Parking API support, including signup, restrictions, agreement
  validation, and metrics.

### 15 January 2026

- Added domain forwarding metrics filters, including protocol and status-code
  breakdowns for redirect traffic.
- Added forward-rule grouping in metrics aggregations.
- Added platform and browser aggregation fields for forwarding metrics.

## 2025

### 18 December 2025

- Added the Batch Jobs API and OpenAPI documentation for job workflows.
- Added job lookup and delete endpoints, batch deletion, TypeID job identifiers,
  and standard pagination for batch jobs.
- Added recurring-job updates and deletion.
- Added bulk job cancellation.
- Added timezone-aware datetime serialization across the Jobs API.
- Added alpha-2 country-code validation on contact creation.

### 04 December 2025

- Added domain forwarding metrics endpoints.
- Revised email forwarding endpoints around `email_forward_id`-based routing.
- Revised the Domain Forwarding API surface with clearer create, update, delete,
  and read operations.
- Added an endpoint to list all domain forwards in an organization.
- Added hostname validation and improved wildcard handling for domain forwards.
- Added cleanup behavior for DNS records when removing enabled forwarding rules.
- Added the Archive API with request-history and object-log endpoints.
- Improved email-forwarding search.

### 15 November 2025

- Introduced the Jobs service foundation for asynchronous API operations and
  bulk workflow orchestration.
- Added the foundation for job context propagation across asynchronous API
  workflows.
- Aligned DNS and Domains list endpoints with the public pagination format.
- Added DNSSEC operations to the Domains API.

### 14 October 2025

- Added domain forwarding to the API documentation and expanded the Domain
  Forwarding API.
- Added domain-forward rule models, domain-forward enabled zones, sub-zone
  handling, wildcard forwarding, and per-rule enable tracking.
- Added a TLD-specification list endpoint with `key` and `tld` filters.
- Increased TXT record support up to 65,535 bytes.
- Added `namestore` extension support for host commands on supported registries.

### 01 October 2025

- OpusDNS launches! 🚀
- Added the Domain API for core domain lifecycle operations.
- Added the DNS API for hosted zones, DNS records, and DNSSEC.
- Added the Contacts API for domain contact management.
- Added the Organizations and Users APIs for account management.
- Added API authentication with API keys and bearer tokens.
