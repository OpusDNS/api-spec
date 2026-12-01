# Unlock, auth code and a waiting period

You get the auth code from your current registrar. Your current registrar can approve the transfer. Otherwise, the registry completes it after eight days.

![Swimlane in three lanes: your current registrar, the registry and OpusDNS. You unlock the domain at your current registrar. You get the auth code at your current registrar. OpusDNS requests the transfer at the registry. The transfer is pending at the registry. Your current registrar can approve it. The registry transfers the domain once your current registrar approves it, or after eight days. The domain is in your OpusDNS account.](/images/transfer-patterns/unlock-auth-code-waiting-period.svg)

## Steps

1. Remove the transfer lock at your current registrar.
2. Get the auth code from your current registrar.
3. OpusDNS requests the transfer at the registry with the auth code.
4. Your current registrar can approve the transfer. If it objects, the registry completes the transfer after 22 days instead. Some registrars ask the domain's holder by email first.
5. Without an answer, the registry completes the transfer after eight days.

With a connected account, OpusDNS takes some of these steps for you. Which ones depends on your registrar. Its page shows them: see [Your registrar](/transfers/overview#your-registrar).

## TLDs

[.fr](/tld-knowledge-base/cctlds/fr), [.pm](/tld-knowledge-base/cctlds/pm), [.re](/tld-knowledge-base/cctlds/re), [.tf](/tld-knowledge-base/cctlds/tf), [.wf](/tld-knowledge-base/cctlds/wf), [.yt](/tld-knowledge-base/cctlds/yt).

Each TLD's page in the TLD Knowledge Base has its transfer rules, such as its transfer lock and how long a transfer takes.

## Registries

Who runs the registries of these TLDs:

- [AFNIC (Association Française pour le Nommage Internet en Coopération)](https://www.afnic.fr): [.fr](/tld-knowledge-base/cctlds/fr), [.pm](/tld-knowledge-base/cctlds/pm), [.re](/tld-knowledge-base/cctlds/re), [.tf](/tld-knowledge-base/cctlds/tf), [.wf](/tld-knowledge-base/cctlds/wf) and 1 more
