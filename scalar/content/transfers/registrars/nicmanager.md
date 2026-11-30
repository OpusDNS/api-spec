# Transfer from NICManager

To transfer a domain from NICManager, [connect](/products/connected-registrars/connect) your NICManager account and [request the transfer](/products/connected-registrars/transfer-to-opusdns). Through the API, you connect the account with `registrar` set to `NICMANAGER`, using [`POST /v1/connect/registrars`](/api-reference#tag/connect/POST/v1/connect/registrars).

## By transfer pattern

For each TLD, the table shows the steps of a transfer from NICManager and who takes each one.

Search this page for the ending of your domain, such as `.co.uk`. If it isn't listed, search for its last part, such as `.uk`. If neither is listed, it is in the first row.

| Transfer pattern | TLDs | Remove the lock | Get the auth code | Approve |
| --- | --- | :---: | :---: | :---: |
| [gTLDs and most ccTLDs](/transfers/patterns/gtlds) | Every other TLD, such as [.com](/tld-knowledge-base/gtlds/com), [.net](/tld-knowledge-base/gtlds/net) and [.org](/tld-knowledge-base/gtlds/org) | ↗️ You, at NICManager | ↗️ You, at NICManager | ✅ OpusDNS |
| [Auth code only](/transfers/patterns/auth-code) | [.at](/tld-knowledge-base/cctlds/at), [.ch](/tld-knowledge-base/cctlds/ch), [.de](/tld-knowledge-base/cctlds/de), [.li](/tld-knowledge-base/cctlds/li), [.no](/tld-knowledge-base/cctlds/no), [.pt](/tld-knowledge-base/cctlds/pt), [.si](/tld-knowledge-base/cctlds/si) | ➖ Not needed | ↗️ You, at NICManager | ➖ Not needed |
| [Auth code set by the registry](/transfers/patterns/registry-auth-code) | [.cz](/tld-knowledge-base/cctlds/cz), [.dk](/tld-knowledge-base/cctlds/dk), [.eu](/tld-knowledge-base/cctlds/eu), [.lt](/tld-knowledge-base/cctlds/lt), [.nl](/tld-knowledge-base/cctlds/nl) | ➖ Not needed | ↗️ You, at NICManager | ➖ Not needed |
| [Unlock and auth code](/transfers/patterns/unlock-auth-code) | [.ca](/tld-knowledge-base/cctlds/ca), .cl, .ee, [.gg](/tld-knowledge-base/cctlds/gg), [.je](/tld-knowledge-base/cctlds/je), [.sk](/tld-knowledge-base/cctlds/sk) | ↗️ You, at NICManager | ↗️ You, at NICManager | ➖ Not needed |
| [No auth code, with approval](/transfers/patterns/no-auth-code) | [.co.za](/tld-knowledge-base/cctlds/co.za), [.net.za](/tld-knowledge-base/cctlds/net.za), [.org.za](/tld-knowledge-base/cctlds/org.za), [.web.za](/tld-knowledge-base/cctlds/web.za) | ➖ Not needed | ➖ Not needed | ✅ OpusDNS |
| [Auth code sent to the holder](/transfers/patterns/holder-auth-code) | [.gr](/tld-knowledge-base/cctlds/gr), [.ro](/tld-knowledge-base/cctlds/ro) | ➖ Not needed | 👤 The holder, from the registry | ➖ Not needed |
| [Unlock and auth code sent to the holder](/transfers/patterns/unlock-holder-auth-code) | [.be](/tld-knowledge-base/cctlds/be) | ↗️ You, at NICManager | 👤 The holder, from the registry | ➖ Not needed |
| [Auth code and approval](/transfers/patterns/auth-code-approval) | [.it](/tld-knowledge-base/cctlds/it) | ➖ Not needed | ↗️ You, at NICManager | ✅ OpusDNS |
| [No auth code, the admin contact approves](/transfers/patterns/no-auth-code-admin-approval) | [.lu](/tld-knowledge-base/cctlds/lu) | ➖ Not needed | ➖ Not needed | 👤 The admin contact, by email |
| [Auth code and the holder's approval](/transfers/patterns/auth-code-holder-approval) | [.pl](/tld-knowledge-base/cctlds/pl) | ➖ Not needed | ↗️ You, at NICManager | 👤 The holder, by email |
| [Push to a tag](/transfers/patterns/push) | [.uk](/tld-knowledge-base/cctlds/uk) | ↗️ You, at NICManager | ➖ Not needed | ↗️ You, at NICManager (push) |

These TLDs differ from their pattern's row:

| Transfer pattern | TLDs | Remove the lock | Get the auth code | Approve |
| --- | --- | :---: | :---: | :---: |
| [Auth code set by the registry](/transfers/patterns/registry-auth-code) | [.nu](/tld-knowledge-base/cctlds/nu), [.se](/tld-knowledge-base/cctlds/se) | ➖ Not needed | ↗️ You, at NICManager (a new one) | ➖ Not needed |

Where the auth code doesn't come from OpusDNS, send it as `auth_code` in the transfer request.

.is has no transfer at its registry. See [Transfer to OpusDNS](/transfers/overview#transfer-patterns) for what to do instead.

OpusDNS can't see the lock at NICManager, so it doesn't remove it. Remove it at NICManager before you request the transfer.

Until you transfer a domain, OpusDNS can make some changes to it at NICManager. See [What OpusDNS can do at NICManager](/products/connected-registrars/registrars#nicmanager).
