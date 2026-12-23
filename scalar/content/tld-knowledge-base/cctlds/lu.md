# 🇱🇺 .lu — Luxembourg

> The **.lu** is a country-code top-level domain (ccTLD) operated by Fondation RESTENA (DNS-LU). This article documents the technical, operational, and contractual requirements for the TLD, along with special considerations for registry, registrar, and domain management.

## General Information

| Property | Value |
| --- | --- |
| TLD Type | ccTLD |
| Registry | Fondation RESTENA (DNS-LU) |
| Registry Country | Luxembourg |
| Registry Website | [www.dns.lu](https://www.dns.lu) |
| Provisioning Protocol | EPP |
| Second-Level Registration | ❌ No |
| Accreditation Required | ✅ Yes |

## Domain Lifecycle

| Property | Value |
| --- | --- |
| Registration Period | 1 year |
| Renewal Period | 1 year |
| Transfer Renewal Period | 1 year |
| Deletion Policy | Immediate |
| Auto-Renew Enabled | ✅ Yes |
| Auto-Renewal Before Expiry | On expiration |
| Sync After Operations | registration, transfer |

**Grace periods**

| Period | Duration |
| --- | --- |
| Add Grace Period | 0 days |
| Standard Grace Period | 0 days |
| Redemption Period | 30 days |
| Pending Restore | 0 days |
| Pending Delete | 5 days |

## Launch Phases & Availability

| Property | Value |
| --- | --- |
| General Availability | ✅ TLD is live |
| TMCH / Trademark Claims | ❌ No |

## Domain Characteristics

| Property | Value |
| --- | --- |
| Domain Length | 3–63 characters |
| IDN Support | ✅ Yes |
| Premium Domains | ❌ No |
| Reserved Domains | ❌ No |
| Registry Lock | ❌ No |

## Contacts & Roles

| Property | Value |
| --- | --- |
| Required Contacts | Domain Owner, Administrator, Technical Contact |
| Supported Roles | Domain Owner, Administrator, Technical Contact |
| Thick WHOIS | ✅ Yes |
| Privacy Proxy Allowed | ❌ No |
| Contacts Transferable | ❌ No |
| Allowed Postal Types | Local |
| AuthInfo Required | ❌ No |

## Nameservers & DNS

| Property | Value |
| --- | --- |
| Nameserver Count | 2–10 |
| Host Objects Allowed | ✅ Yes |
| Registry Nameserver Check | ✅ Yes |
| DNSSEC Allowed | ✅ Yes |
| DNSSEC Required | ❌ No |
| DNSSEC Mode | DS |
| CZDS (Zone Download) | ❌ No |

## Transfer Policy

| Property | Value |
| --- | --- |
| Transfer Lock Enabled | ❌ No |
| Transfer Duration | 12 days |
| Transfer Extends Domain | ❌ No |
| Transfer to OpusDNS | [No auth code, the admin contact approves](/transfers/patterns/no-auth-code-admin-approval) |

## WHOIS & RDAP

| Property | Value |
| --- | --- |
| WHOIS Server | `whois.dns.lu` |
| RDAP Server | [dns.lu/rdap](https://dns.lu/rdap/) |

## Dispute Resolution

| Property | Value |
| --- | --- |
| Dispute Resolution Available | ❌ No |

## Transfer cancellation fee

A `.lu` transfer to OpusDNS that ends without completing is charged a cancellation fee. The fee applies when:

- you cancel the transfer with [`DELETE /v1/domains/{domain_reference}/transfer`](/api-reference#tag/domain/DELETE/v1/domains/{domain_reference}/transfer),
- the administrative contact rejects the transfer, or
- the transfer expires without an answer from the administrative contact.

The amount reserved for the transfer is released in full. The fee is a separate transaction with the `product_type` `cancel_fee` and the action `transfer`, and it is charged once per transfer. A completed transfer does not incur it.

The fee that applies to your organization is returned by [`GET /v1/organizations/{organization_id}/pricing/product-type/{product_type}`](/api-reference#tag/organization/GET/v1/organizations/{organization_id}/pricing/product-type/{product_type}) with the product type `cancel_fee`.
