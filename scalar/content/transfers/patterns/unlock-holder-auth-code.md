# Unlock and auth code sent to the holder

The registry gives the auth code only to the domain's holder. The transfer needs no approval.

![Swimlane in three lanes: your current registrar, the registry and OpusDNS. You unlock the domain at your current registrar. The domain's holder gets the auth code from the registry. OpusDNS requests the transfer at the registry. The registry transfers the domain without an approval. The domain is in your OpusDNS account.](/images/transfer-patterns/unlock-holder-auth-code.svg)

## Steps

1. Remove the transfer lock at your current registrar.
2. The domain's holder gets the auth code from the registry.
3. OpusDNS requests the transfer at the registry with the auth code.
4. The registry completes the transfer without an approval.

With a connected account, OpusDNS takes some of these steps for you. Which ones depends on your registrar. Its page shows them: see [Your registrar](/transfers/overview#your-registrar).

## TLDs

[.be](/tld-knowledge-base/cctlds/be).

Each TLD's page in the TLD Knowledge Base has its transfer rules, such as its transfer lock and how long a transfer takes.

## Registries

Who runs the registries of these TLDs:

- [DNS Belgium](https://www.dnsbelgium.be): [.be](/tld-knowledge-base/cctlds/be)
