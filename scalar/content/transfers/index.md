# Transfer to OpusDNS

Transferring a domain from another registrar to OpusDNS takes a few steps at that registrar, at the registry and at OpusDNS.

## How a gTLD transfer works

![Swimlane in three lanes: your current registrar, the registry and OpusDNS. You unlock the domain at your current registrar. You get the auth code at your current registrar. OpusDNS requests the transfer at the registry. The transfer is pending at the registry. Your current registrar approves or denies it, within five days at gTLDs. The registry transfers the domain. The domain is in your OpusDNS account.](/images/transfer-patterns/unlock-auth-code-approval.svg)

For gTLDs such as [.com](/tld-knowledge-base/gtlds/com), ICANN's [Transfer Policy](https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en) sets the rules. All registrars accredited by ICANN and all gTLD registries must follow it.

- Your current registrar must remove the transfer lock and give you the auth code. Where you can't do both yourself in your account there, it has five calendar days to do so after you ask ([section I.A.5.2](https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en#I.A.5.2)).
- OpusDNS requests the transfer at the registry with the auth code. The registry checks the code.
- Your current registrar must notify the domain's holder of the transfer within 24 hours ([section I.A.3.4](https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en#I.A.3.4)).
- Your current registrar can deny the transfer, but only for the reasons the policy lists ([section I.A.3.7](https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en#I.A.3.7)). Examples are fraud or a registration or transfer in the last 60 days.
- If your current registrar doesn't deny the transfer within five calendar days, the registry completes it. Your current registrar can also approve it earlier.

## ccTLDs

ccTLD registries aren't bound by ICANN's Transfer Policy. Each sets its own rules, so the steps often differ from the ones above. For example:

- At [.de](/tld-knowledge-base/cctlds/de) and [.ch](/tld-knowledge-base/cctlds/ch), there is no transfer lock to remove.
- [.de](/tld-knowledge-base/cctlds/de) and [.se](/tld-knowledge-base/cctlds/se) complete a transfer at once, without an approval.
- At [.lu](/tld-knowledge-base/cctlds/lu), the domain's admin contact approves the transfer through a link the registry emails.
- At [.se](/tld-knowledge-base/cctlds/se) and [.nu](/tld-knowledge-base/cctlds/nu), the registry generates each auth code when your current registrar requests one.
- At [.be](/tld-knowledge-base/cctlds/be), [.gr](/tld-knowledge-base/cctlds/gr) and [.ro](/tld-knowledge-base/cctlds/ro), only the domain's holder (its registrant) gets the auth code, from the registry.
- Until 11 May 2027, a [.uk](/tld-knowledge-base/cctlds/uk) domain is pushed to the new registrar's tag instead of being requested.

The [TLD Knowledge Base](/tld-knowledge-base) describes each TLD's rules, and each registrar's page lists the TLDs whose steps differ.

## Transfer patterns

TLDs with the same steps share a transfer pattern:

- [Unlock, auth code and approval](/transfers/patterns/unlock-auth-code-approval): 486 TLDs
- [Auth code only](/transfers/patterns/auth-code): 14 TLDs
- [Unlock, auth code and a waiting period](/transfers/patterns/unlock-auth-code-waiting-period): 6 TLDs
- [Unlock and auth code](/transfers/patterns/unlock-auth-code): 4 TLDs
- [No auth code, with approval](/transfers/patterns/no-auth-code-approval): 4 TLDs
- [Auth code sent to the holder](/transfers/patterns/holder-auth-code): 2 TLDs
- [Unlock and auth code sent to the holder](/transfers/patterns/unlock-holder-auth-code): 1 TLD
- [Auth code and a waiting period](/transfers/patterns/auth-code-waiting-period): 1 TLD
- [No auth code, the admin contact approves](/transfers/patterns/no-auth-code-admin-approval): 1 TLD
- [Auth code and approval](/transfers/patterns/auth-code-approval): 1 TLD
- [Auth code and the holder's approval](/transfers/patterns/auth-code-holder-approval): 1 TLD
- [Push to a tag](/transfers/patterns/push): 1 TLD

## With a connected account

If you have [connected](/products/connected-registrars/connect) your account at the current registrar, you can usually request the transfer without the auth code. OpusDNS then removes the transfer lock, gets the auth code and approves the transfer at that registrar, where it can. [Transfer a connected domain to OpusDNS](/products/connected-registrars/transfer-to-opusdns) describes each step.

<scalar-callout type="warning">
**Some steps stay with you or the domain's holder.** Where OpusDNS can't take a step at the registrar, you take it there. The <a href="#your-registrar">page for your registrar</a> lists these steps. Read it before you start a transfer.
</scalar-callout>

## Your registrar

Each registrar has its own page in these docs. It shows which steps OpusDNS takes there and at which TLDs they differ. These steps follow the registrar's API documentation. Not every step has been tested with a real domain at every registrar yet. [What OpusDNS can do per registrar](/products/connected-registrars/registrars) shows what OpusDNS can do with your domain there until you transfer it.

- [CentralNic Reseller](/transfers/registrars/centralnic)
- [eNom](/transfers/registrars/enom)
- [InterNetX](/transfers/registrars/internetx)
- [Moniker](/transfers/registrars/moniker)
- [NIC Direct](/transfers/registrars/nic-direct)
- [NICManager](/transfers/registrars/nicmanager)
- [Openprovider](/transfers/registrars/openprovider)
- [OpenSRS](/transfers/registrars/opensrs)
- [PartnerGate](/transfers/registrars/domain-bestellsystem)
- [Realtime Register](/transfers/registrars/realtime-register)
