const ProductListingPageConst = {
	AddToCartButtonId: productId => `[data-testid="product-${productId}-card-add-btn"]`,
	ProductTitleId: productId => `[data-testid="product-${productId}-card-headline"]`,
	NotificationTextId: '[data-testid="notification-text"]',
	NotificationQueueId: '[data-testid="notification-queue"]',
	ProductCardId: '.card-header'
}
export default ProductListingPageConst
