const ProductDetailsPageConst = {
	ProductTitleId: '[data-testid="product-title"]',
	ProductTitleStickyBarId: '[data-testid="desktop-sticky-bar-product-title"]',
	ProductSubtitleStickyBarId: '[data-testid="desktop-sticky-bar-product-subtitle"]',
	ProductPriceId: '[data-testid="pdp-price"]',
	ProductAmountId: '[data-testid="counter-amount"]',
	ProductBaseOptionId: optionName => `[data-testid="base-${optionName}-btn"]`,
	ProductSizeOptionId: optionName => `[data-testid="size-${optionName}-selected"]`,
	AddToOrderButtonId: `[data-testid="pdp-btn-buy-content"]`
}
export default ProductDetailsPageConst
