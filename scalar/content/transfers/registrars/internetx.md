# Transfer from InterNetX

To transfer a domain from InterNetX, [connect](/products/connected-registrars/connect) your InterNetX account and [request the transfer](/products/connected-registrars/transfer-to-opusdns). Through the API, you connect the account with `registrar` set to `INTERNETX`, using [`POST /v1/connect/registrars`](/api-reference#tag/connect/POST/v1/connect/registrars).

## Steps per TLD

This page covers every TLD with a page in the [TLD Knowledge Base](/tld-knowledge-base). Search this page for the ending of your domain, such as `.co.uk`. If it isn't listed, search for its last part, such as `.uk`. If neither is listed, it is in the first row.

| TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | :---: | :---: | :---: |
| [Every other TLD](/transfers/patterns/unlock-auth-code-approval), such as [.com](/tld-knowledge-base/gtlds/com), [.net](/tld-knowledge-base/gtlds/net) and [.org](/tld-knowledge-base/gtlds/org) | ✅ OpusDNS | ✅ OpusDNS | ✅ OpusDNS |
| [.at, .ch, .cz, .de, .dk, .eu, .li, .lt, .nl, .no, .si](/transfers/patterns/auth-code) | ➖ Not needed | ✅ OpusDNS | ➖ Not needed |
| [.fr, .pm, .re, .tf, .wf, .yt](/transfers/patterns/unlock-auth-code-waiting-period) | ✅ OpusDNS | ✅ OpusDNS | ✅ OpusDNS |
| [.ca, .gg, .je, .sk](/transfers/patterns/unlock-auth-code) | ✅ OpusDNS | ✅ OpusDNS | ➖ Not needed |
| [.co.za, .net.za, .org.za, .web.za](/transfers/patterns/no-auth-code-approval) | ➖ Not needed | ➖ Not needed | ✅ OpusDNS |
| [.gr, .ro](/transfers/patterns/holder-auth-code) | ➖ Not needed | 👤 The holder, from the registry | ➖ Not needed |
| [.be](/transfers/patterns/unlock-holder-auth-code) | ✅ OpusDNS | 👤 The holder, from the registry | ➖ Not needed |
| [.it](/transfers/patterns/auth-code-waiting-period) | ➖ Not needed | ✅ OpusDNS | ✅ OpusDNS |
| [.lu](/transfers/patterns/no-auth-code-admin-approval) | ➖ Not needed | ➖ Not needed | 👤 The admin contact, by email |
| [.lv](/transfers/patterns/auth-code-approval) | ➖ Not needed | ✅ OpusDNS | ✅ OpusDNS |
| [.pl](/transfers/patterns/auth-code-holder-approval) | ➖ Not needed | ✅ OpusDNS | 👤 The holder, by email |
| [.uk](/transfers/patterns/push) | ✅ OpusDNS | ➖ Not needed | ✅ OpusDNS (push) |

At these TLDs, some steps differ:

| TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | :---: | :---: | :---: |
| [.nu, .se](/transfers/patterns/auth-code) | ➖ Not needed | ↗️ You, at InterNetX: a new code | ➖ Not needed |
| [.pt](/transfers/patterns/auth-code) | ➖ Not needed | 👤 The holder, from the registry | ➖ Not needed |

The first row also covers [.co.nl](/tld-knowledge-base/cctlds/co.nl), [.co.no](/tld-knowledge-base/cctlds/co.no), [.com.de](/tld-knowledge-base/cctlds/com.de) and [.com.se](/tld-knowledge-base/cctlds/com.se).

At TLDs with a WHOIS privacy service, InterNetX refuses to remove the lock while privacy is on. Turn it off at InterNetX first.

Where *Get the auth code* shows **↗️ You, at InterNetX: a new code**, an older code may no longer be valid. Ask InterNetX for a new one.

InterNetX hands out no [.pt](/tld-knowledge-base/cctlds/pt) auth code. The holder gets it from the registry.

Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.

Until you transfer a domain, OpusDNS can make some changes to it at InterNetX. See [What OpusDNS can do at InterNetX](/products/connected-registrars/registrars#internetx).
