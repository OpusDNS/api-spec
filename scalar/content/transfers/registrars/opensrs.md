# Transfer from OpenSRS

To transfer a domain from OpenSRS, [connect](/products/connected-registrars/connect) your OpenSRS account and [request the transfer](/products/connected-registrars/transfer-to-opusdns). Through the API, you connect the account with `registrar` set to `OPENSRS`, using [`POST /v1/connect/registrars`](/api-reference#tag/connect/POST/v1/connect/registrars).

## By transfer pattern

For each TLD, the table shows the steps of a transfer from OpenSRS and who takes each one.

Search this page for the ending of your domain, such as `.co.uk`. If it isn't listed, search for its last part, such as `.uk`. If neither is listed, it is in the first row.

| Transfer pattern | TLDs | Remove the lock | Get the auth code | Approve |
| --- | --- | :---: | :---: | :---: |
| [gTLDs and most ccTLDs](/transfers/patterns/gtlds) | Every other TLD, such as [.com](/tld-knowledge-base/gtlds/com), [.net](/tld-knowledge-base/gtlds/net) and [.org](/tld-knowledge-base/gtlds/org) | ✅ OpusDNS | ✅ OpusDNS | 👤 The holder, optional |
| [Auth code only](/transfers/patterns/auth-code) | [.de](/tld-knowledge-base/cctlds/de), [.li](/tld-knowledge-base/cctlds/li), [.no](/tld-knowledge-base/cctlds/no), [.pt](/tld-knowledge-base/cctlds/pt), [.si](/tld-knowledge-base/cctlds/si) | ➖ Not needed | ✅ OpusDNS | ➖ Not needed |
| [Auth code set by the registry](/transfers/patterns/registry-auth-code) | [.dk](/tld-knowledge-base/cctlds/dk), [.lt](/tld-knowledge-base/cctlds/lt), [.nl](/tld-knowledge-base/cctlds/nl) | ➖ Not needed | ✅ OpusDNS | ➖ Not needed |
| [Unlock and auth code](/transfers/patterns/unlock-auth-code) | [.ca](/tld-knowledge-base/cctlds/ca), .cl, .ee, [.gg](/tld-knowledge-base/cctlds/gg), [.je](/tld-knowledge-base/cctlds/je), [.sk](/tld-knowledge-base/cctlds/sk) | ✅ OpusDNS | ✅ OpusDNS | ➖ Not needed |
| [No auth code, with approval](/transfers/patterns/no-auth-code) | [.co.za](/tld-knowledge-base/cctlds/co.za), [.net.za](/tld-knowledge-base/cctlds/net.za), [.org.za](/tld-knowledge-base/cctlds/org.za), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ Not needed | ➖ Not needed | 👤 The holder, by email |
| [Auth code sent to the holder](/transfers/patterns/holder-auth-code) | [.gr](/tld-knowledge-base/cctlds/gr), [.ro](/tld-knowledge-base/cctlds/ro) | ➖ Not needed | 👤 The holder, from the registry | ➖ Not needed |
| [Unlock and auth code sent to the holder](/transfers/patterns/unlock-holder-auth-code) | [.be](/tld-knowledge-base/cctlds/be) | ✅ OpusDNS | 👤 The holder, from the registry | ➖ Not needed |
| [Auth code and approval](/transfers/patterns/auth-code-approval) | [.it](/tld-knowledge-base/cctlds/it) | ➖ Not needed | ✅ OpusDNS | 👤 The holder, by email |
| [No auth code, the admin contact approves](/transfers/patterns/no-auth-code-admin-approval) | [.lu](/tld-knowledge-base/cctlds/lu) | ➖ Not needed | ➖ Not needed | 👤 The admin contact, by email |
| [Auth code and the holder's approval](/transfers/patterns/auth-code-holder-approval) | [.pl](/tld-knowledge-base/cctlds/pl) | ➖ Not needed | ↗️ You, at OpenSRS | 👤 The holder, by email |
| [Push to a tag](/transfers/patterns/push) | [.uk](/tld-knowledge-base/cctlds/uk) | ✅ OpusDNS | ➖ Not needed | ✅ OpusDNS (push) |

These TLDs differ from their pattern's row:

| Transfer pattern | TLDs | Remove the lock | Get the auth code | Approve |
| --- | --- | :---: | :---: | :---: |
| [gTLDs and most ccTLDs](/transfers/patterns/gtlds) | [.ag](/tld-knowledge-base/cctlds/ag), [.ai](/tld-knowledge-base/cctlds/ai), [.bh](/tld-knowledge-base/cctlds/bh), [.biz.bh](/tld-knowledge-base/cctlds/biz.bh), [.bz](/tld-knowledge-base/cctlds/bz), [.cc](/tld-knowledge-base/cctlds/cc), [.cc.bh](/tld-knowledge-base/cctlds/cc.bh), [.co](/tld-knowledge-base/cctlds/co), [.co.nl](/tld-knowledge-base/cctlds/co.nl), [.co.no](/tld-knowledge-base/cctlds/co.no), [.com.bh](/tld-knowledge-base/cctlds/com.bh), [.com.de](/tld-knowledge-base/cctlds/com.de), [.com.se](/tld-knowledge-base/cctlds/com.se), [.edu.bh](/tld-knowledge-base/cctlds/edu.bh), [.fm](/tld-knowledge-base/cctlds/fm), [.fo](/tld-knowledge-base/cctlds/fo), [.fr](/tld-knowledge-base/cctlds/fr), [.gd](/tld-knowledge-base/cctlds/gd), [.gl](/tld-knowledge-base/cctlds/gl), [.info.bh](/tld-knowledge-base/cctlds/info.bh), [.lc](/tld-knowledge-base/cctlds/lc), [.lv](/tld-knowledge-base/cctlds/lv), [.me](/tld-knowledge-base/cctlds/me), [.me.bh](/tld-knowledge-base/cctlds/me.bh), [.mn](/tld-knowledge-base/cctlds/mn), [.mx](/tld-knowledge-base/cctlds/mx), [.name.bh](/tld-knowledge-base/cctlds/name.bh), [.net.bh](/tld-knowledge-base/cctlds/net.bh), [.org.bh](/tld-knowledge-base/cctlds/org.bh), [.pm](/tld-knowledge-base/cctlds/pm), [.pr](/tld-knowledge-base/cctlds/pr), [.radio.am](/tld-knowledge-base/cctlds/radio.am), [.radio.fm](/tld-knowledge-base/cctlds/radio.fm), [.re](/tld-knowledge-base/cctlds/re), [.sc](/tld-knowledge-base/cctlds/sc), [.tf](/tld-knowledge-base/cctlds/tf), [.to](/tld-knowledge-base/cctlds/to), [.tv](/tld-knowledge-base/cctlds/tv), [.us](/tld-knowledge-base/cctlds/us), [.vc](/tld-knowledge-base/cctlds/vc), [.vg](/tld-knowledge-base/cctlds/vg), [.vu](/tld-knowledge-base/cctlds/vu), [.wf](/tld-knowledge-base/cctlds/wf), [.ws](/tld-knowledge-base/cctlds/ws), [.yt](/tld-knowledge-base/cctlds/yt) | ✅ OpusDNS | ✅ OpusDNS | 👤 The holder, by email |
| [Auth code only](/transfers/patterns/auth-code) | [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch) | ➖ Not needed | ↗️ You, at OpenSRS | ➖ Not needed |
| [Auth code set by the registry](/transfers/patterns/registry-auth-code) | [.nu](/tld-knowledge-base/cctlds/nu), [.se](/tld-knowledge-base/cctlds/se) | ➖ Not needed | ↗️ You, at OpenSRS (a new one) | ➖ Not needed |
| [Auth code set by the registry](/transfers/patterns/registry-auth-code) | [.cz](/tld-knowledge-base/cctlds/cz) | ➖ Not needed | ↗️ You, at OpenSRS | ➖ Not needed |
| [Auth code set by the registry](/transfers/patterns/registry-auth-code) | [.eu](/tld-knowledge-base/cctlds/eu) | ➖ Not needed | 👤 The holder, by email | ➖ Not needed |
| [gTLDs and most ccTLDs](/transfers/patterns/gtlds) | [.io](/tld-knowledge-base/cctlds/io) | ✅ OpusDNS | ↗️ You, at OpenSRS | 👤 The holder, by email |

Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.

.is has no transfer at its registry. See [Transfer to OpusDNS](/transfers/overview#transfer-patterns) for what to do instead.

At [.eu](/tld-knowledge-base/cctlds/eu), OpenSRS sends the auth code only to the domain's holder by email. Request it at OpenSRS.

Until you transfer a domain, OpusDNS can make some changes to it at OpenSRS. See [What OpusDNS can do at OpenSRS](/products/connected-registrars/registrars#opensrs).
