# 🇷🇴 .ro — Romania

> The **.ro** is a country-code top-level domain (ccTLD) operated by National Institute for R&D in Informatics (ROTLD). This article documents the technical, operational, and contractual requirements for the TLD, along with special considerations for registry, registrar, and domain management.

## General Information

| Property | Value |
| --- | --- |
| TLD Type | ccTLD |
| Registry | National Institute for R&D in Informatics (ROTLD) |
| Registry Country | Romania |
| Registry Website | [www.rotld.ro](https://www.rotld.ro/) |
| Provisioning Protocol | EPP |
| Second-Level Registration | ✅ Yes |
| Accreditation Required | ✅ Yes |

## Domain Lifecycle

| Property | Value |
| --- | --- |
| Registration Period | 1–10 years |
| Renewal Period | 1–10 years |
| Transfer Renewal Period | 1 year |
| Deletion Policy | At expiration |
| Auto-Renew Enabled | ❌ No |
| Auto-Renewal Before Expiry | 7 days before expiration |
| Sync After Operations | registration, renewal |

**Grace periods**

| Period | Duration |
| --- | --- |
| Add Grace Period | 0 days |
| Standard Grace Period | 0 days |
| Redemption Period | 30 days |
| Pending Restore | 7 days |
| Pending Delete | 0 days |

## Launch Phases & Availability

| Property | Value |
| --- | --- |
| General Availability | ✅ TLD is live |
| TMCH / Trademark Claims | ❌ No |

## Domain Characteristics

| Property | Value |
| --- | --- |
| Domain Length | 1–63 characters |
| IDN Support | ✅ Yes |
| Premium Domains | ❌ No |
| Reserved Domains | ❌ No |
| Registry Lock | ❌ No |

## Contacts & Roles

| Property | Value |
| --- | --- |
| Required Contacts | Domain Owner |
| Supported Roles | Domain Owner |
| Thick WHOIS | ✅ Yes |
| Privacy Proxy Allowed | ❌ No |
| Contacts Transferable | ❌ No |
| Allowed Postal Types | International |
| AuthInfo Required | ✅ Yes (6–40 characters) |

## Nameservers & DNS

| Property | Value |
| --- | --- |
| Nameserver Count | 0–6 |
| Host Objects Allowed | ✅ Yes |
| Registry Nameserver Check | ❌ No |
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
| Transfer to OpusDNS | [Auth code sent to the holder](/transfers/patterns/holder-auth-code) |

## WHOIS & RDAP

| Property | Value |
| --- | --- |
| WHOIS Server | `whois.rotld.ro` |

## Dispute Resolution

| Property | Value |
| --- | --- |
| Dispute Resolution Available | ❌ No |

## Auth codes

A `.ro` domain has no auth code in OpusDNS. Its `auth_code` is always `null`: after a registration and after a transfer.

The transfer key of a `.ro` domain is issued to the domain holder, never to the registrar. The holder logs in to the registry's domain portal with the domain name and the domain password, and requests the key there. The key is sent to the holder by email. OpusDNS registers the domain with a random domain password that it does not keep, so the holder sets their own through the password reset in the portal.

- An `auth_code` supplied on [`POST /v1/domains`](/api-reference#tag/domain/POST/v1/domains) is ignored.
- [`POST /v1/domains/{domain_reference}/auth-code`](/api-reference#tag/domain/POST/v1/domains/{domain_reference}/auth-code) is refused with `422` and the code `ERROR_DOMAIN_AUTH_CODE_NOT_SUPPORTED`.
- An `auth_code` supplied on [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference}) is refused with `422` and the code `ERROR_REGISTRY_POLICY`.

## Transfers

- An `auth_code` is required on [`POST /v1/domains/transfer`](/api-reference#tag/domain/POST/v1/domains/transfer). Send the transfer key the holder requested in the registry's domain portal, as described under Auth codes. The key is used for the transfer only, and the `auth_code` of the domain remains `null`.
- The **holder does not change**. A transfer takes no contacts, and a contact supplied in any role is refused with `422`. The domain carries a copy of its current registrant, imported as a contact in your organization.
