# Auth code and approval

Your current registrar sets the auth code. Your current registrar can approve or deny the transfer. The registry has no transfer lock.

![Swimlane in three lanes: your current registrar, the registry and OpusDNS. You get the auth code. OpusDNS requests the transfer at the registry. Your current registrar approves or denies it. The registry transfers the domain. The domain is in your OpusDNS account.](/images/transfer-patterns/auth-code-approval.svg)

## Steps

1. Get the auth code from your current registrar.
2. OpusDNS requests the transfer at the registry with the auth code.
3. Your current registrar approves or denies the transfer. Some registrars ask the domain's holder by email.

Which of these steps OpusDNS takes for you depends on your registrar. Its page shows them: see [Your registrar](/transfers/overview#your-registrar).

## TLDs

[.it](/tld-knowledge-base/cctlds/it).

A linked TLD has a page in the TLD Knowledge Base with its transfer rules, such as its transfer lock and how long a transfer takes.

## Registries

The registries of these TLDs:

- [Istituto di Informatica e Telematica (IIT-CNR)](https://www.nic.it): [.it](/tld-knowledge-base/cctlds/it)
