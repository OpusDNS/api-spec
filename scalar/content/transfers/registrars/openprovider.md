# Transfer from Openprovider

To transfer a domain from Openprovider, [connect](/products/connected-registrars/connect) your Openprovider account and [request the transfer](/products/connected-registrars/transfer-to-opusdns). Through the API, you connect the account with `registrar` set to `OPENPROVIDER`, using [`POST /v1/connect/registrars`](/api-reference#tag/connect/POST/v1/connect/registrars).

## Steps per TLD

This page covers every TLD with a page in the [TLD Knowledge Base](/tld-knowledge-base). Search this page for the ending of your domain, such as `.co.uk`. If it isn't listed, search for its last part, such as `.uk`. If neither is listed, it is in the first row.

| TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | :---: | :---: | :---: |
| [Every other TLD](/transfers/patterns/unlock-auth-code-approval), such as [.com](/tld-knowledge-base/gtlds/com), [.net](/tld-knowledge-base/gtlds/net) and [.org](/tld-knowledge-base/gtlds/org) | ✅ OpusDNS | ✅ OpusDNS | ↗️ You, at Openprovider, optional |
| [.at, .ch, .de, .eu, .li, .lt, .nl, .no, .pt, .si](/transfers/patterns/auth-code) | ➖ Not needed | ✅ OpusDNS | ➖ Not needed |
| [.fr, .pm, .re, .tf, .wf, .yt](/transfers/patterns/unlock-auth-code-waiting-period) | ✅ OpusDNS | ✅ OpusDNS | ↗️ You, at Openprovider |
| [.ca, .gg, .je, .sk](/transfers/patterns/unlock-auth-code) | ✅ OpusDNS | ✅ OpusDNS | ➖ Not needed |
| [.co.za, .net.za, .org.za, .web.za](/transfers/patterns/no-auth-code-approval) | ➖ Not needed | ➖ Not needed | 👤 The holder, by email |
| [.gr, .ro](/transfers/patterns/holder-auth-code) | ➖ Not needed | 👤 The holder, from the registry | ➖ Not needed |
| [.be](/transfers/patterns/unlock-holder-auth-code) | ✅ OpusDNS | 👤 The holder, from the registry | ➖ Not needed |
| [.it](/transfers/patterns/auth-code-waiting-period) | ➖ Not needed | ✅ OpusDNS | ↗️ You, at Openprovider |
| [.lu](/transfers/patterns/no-auth-code-admin-approval) | ➖ Not needed | ➖ Not needed | 👤 The admin contact, by email |
| [.lv](/transfers/patterns/auth-code-approval) | ➖ Not needed | ✅ OpusDNS | ↗️ You, at Openprovider |
| [.pl](/transfers/patterns/auth-code-holder-approval) | ➖ Not needed | ✅ OpusDNS | 👤 The holder, by email |
| [.uk](/transfers/patterns/push) | ✅ OpusDNS | ➖ Not needed | ✅ OpusDNS (push) |

At these TLDs, some steps differ:

| TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | :---: | :---: | :---: |
| [.ag, .ai, .bh, .biz.bh, .bz, .cc, .cc.bh, .co, .co.nl, .co.no, .com.bh, .com.de, .com.se, .edu.bh, .fm, .fo, .gd, .gl, .info.bh, .io, .lc, .me, .me.bh, .mn, .mx, .name.bh, .net.bh, .org.bh, .pr, .radio.am, .radio.fm, .sc, .tv, .us, .vc, .vg, .vu, .ws](/transfers/patterns/unlock-auth-code-approval) | ✅ OpusDNS | ✅ OpusDNS | ↗️ You, at Openprovider |
| [.nu, .se](/transfers/patterns/auth-code) | ➖ Not needed | ↗️ You, at Openprovider: a new code | ➖ Not needed |
| [.cz](/transfers/patterns/auth-code) | ➖ Not needed | 👤 The holder, by email | ➖ Not needed |
| [.dk](/transfers/patterns/auth-code) | ➖ Not needed | ↗️ You, at Openprovider | ➖ Not needed |
| [.to](/transfers/patterns/unlock-auth-code-approval) | ✅ OpusDNS | ↗️ You, at Openprovider | ↗️ You, at Openprovider |

Where *Get the auth code* shows **↗️ You, at Openprovider: a new code**, an older code may no longer be valid. Ask Openprovider for a new one.

Where *Get the auth code* shows **👤 The holder, by email**, the auth code goes only to the domain's holder. Request it at Openprovider.

Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.

Where *Approve or push* ends in **, optional**, the approval only speeds the transfer up. Without an answer, a gTLD registry completes it after five days.

Until you transfer a domain, OpusDNS can make some changes to it at Openprovider. See [What OpusDNS can do at Openprovider](/products/connected-registrars/registrars#openprovider).
