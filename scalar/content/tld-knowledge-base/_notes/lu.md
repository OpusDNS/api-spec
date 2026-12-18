## Transfer cancellation fee

A `.lu` transfer to OpusDNS that ends without completing is charged a cancellation fee. The fee applies when:

- you cancel the transfer with [`DELETE /v1/domains/{domain_reference}/transfer`](/api-reference#tag/domain/DELETE/v1/domains/{domain_reference}/transfer),
- the administrative contact rejects the transfer, or
- the transfer expires without an answer from the administrative contact.

The amount reserved for the transfer is released in full. The fee is a separate transaction with the `product_type` `cancel_fee` and the action `transfer`, and it is charged once per transfer. A completed transfer does not incur it.

The fee that applies to your organization is returned by [`GET /v1/organizations/{organization_id}/pricing/product-type/{product_type}`](/api-reference#tag/organization/GET/v1/organizations/{organization_id}/pricing/product-type/{product_type}) with the product type `cancel_fee`.
