# What OpusDNS can do per registrar

Until you transfer a domain to OpusDNS, it stays at your current registrar. OpusDNS syncs it from there and makes some changes there for you. This page shows which ones, for each registrar.

You request a change with [`PATCH /v1/domains/{domain_reference}`](/api-reference#tag/domain/PATCH/v1/domains/{domain_reference}): the [transfer lock](/products/domains/manage#transfer-lock) or the nameservers, one of them per request. [Domains at another registrar](/products/domains/external-registrar) has the request, the rules, the answers and the errors.

✅ OpusDNS does it for you · ↗️ you do it at your registrar · ➖ the TLD doesn't have it

## At every registrar

- ✅ See the nameservers
- ↗️ Change the registrant
- ↗️ Change the other contacts
- ↗️ Remove a contact role

## Depends on the registrar

| Registrar | See the transfer lock | Set or remove the transfer lock | Change the nameservers | See the contacts |
| --- | :---: | :---: | :---: | :---: |
| [CentralNic Reseller](#centralnic-reseller) | ✅ | ✅ | ✅ | ✅ |
| [eNom](#enom) | ✅ | ✅ | ✅ | ✅ |
| [InterNetX](#internetx) | ✅ | ✅ | ✅ | ✅ |
| [Moniker](#moniker) | ✅ | ✅ | ↗️ | ✅ |
| [NIC Direct](#nic-direct) | ↗️ | ↗️ | ↗️ | ✅ |
| [NICManager](#nicmanager) | ↗️ | ↗️ | ↗️ | ↗️ |
| [Openprovider](#openprovider) | ✅ | ✅ | ✅ | ✅ |
| [OpenSRS](#opensrs) | ✅ | ✅ | ✅ | ✅ |
| [PartnerGate](#partnergate) | ↗️ | ↗️ | ✅ | ✅ |
| [Realtime Register](#realtime-register) | ✅ | ✅ | ✅ | ✅ |

## CentralNic Reseller

To transfer a domain from CentralNic Reseller, see [Transfer from CentralNic Reseller](/transfers/registrars/centralnic).

**Transfer lock**

| Action | Note |
| --- | --- |
| ✅ See the transfer lock | OpusDNS reads the transfer lock at CentralNic Reseller. |
| ✅ Set or remove the transfer lock | OpusDNS sets and removes the lock through the CentralNic Reseller API. |

TLDs where this differs:

| TLDs | What differs |
| --- | --- |
| [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.co.za](/tld-knowledge-base/cctlds/co.za), [.cz](/tld-knowledge-base/cctlds/cz), [.de](/tld-knowledge-base/cctlds/de), [.dk](/tld-knowledge-base/cctlds/dk), [.eu](/tld-knowledge-base/cctlds/eu), [.gr](/tld-knowledge-base/cctlds/gr), [.it](/tld-knowledge-base/cctlds/it), [.li](/tld-knowledge-base/cctlds/li), [.lt](/tld-knowledge-base/cctlds/lt), [.lu](/tld-knowledge-base/cctlds/lu), [.lv](/tld-knowledge-base/cctlds/lv), [.net.za](/tld-knowledge-base/cctlds/net.za), [.nl](/tld-knowledge-base/cctlds/nl), [.no](/tld-knowledge-base/cctlds/no), [.nu](/tld-knowledge-base/cctlds/nu), [.org.za](/tld-knowledge-base/cctlds/org.za), [.pl](/tld-knowledge-base/cctlds/pl), [.pt](/tld-knowledge-base/cctlds/pt), [.ro](/tld-knowledge-base/cctlds/ro), [.se](/tld-knowledge-base/cctlds/se), [.si](/tld-knowledge-base/cctlds/si), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ No transfer lock |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ✅ Change the nameservers | OpusDNS changes the nameservers through the CentralNic Reseller API. |

**Contacts**

| Action | Note |
| --- | --- |
| ✅ See the contacts | OpusDNS reads the contacts in each sync. |
| ↗️ Change the registrant | OpusDNS can't change the registrant of a connected domain. Change it at CentralNic Reseller. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts of a connected domain. Change them at CentralNic Reseller. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at CentralNic Reseller. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |

## eNom

To transfer a domain from eNom, see [Transfer from eNom](/transfers/registrars/enom).

**Transfer lock**

| Action | Note |
| --- | --- |
| ✅ See the transfer lock | OpusDNS reads the transfer lock at eNom. |
| ✅ Set or remove the transfer lock | OpusDNS sets and removes the lock through the eNom API. |

TLDs where this differs:

| TLDs | What differs |
| --- | --- |
| [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.co.za](/tld-knowledge-base/cctlds/co.za), [.cz](/tld-knowledge-base/cctlds/cz), [.de](/tld-knowledge-base/cctlds/de), [.dk](/tld-knowledge-base/cctlds/dk), [.eu](/tld-knowledge-base/cctlds/eu), [.gr](/tld-knowledge-base/cctlds/gr), [.it](/tld-knowledge-base/cctlds/it), [.li](/tld-knowledge-base/cctlds/li), [.lt](/tld-knowledge-base/cctlds/lt), [.lu](/tld-knowledge-base/cctlds/lu), [.lv](/tld-knowledge-base/cctlds/lv), [.net.za](/tld-knowledge-base/cctlds/net.za), [.nl](/tld-knowledge-base/cctlds/nl), [.no](/tld-knowledge-base/cctlds/no), [.nu](/tld-knowledge-base/cctlds/nu), [.org.za](/tld-knowledge-base/cctlds/org.za), [.pl](/tld-knowledge-base/cctlds/pl), [.pt](/tld-knowledge-base/cctlds/pt), [.ro](/tld-knowledge-base/cctlds/ro), [.se](/tld-knowledge-base/cctlds/se), [.si](/tld-knowledge-base/cctlds/si), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ No transfer lock |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ✅ Change the nameservers | OpusDNS changes the nameservers through the eNom API. |

**Contacts**

| Action | Note |
| --- | --- |
| ✅ See the contacts | OpusDNS reads the contacts in each sync. |
| ↗️ Change the registrant | OpusDNS can't change the registrant of a connected domain. Change it at eNom. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts at eNom. Change them at eNom. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at eNom. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |

## InterNetX

To transfer a domain from InterNetX, see [Transfer from InterNetX](/transfers/registrars/internetx).

**Transfer lock**

| Action | Note |
| --- | --- |
| ✅ See the transfer lock | OpusDNS reads the transfer lock at InterNetX. |
| ✅ Set or remove the transfer lock | OpusDNS sets and removes the lock through the InterNetX API. |

TLDs where this differs:

| TLDs | What differs |
| --- | --- |
| [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.co.za](/tld-knowledge-base/cctlds/co.za), [.cz](/tld-knowledge-base/cctlds/cz), [.de](/tld-knowledge-base/cctlds/de), [.dk](/tld-knowledge-base/cctlds/dk), [.eu](/tld-knowledge-base/cctlds/eu), [.gr](/tld-knowledge-base/cctlds/gr), [.it](/tld-knowledge-base/cctlds/it), [.li](/tld-knowledge-base/cctlds/li), [.lt](/tld-knowledge-base/cctlds/lt), [.lu](/tld-knowledge-base/cctlds/lu), [.lv](/tld-knowledge-base/cctlds/lv), [.net.za](/tld-knowledge-base/cctlds/net.za), [.nl](/tld-knowledge-base/cctlds/nl), [.no](/tld-knowledge-base/cctlds/no), [.nu](/tld-knowledge-base/cctlds/nu), [.org.za](/tld-knowledge-base/cctlds/org.za), [.pl](/tld-knowledge-base/cctlds/pl), [.pt](/tld-knowledge-base/cctlds/pt), [.ro](/tld-knowledge-base/cctlds/ro), [.se](/tld-knowledge-base/cctlds/se), [.si](/tld-knowledge-base/cctlds/si), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ No transfer lock |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ✅ Change the nameservers | OpusDNS changes the nameservers through the InterNetX API. |

**Contacts**

| Action | Note |
| --- | --- |
| ✅ See the contacts | OpusDNS reads the contacts in each sync. |
| ↗️ Change the registrant | OpusDNS can't change the registrant of a connected domain. Change it at InterNetX. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts of a connected domain. Change them at InterNetX. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at InterNetX. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |

## Moniker

To transfer a domain from Moniker, see [Transfer from Moniker](/transfers/registrars/moniker).

**Transfer lock**

| Action | Note |
| --- | --- |
| ✅ See the transfer lock | OpusDNS reads the transfer lock at Moniker. |
| ✅ Set or remove the transfer lock | OpusDNS sets and removes the lock through the Moniker API. |

TLDs where this differs:

| TLDs | What differs |
| --- | --- |
| [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.co.za](/tld-knowledge-base/cctlds/co.za), [.cz](/tld-knowledge-base/cctlds/cz), [.de](/tld-knowledge-base/cctlds/de), [.dk](/tld-knowledge-base/cctlds/dk), [.eu](/tld-knowledge-base/cctlds/eu), [.gr](/tld-knowledge-base/cctlds/gr), [.it](/tld-knowledge-base/cctlds/it), [.li](/tld-knowledge-base/cctlds/li), [.lt](/tld-knowledge-base/cctlds/lt), [.lu](/tld-knowledge-base/cctlds/lu), [.lv](/tld-knowledge-base/cctlds/lv), [.net.za](/tld-knowledge-base/cctlds/net.za), [.nl](/tld-knowledge-base/cctlds/nl), [.no](/tld-knowledge-base/cctlds/no), [.nu](/tld-knowledge-base/cctlds/nu), [.org.za](/tld-knowledge-base/cctlds/org.za), [.pl](/tld-knowledge-base/cctlds/pl), [.pt](/tld-knowledge-base/cctlds/pt), [.ro](/tld-knowledge-base/cctlds/ro), [.se](/tld-knowledge-base/cctlds/se), [.si](/tld-knowledge-base/cctlds/si), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ No transfer lock |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ↗️ Change the nameservers | OpusDNS can't change the nameservers at Moniker. Change them at Moniker. |

**Contacts**

| Action | Note |
| --- | --- |
| ✅ See the contacts | OpusDNS reads the contacts in each sync. |
| ↗️ Change the registrant | OpusDNS can't change the registrant at Moniker. Change it at Moniker. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts at Moniker. Change them at Moniker. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at Moniker. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |

## NIC Direct

To transfer a domain from NIC Direct, see [Transfer from NIC Direct](/transfers/registrars/nic-direct).

**Transfer lock**

| Action | Note |
| --- | --- |
| ↗️ See the transfer lock | Check the transfer lock at NIC Direct. Not every TLD has a transfer lock. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Set or remove the transfer lock | OpusDNS can't change the transfer lock at NIC Direct. Change it at NIC Direct. Not every TLD has a transfer lock. See the [TLD Knowledge Base](/tld-knowledge-base). |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ↗️ Change the nameservers | OpusDNS can't change the nameservers at NIC Direct. Change them at NIC Direct. |

**Contacts**

| Action | Note |
| --- | --- |
| ✅ See the contacts | OpusDNS reads the contacts in each sync. |
| ↗️ Change the registrant | OpusDNS can't change the registrant at NIC Direct. Change it at NIC Direct. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts at NIC Direct. Change them at NIC Direct. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at NIC Direct. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |

## NICManager

To transfer a domain from NICManager, see [Transfer from NICManager](/transfers/registrars/nicmanager).

**Transfer lock**

| Action | Note |
| --- | --- |
| ↗️ See the transfer lock | OpusDNS can't show the transfer lock at NICManager. Check it at NICManager. Not every TLD has a transfer lock. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Set or remove the transfer lock | OpusDNS can't change the transfer lock at NICManager. Change it at NICManager. Not every TLD has a transfer lock. See the [TLD Knowledge Base](/tld-knowledge-base). |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ↗️ Change the nameservers | OpusDNS can't change the nameservers at NICManager. Change them at NICManager. |

**Contacts**

| Action | Note |
| --- | --- |
| ↗️ See the contacts | OpusDNS reads only the contacts' handles at NICManager, not their names or emails. Check the contacts at NICManager. |
| ↗️ Change the registrant | OpusDNS can't change the registrant at NICManager. Change it at NICManager. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts at NICManager. Change them at NICManager. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at NICManager. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |

## Openprovider

To transfer a domain from Openprovider, see [Transfer from Openprovider](/transfers/registrars/openprovider).

**Transfer lock**

| Action | Note |
| --- | --- |
| ✅ See the transfer lock | OpusDNS reads the transfer lock at Openprovider. |
| ✅ Set or remove the transfer lock | OpusDNS sets and removes the lock through the Openprovider API. |

TLDs where this differs:

| TLDs | What differs |
| --- | --- |
| [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.co.za](/tld-knowledge-base/cctlds/co.za), [.cz](/tld-knowledge-base/cctlds/cz), [.de](/tld-knowledge-base/cctlds/de), [.dk](/tld-knowledge-base/cctlds/dk), [.eu](/tld-knowledge-base/cctlds/eu), [.gr](/tld-knowledge-base/cctlds/gr), [.it](/tld-knowledge-base/cctlds/it), [.li](/tld-knowledge-base/cctlds/li), [.lt](/tld-knowledge-base/cctlds/lt), [.lu](/tld-knowledge-base/cctlds/lu), [.lv](/tld-knowledge-base/cctlds/lv), [.net.za](/tld-knowledge-base/cctlds/net.za), [.nl](/tld-knowledge-base/cctlds/nl), [.no](/tld-knowledge-base/cctlds/no), [.nu](/tld-knowledge-base/cctlds/nu), [.org.za](/tld-knowledge-base/cctlds/org.za), [.pl](/tld-knowledge-base/cctlds/pl), [.pt](/tld-knowledge-base/cctlds/pt), [.ro](/tld-knowledge-base/cctlds/ro), [.se](/tld-knowledge-base/cctlds/se), [.si](/tld-knowledge-base/cctlds/si), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ No transfer lock |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ✅ Change the nameservers | OpusDNS changes the nameservers through the Openprovider API. |

**Contacts**

| Action | Note |
| --- | --- |
| ✅ See the contacts | OpusDNS reads the contacts in each sync. |
| ↗️ Change the registrant | OpusDNS can't change the registrant at Openprovider. Change it at Openprovider. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts at Openprovider. Change them at Openprovider. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at Openprovider. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |

## OpenSRS

To transfer a domain from OpenSRS, see [Transfer from OpenSRS](/transfers/registrars/opensrs).

**Transfer lock**

| Action | Note |
| --- | --- |
| ✅ See the transfer lock | OpusDNS reads the transfer lock at OpenSRS. |
| ✅ Set or remove the transfer lock | OpusDNS sets and removes the lock through the OpenSRS API. |

TLDs where this differs:

| TLDs | What differs |
| --- | --- |
| [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.co.za](/tld-knowledge-base/cctlds/co.za), [.cz](/tld-knowledge-base/cctlds/cz), [.de](/tld-knowledge-base/cctlds/de), [.dk](/tld-knowledge-base/cctlds/dk), [.eu](/tld-knowledge-base/cctlds/eu), [.gr](/tld-knowledge-base/cctlds/gr), [.it](/tld-knowledge-base/cctlds/it), [.li](/tld-knowledge-base/cctlds/li), [.lt](/tld-knowledge-base/cctlds/lt), [.lu](/tld-knowledge-base/cctlds/lu), [.lv](/tld-knowledge-base/cctlds/lv), [.net.za](/tld-knowledge-base/cctlds/net.za), [.nl](/tld-knowledge-base/cctlds/nl), [.no](/tld-knowledge-base/cctlds/no), [.nu](/tld-knowledge-base/cctlds/nu), [.org.za](/tld-knowledge-base/cctlds/org.za), [.pl](/tld-knowledge-base/cctlds/pl), [.pt](/tld-knowledge-base/cctlds/pt), [.ro](/tld-knowledge-base/cctlds/ro), [.se](/tld-knowledge-base/cctlds/se), [.si](/tld-knowledge-base/cctlds/si), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ No transfer lock |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ✅ Change the nameservers | OpusDNS changes the nameservers through the OpenSRS API. |

TLDs where this differs:

| TLDs | What differs |
| --- | --- |
| [.dk](/tld-knowledge-base/cctlds/dk) | ↗️ Change the nameservers |

**Contacts**

| Action | Note |
| --- | --- |
| ✅ See the contacts | OpusDNS reads the contacts in each sync. |
| ↗️ Change the registrant | OpusDNS can't change the registrant of a connected domain. Change it at OpenSRS. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts at OpenSRS. Change them at OpenSRS. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at OpenSRS. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |

## PartnerGate

To transfer a domain from PartnerGate, see [Transfer from PartnerGate](/transfers/registrars/domain-bestellsystem).

**Transfer lock**

| Action | Note |
| --- | --- |
| ↗️ See the transfer lock | OpusDNS doesn't read the lock at PartnerGate. Check it at PartnerGate. Not every TLD has a transfer lock. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Set or remove the transfer lock | OpusDNS doesn't read the lock at PartnerGate. Set and remove it at PartnerGate. Not every TLD has a transfer lock. See the [TLD Knowledge Base](/tld-knowledge-base). |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ✅ Change the nameservers | OpusDNS changes the nameservers through the PartnerGate API. |

**Contacts**

| Action | Note |
| --- | --- |
| ✅ See the contacts | OpusDNS reads the contacts in each sync. |
| ↗️ Change the registrant | OpusDNS can't change the registrant at PartnerGate. Change it at PartnerGate. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts of a connected domain. Change them at PartnerGate. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at PartnerGate. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |

## Realtime Register

To transfer a domain from Realtime Register, see [Transfer from Realtime Register](/transfers/registrars/realtime-register).

**Transfer lock**

| Action | Note |
| --- | --- |
| ✅ See the transfer lock | OpusDNS reads the transfer lock at Realtime Register. |
| ✅ Set or remove the transfer lock | OpusDNS sets and removes the lock through the Realtime Register API. |

TLDs where this differs:

| TLDs | What differs |
| --- | --- |
| [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.co.za](/tld-knowledge-base/cctlds/co.za), [.cz](/tld-knowledge-base/cctlds/cz), [.de](/tld-knowledge-base/cctlds/de), [.dk](/tld-knowledge-base/cctlds/dk), [.eu](/tld-knowledge-base/cctlds/eu), [.gr](/tld-knowledge-base/cctlds/gr), [.it](/tld-knowledge-base/cctlds/it), [.li](/tld-knowledge-base/cctlds/li), [.lt](/tld-knowledge-base/cctlds/lt), [.lu](/tld-knowledge-base/cctlds/lu), [.lv](/tld-knowledge-base/cctlds/lv), [.net.za](/tld-knowledge-base/cctlds/net.za), [.nl](/tld-knowledge-base/cctlds/nl), [.no](/tld-knowledge-base/cctlds/no), [.nu](/tld-knowledge-base/cctlds/nu), [.org.za](/tld-knowledge-base/cctlds/org.za), [.pl](/tld-knowledge-base/cctlds/pl), [.pt](/tld-knowledge-base/cctlds/pt), [.ro](/tld-knowledge-base/cctlds/ro), [.se](/tld-knowledge-base/cctlds/se), [.si](/tld-knowledge-base/cctlds/si), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ No transfer lock |

**Nameservers**

| Action | Note |
| --- | --- |
| ✅ See the nameservers | OpusDNS reads the nameservers in each sync. |
| ✅ Change the nameservers | OpusDNS changes the nameservers through the Realtime Register API. |

**Contacts**

| Action | Note |
| --- | --- |
| ✅ See the contacts | OpusDNS reads the contacts in each sync. |
| ↗️ Change the registrant | OpusDNS can't change the registrant at Realtime Register. Change it at Realtime Register. |
| ↗️ Change the other contacts | OpusDNS can't change the other contacts at Realtime Register. Change them at Realtime Register. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
| ↗️ Remove a contact role | OpusDNS can't remove a contact from a connected domain. Remove it at Realtime Register. Not every TLD allows it. See the [TLD Knowledge Base](/tld-knowledge-base). |
