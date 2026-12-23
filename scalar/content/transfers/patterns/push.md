# Transfer .uk to OpusDNS

Your current registrar pushes the domain to OpusDNS's registrar tag. There is no auth code and no approval. Remove the transfer lock at your current registrar first.

<scalar-callout type="info">
<a href="/tld-knowledge-base/cctlds/uk">.uk</a>: From 11 May 2027, Nominet replaces the push with an auth code. Your current registrar then gives you a Transfer Authorisation Code, valid for 14 days. With it, an unlocked domain transfers at once. See <a href="https://registrars.nominet.uk/registry/dot-uk/faq/">Nominet's FAQ</a>.
</scalar-callout>

![Swimlane in three lanes: your current registrar, the registry and OpusDNS. You unlock the domain at your current registrar. OpusDNS records the transfer. Your current registrar pushes the domain to OpusDNS's tag. The registry transfers the domain. The domain is in your OpusDNS account.](/images/transfer-patterns/push.svg)

## Steps

1. Remove the transfer lock at your current registrar.
2. OpusDNS records the transfer.
3. Your current registrar pushes the domain to OpusDNS's registrar tag, `OPUSDNS`.
4. The registry transfers the domain to OpusDNS.

With a connected account, OpusDNS takes some of these steps for you. Which ones depends on your registrar. Its page shows them: see [Your registrar](/transfers/overview#your-registrar).

## TLD

[.uk](/tld-knowledge-base/cctlds/uk).

The TLD's page in the TLD Knowledge Base has its transfer rules, such as its transfer lock and how long a transfer takes.

## Registry

Who runs the registry of this TLD:

- [Nominet UK](https://www.nominet.uk): [.uk](/tld-knowledge-base/cctlds/uk)
