const BasketConst = {
	DecreaseProductAmountButton: productId => `.s4d-product-amount-minus[data-product-id="${productId}"]`,
	TotalPriceId: '.s4d-receipt-price',
	EmptyReceiptElementId: '.receipt__empty',
	ReceipItemstWrapperId: '#receipt-items-wrapper',
	ProductPrice: position =>
		`:nth-child(${position}) > .receipt__product-summary > .receipt__product-summary-price`,
	FullPageReceiptCostsSectionElement: name =>
		`.receipt__subtotal-group > * > .receipt__subtotal-label:contains(${name}) span`,
	ExpandableSectionArrow: '.receipt__subtotal-arrow',
	ExpandableBoundSubtotalSection: `.receipt__subtotal-expandable-groups`,
	BoundCategoryNameInExpandableSection: `.receipt__subtotal-expandable-groups .receipt__subtotal-label`,
	BoundCategoryPriceInExpandableSection: `.receipt__subtotal-expandable-groups .receipt__subtotal-value`,
	BoundProductNameInExpandableSection: `.receipt__subtotal-product-name`,
	BoundProductPriceInExpandableSection: `.receipt__subtotal-product-price`,
	BoundProductQuantityInExpandableSection: `.receipt__subtotal-product-quantity`,
	BoundProductDescriptionInExpandableSection: `.receipt__subtotal-product-description`
}
export default BasketConst
