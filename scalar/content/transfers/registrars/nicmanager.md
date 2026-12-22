# Transfer from NICManager

To transfer a domain from NICManager, [connect](/products/connected-registrars/connect) your NICManager account and [request the transfer](/products/connected-registrars/transfer-to-opusdns). Through the API, you connect the account with `registrar` set to `NICMANAGER`, using [`POST /v1/connect/registrars`](/api-reference#tag/connect/POST/v1/connect/registrars).

## Steps per TLD

This page covers every TLD with a page in the [TLD Knowledge Base](/tld-knowledge-base). Search this page for the ending of your domain, such as `.co.uk`. If it isn't listed, search for its last part, such as `.uk`. If neither is listed, it is in the first row.

| TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | :---: | :---: | :---: |
| [Every other TLD](/transfers/patterns/unlock-auth-code-approval), such as [.com](/tld-knowledge-base/gtlds/com), [.net](/tld-knowledge-base/gtlds/net) and [.org](/tld-knowledge-base/gtlds/org) | ↗️ You, at NICManager | ↗️ You, at NICManager | ✅ OpusDNS |
| [.at, .ch, .cz, .de, .dk, .eu, .li, .lt, .nl, .no, .pt, .si](/transfers/patterns/auth-code) | ➖ Not needed | ↗️ You, at NICManager | ➖ Not needed |
| [.fr, .pm, .re, .tf, .wf, .yt](/transfers/patterns/unlock-auth-code-waiting-period) | ↗️ You, at NICManager | ↗️ You, at NICManager | ✅ OpusDNS |
| [.ca, .gg, .je, .sk](/transfers/patterns/unlock-auth-code) | ↗️ You, at NICManager | ↗️ You, at NICManager | ➖ Not needed |
| [.co.za, .net.za, .org.za, .web.za](/transfers/patterns/no-auth-code-approval) | ➖ Not needed | ➖ Not needed | ✅ OpusDNS |
| [.gr, .ro](/transfers/patterns/holder-auth-code) | ➖ Not needed | 👤 The holder, from the registry | ➖ Not needed |
| [.be](/transfers/patterns/unlock-holder-auth-code) | ↗️ You, at NICManager | 👤 The holder, from the registry | ➖ Not needed |
| [.it](/transfers/patterns/auth-code-waiting-period) | ➖ Not needed | ↗️ You, at NICManager | ✅ OpusDNS |
| [.lu](/transfers/patterns/no-auth-code-admin-approval) | ➖ Not needed | ➖ Not needed | 👤 The admin contact, by email |
| [.lv](/transfers/patterns/auth-code-approval) | ➖ Not needed | ↗️ You, at NICManager | ✅ OpusDNS |
| [.pl](/transfers/patterns/auth-code-holder-approval) | ➖ Not needed | ↗️ You, at NICManager | 👤 The holder, by email |
| [.uk](/transfers/patterns/push) | ↗️ You, at NICManager | ➖ Not needed | ↗️ You, at NICManager (push) |

At these TLDs, some steps differ:

| TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | :---: | :---: | :---: |
| [.nu, .se](/transfers/patterns/auth-code) | ➖ Not needed | ↗️ You, at NICManager: a new code | ➖ Not needed |

The first row also covers [.co.nl](/tld-knowledge-base/cctlds/co.nl), [.co.no](/tld-knowledge-base/cctlds/co.no), [.com.de](/tld-knowledge-base/cctlds/com.de) and [.com.se](/tld-knowledge-base/cctlds/com.se).

Where *Get the auth code* shows **↗️ You, at NICManager: a new code**, an older code may no longer be valid. Ask NICManager for a new one.

Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.

Until you transfer a domain, OpusDNS can make some changes to it at NICManager. See [What OpusDNS can do at NICManager](/products/connected-registrars/registrars#nicmanager).
