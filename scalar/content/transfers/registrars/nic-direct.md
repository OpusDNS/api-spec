# Transfer from NIC Direct

To transfer a domain from NIC Direct, [connect](/products/connected-registrars/connect) your NIC Direct account and [request the transfer](/products/connected-registrars/transfer-to-opusdns). Through the API, you connect the account with `registrar` set to `NIC_DIRECT`, using [`POST /v1/connect/registrars`](/api-reference#tag/connect/POST/v1/connect/registrars).

## By transfer pattern

For each TLD, the table shows the steps of a transfer from NIC Direct and who takes each one. OpusDNS takes the ✅ steps if you have connected your NIC Direct account. Otherwise, you take them at NIC Direct.

This page covers every TLD with a page in the [TLD Knowledge Base](/tld-knowledge-base). Search this page for the ending of your domain, such as `.co.uk`. If it isn't listed, search for its last part, such as `.uk`. If neither is listed, it is in the first row.

| Transfer pattern | TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | --- | :---: | :---: | :---: |
| [Unlock, auth code and approval](/transfers/patterns/unlock-auth-code-approval) | Every other TLD, such as [.com](/tld-knowledge-base/gtlds/com), [.net](/tld-knowledge-base/gtlds/net) and [.org](/tld-knowledge-base/gtlds/org) | ↗️ You, at NIC Direct | ✅ OpusDNS | ✅ OpusDNS |
| [Auth code only](/transfers/patterns/auth-code) | [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.cz](/tld-knowledge-base/cctlds/cz), [.de](/tld-knowledge-base/cctlds/de), [.eu](/tld-knowledge-base/cctlds/eu), [.li](/tld-knowledge-base/cctlds/li), [.nl](/tld-knowledge-base/cctlds/nl), [.no](/tld-knowledge-base/cctlds/no), [.pt](/tld-knowledge-base/cctlds/pt), [.si](/tld-knowledge-base/cctlds/si) | ➖ Not needed | ✅ OpusDNS | ➖ Not needed |
| [Unlock, auth code and a waiting period](/transfers/patterns/unlock-auth-code-waiting-period) | [.fr](/tld-knowledge-base/cctlds/fr), [.pm](/tld-knowledge-base/cctlds/pm), [.re](/tld-knowledge-base/cctlds/re), [.tf](/tld-knowledge-base/cctlds/tf), [.wf](/tld-knowledge-base/cctlds/wf), [.yt](/tld-knowledge-base/cctlds/yt) | ↗️ You, at NIC Direct | ✅ OpusDNS | ✅ OpusDNS |
| [Unlock and auth code](/transfers/patterns/unlock-auth-code) | [.ca](/tld-knowledge-base/cctlds/ca), [.gg](/tld-knowledge-base/cctlds/gg), [.je](/tld-knowledge-base/cctlds/je), [.sk](/tld-knowledge-base/cctlds/sk) | ↗️ You, at NIC Direct | ✅ OpusDNS | ➖ Not needed |
| [No auth code, with approval](/transfers/patterns/no-auth-code-approval) | [.co.za](/tld-knowledge-base/cctlds/co.za), [.net.za](/tld-knowledge-base/cctlds/net.za), [.org.za](/tld-knowledge-base/cctlds/org.za), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ Not needed | ➖ Not needed | ✅ OpusDNS |
| [Auth code sent to the holder](/transfers/patterns/holder-auth-code) | [.gr](/tld-knowledge-base/cctlds/gr), [.ro](/tld-knowledge-base/cctlds/ro) | ➖ Not needed | 👤 The holder, from the registry | ➖ Not needed |
| [Unlock and auth code sent to the holder](/transfers/patterns/unlock-holder-auth-code) | [.be](/tld-knowledge-base/cctlds/be) | ↗️ You, at NIC Direct | 👤 The holder, from the registry | ➖ Not needed |
| [Auth code and a waiting period](/transfers/patterns/auth-code-waiting-period) | [.it](/tld-knowledge-base/cctlds/it) | ➖ Not needed | ✅ OpusDNS | ✅ OpusDNS |
| [No auth code, the admin contact approves](/transfers/patterns/no-auth-code-admin-approval) | [.lu](/tld-knowledge-base/cctlds/lu) | ➖ Not needed | ➖ Not needed | 👤 The admin contact, by email |
| [Auth code and approval](/transfers/patterns/auth-code-approval) | [.lv](/tld-knowledge-base/cctlds/lv) | ➖ Not needed | ✅ OpusDNS | ✅ OpusDNS |
| [Auth code and the holder's approval](/transfers/patterns/auth-code-holder-approval) | [.pl](/tld-knowledge-base/cctlds/pl) | ➖ Not needed | ✅ OpusDNS | 👤 The holder, by email |
| [Push to a tag](/transfers/patterns/push) | [.uk](/tld-knowledge-base/cctlds/uk) | ↗️ You, at NIC Direct | ➖ Not needed | ↗️ You, at NIC Direct (push) |

These TLDs differ from their pattern's row:

| Transfer pattern | TLDs | Remove the lock | Get the auth code | Approve or push |
| --- | --- | :---: | :---: | :---: |
| [Auth code only](/transfers/patterns/auth-code) | [.dk](/tld-knowledge-base/cctlds/dk), [.lt](/tld-knowledge-base/cctlds/lt) | ➖ Not needed | ↗️ You, at NIC Direct | ➖ Not needed |
| [Auth code only](/transfers/patterns/auth-code) | [.nu](/tld-knowledge-base/cctlds/nu), [.se](/tld-knowledge-base/cctlds/se) | ➖ Not needed | ↗️ You, at NIC Direct: a new code | ➖ Not needed |

The first row also covers [.co.nl](/tld-knowledge-base/cctlds/co.nl), [.co.no](/tld-knowledge-base/cctlds/co.no), [.com.de](/tld-knowledge-base/cctlds/com.de) and [.com.se](/tld-knowledge-base/cctlds/com.se).

Where *Get the auth code* shows **↗️ You, at NIC Direct: a new code**, an older code may no longer be valid. Ask NIC Direct for a new one.

Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.

Until you transfer a domain, OpusDNS can make some changes to it at NIC Direct. See [What OpusDNS can do at NIC Direct](/products/connected-registrars/registrars#nic-direct).
