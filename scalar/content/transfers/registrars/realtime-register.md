# Transfer from Realtime Register

To transfer a domain from Realtime Register, [connect](/products/connected-registrars/connect) your Realtime Register account and [request the transfer](/products/connected-registrars/transfer-to-opusdns). Through the API, you connect the account with `registrar` set to `REALTIMEREGISTER`, using [`POST /v1/connect/registrars`](/api-reference#tag/connect/POST/v1/connect/registrars).

## By transfer pattern

For each TLD, the table shows the steps of a transfer from Realtime Register and who takes each one. OpusDNS takes the ✅ steps if you have connected your Realtime Register account. Otherwise, you take them at Realtime Register.

This page covers every TLD with a page in the [TLD Knowledge Base](/tld-knowledge-base). Search this page for the ending of your domain, such as `.co.uk`. If it isn't listed, search for its last part, such as `.uk`. If neither is listed, it is in the first row.

| Transfer pattern | TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | --- | :---: | :---: | :---: |
| [Unlock, auth code and approval](/transfers/patterns/unlock-auth-code-approval) | Every other TLD, such as [.com](/tld-knowledge-base/gtlds/com), [.net](/tld-knowledge-base/gtlds/net) and [.org](/tld-knowledge-base/gtlds/org) | ↗️ You, at Realtime Register | ✅ OpusDNS | ↗️ You, at Realtime Register, optional |
| [Auth code only](/transfers/patterns/auth-code) | [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.cz](/tld-knowledge-base/cctlds/cz), [.li](/tld-knowledge-base/cctlds/li), [.no](/tld-knowledge-base/cctlds/no), [.pt](/tld-knowledge-base/cctlds/pt), [.si](/tld-knowledge-base/cctlds/si) | ➖ Not needed | ✅ OpusDNS | ➖ Not needed |
| [Unlock, auth code and a waiting period](/transfers/patterns/unlock-auth-code-waiting-period) | [.fr](/tld-knowledge-base/cctlds/fr), [.pm](/tld-knowledge-base/cctlds/pm), [.re](/tld-knowledge-base/cctlds/re), [.tf](/tld-knowledge-base/cctlds/tf), [.wf](/tld-knowledge-base/cctlds/wf), [.yt](/tld-knowledge-base/cctlds/yt) | ↗️ You, at Realtime Register | ✅ OpusDNS | ↗️ You, at Realtime Register |
| [Unlock and auth code](/transfers/patterns/unlock-auth-code) | [.ca](/tld-knowledge-base/cctlds/ca), [.gg](/tld-knowledge-base/cctlds/gg), [.je](/tld-knowledge-base/cctlds/je), [.sk](/tld-knowledge-base/cctlds/sk) | ↗️ You, at Realtime Register | ✅ OpusDNS | ➖ Not needed |
| [No auth code, with approval](/transfers/patterns/no-auth-code-approval) | [.co.za](/tld-knowledge-base/cctlds/co.za), [.net.za](/tld-knowledge-base/cctlds/net.za), [.org.za](/tld-knowledge-base/cctlds/org.za), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ Not needed | ➖ Not needed | 👤 The holder, by email |
| [Auth code sent to the holder](/transfers/patterns/holder-auth-code) | [.gr](/tld-knowledge-base/cctlds/gr), [.ro](/tld-knowledge-base/cctlds/ro) | ➖ Not needed | 👤 The holder, from the registry | ➖ Not needed |
| [Unlock and auth code sent to the holder](/transfers/patterns/unlock-holder-auth-code) | [.be](/tld-knowledge-base/cctlds/be) | ↗️ You, at Realtime Register | 👤 The holder, from the registry | ➖ Not needed |
| [Auth code and a waiting period](/transfers/patterns/auth-code-waiting-period) | [.it](/tld-knowledge-base/cctlds/it) | ➖ Not needed | ✅ OpusDNS | ↗️ You, at Realtime Register |
| [No auth code, the admin contact approves](/transfers/patterns/no-auth-code-admin-approval) | [.lu](/tld-knowledge-base/cctlds/lu) | ➖ Not needed | ➖ Not needed | 👤 The admin contact, by email |
| [Auth code and approval](/transfers/patterns/auth-code-approval) | [.lv](/tld-knowledge-base/cctlds/lv) | ➖ Not needed | ✅ OpusDNS | ↗️ You, at Realtime Register |
| [Auth code and the holder's approval](/transfers/patterns/auth-code-holder-approval) | [.pl](/tld-knowledge-base/cctlds/pl) | ➖ Not needed | ✅ OpusDNS | 👤 The holder, by email |
| [Push to a tag](/transfers/patterns/push) | [.uk](/tld-knowledge-base/cctlds/uk) | ↗️ You, at Realtime Register | ➖ Not needed | ✅ OpusDNS (push) |

These TLDs differ from their pattern's row:

| Transfer pattern | TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | --- | :---: | :---: | :---: |
| [Unlock, auth code and approval](/transfers/patterns/unlock-auth-code-approval) | [.ag](/tld-knowledge-base/cctlds/ag), [.ai](/tld-knowledge-base/cctlds/ai), [.bh](/tld-knowledge-base/cctlds/bh), [.biz.bh](/tld-knowledge-base/cctlds/biz.bh), [.bz](/tld-knowledge-base/cctlds/bz), [.cc](/tld-knowledge-base/cctlds/cc), [.cc.bh](/tld-knowledge-base/cctlds/cc.bh), [.co](/tld-knowledge-base/cctlds/co), [.co.nl](/tld-knowledge-base/cctlds/co.nl), [.co.no](/tld-knowledge-base/cctlds/co.no), [.com.bh](/tld-knowledge-base/cctlds/com.bh), [.com.de](/tld-knowledge-base/cctlds/com.de), [.com.se](/tld-knowledge-base/cctlds/com.se), [.edu.bh](/tld-knowledge-base/cctlds/edu.bh), [.fm](/tld-knowledge-base/cctlds/fm), [.fo](/tld-knowledge-base/cctlds/fo), [.gd](/tld-knowledge-base/cctlds/gd), [.gl](/tld-knowledge-base/cctlds/gl), [.info.bh](/tld-knowledge-base/cctlds/info.bh), [.io](/tld-knowledge-base/cctlds/io), [.lc](/tld-knowledge-base/cctlds/lc), [.me](/tld-knowledge-base/cctlds/me), [.me.bh](/tld-knowledge-base/cctlds/me.bh), [.mn](/tld-knowledge-base/cctlds/mn), [.mx](/tld-knowledge-base/cctlds/mx), [.name.bh](/tld-knowledge-base/cctlds/name.bh), [.net.bh](/tld-knowledge-base/cctlds/net.bh), [.org.bh](/tld-knowledge-base/cctlds/org.bh), [.pr](/tld-knowledge-base/cctlds/pr), [.radio.am](/tld-knowledge-base/cctlds/radio.am), [.radio.fm](/tld-knowledge-base/cctlds/radio.fm), [.sc](/tld-knowledge-base/cctlds/sc), [.tv](/tld-knowledge-base/cctlds/tv), [.us](/tld-knowledge-base/cctlds/us), [.vc](/tld-knowledge-base/cctlds/vc), [.vg](/tld-knowledge-base/cctlds/vg), [.vu](/tld-knowledge-base/cctlds/vu), [.ws](/tld-knowledge-base/cctlds/ws) | ↗️ You, at Realtime Register | ✅ OpusDNS | ↗️ You, at Realtime Register |
| [Auth code only](/transfers/patterns/auth-code) | [.de](/tld-knowledge-base/cctlds/de), [.dk](/tld-knowledge-base/cctlds/dk), [.eu](/tld-knowledge-base/cctlds/eu), [.nl](/tld-knowledge-base/cctlds/nl) | ➖ Not needed | ↗️ You, at Realtime Register | ➖ Not needed |
| [Auth code only](/transfers/patterns/auth-code) | [.nu](/tld-knowledge-base/cctlds/nu), [.se](/tld-knowledge-base/cctlds/se) | ➖ Not needed | ↗️ You, at Realtime Register: a new code | ➖ Not needed |
| [Auth code only](/transfers/patterns/auth-code) | [.lt](/tld-knowledge-base/cctlds/lt) | ➖ Not needed | 👤 The holder, from the registry | ➖ Not needed |
| [Unlock, auth code and approval](/transfers/patterns/unlock-auth-code-approval) | [.to](/tld-knowledge-base/cctlds/to) | ↗️ You, at Realtime Register | ↗️ You, at Realtime Register | ↗️ You, at Realtime Register |

Where *Get the auth code* shows **↗️ You, at Realtime Register: a new code**, an older code may no longer be valid. Ask Realtime Register for a new one.

Realtime Register hands out no [.lt](/tld-knowledge-base/cctlds/lt) auth code. The holder gets it from the registry.

Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.

Where *Approve or push* ends in **, optional**, the approval only speeds the transfer up. Without an answer, a gTLD registry completes it after five days.

Until you transfer a domain, OpusDNS can make some changes to it at Realtime Register. See [What OpusDNS can do at Realtime Register](/products/connected-registrars/registrars#realtime-register).
