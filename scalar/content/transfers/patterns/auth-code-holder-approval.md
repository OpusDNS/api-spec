# Auth code and the holder's approval

You get the auth code from your current registrar. The domain's holder approves the transfer by email. The registry has no transfer lock.

![Swimlane in three lanes: your current registrar, the registry and OpusDNS. You get the auth code at your current registrar. OpusDNS requests the transfer at the registry. The transfer is pending at the registry. The domain's holder approves it by email. The registry transfers the domain. The domain is in your OpusDNS account.](/images/transfer-patterns/auth-code-holder-approval.svg)

## Steps

1. Get the auth code from your current registrar.
2. OpusDNS requests the transfer at the registry with the auth code.
3. The domain's holder approves the transfer through a link the registry emails.

With a connected account, OpusDNS takes some of these steps for you. Which ones depends on your registrar. Its page shows them: see [Your registrar](/transfers/overview#your-registrar).

## TLDs

[.pl](/tld-knowledge-base/cctlds/pl).

Each TLD's page in the TLD Knowledge Base has its transfer rules, such as its transfer lock and how long a transfer takes.

## Registries

Who runs the registries of these TLDs:

- [NASK - Naukowa i Akademicka Siec Komputerowa](https://www.dns.pl): [.pl](/tld-knowledge-base/cctlds/pl)
