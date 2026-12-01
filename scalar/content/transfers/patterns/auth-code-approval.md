# Auth code and approval

You get the auth code from your current registrar. Your current registrar can approve the transfer. Otherwise, the registry completes it after one day. Your current registrar can lock the domain against a transfer only on a notice from the authorities.

![Swimlane in three lanes: your current registrar, the registry and OpusDNS. You get the auth code at your current registrar. OpusDNS requests the transfer at the registry. The transfer is pending at the registry. Your current registrar can approve it. The registry transfers the domain once your current registrar approves it, or after one day. The domain is in your OpusDNS account.](/images/transfer-patterns/auth-code-approval.svg)

## Steps

1. Get the auth code from your current registrar.
2. OpusDNS requests the transfer at the registry with the auth code.
3. Your current registrar can approve the transfer. It can deny it only on a notice from the authorities about the domain. Some registrars ask the domain's holder by email first.
4. Without an answer, the registry completes the transfer after one day.

With a connected account, OpusDNS takes some of these steps for you. Which ones depends on your registrar. Its page shows them: see [Your registrar](/transfers/overview#your-registrar).

## TLD

[.it](/tld-knowledge-base/cctlds/it).

The TLD's page in the TLD Knowledge Base has its transfer rules, such as its transfer lock and how long a transfer takes.

## Registries

Who runs the registry of this TLD:

- [Istituto di Informatica e Telematica (IIT-CNR)](https://www.nic.it): [.it](/tld-knowledge-base/cctlds/it)
