import ProductListingPageConst from '../../../fixtures/Ecom/ProductListingPageConst'

class ProductListingPage {
	// Press add to cart button on specific product by id
	pressAddToCartButton(productId, scrollBehavior = true) {
		cy.log(`Pressing add to cart button on product with id: ${productId}`)
		cy.get(ProductListingPageConst.AddToCartButtonId(productId)).should('have.length', 1).click({ scrollBehavior })
		return this
	}

	// Press image on specific product by id
	pressProductImg(productId) {
		cy.log(`Pressing product img on product with id: ${productId}`)
		cy.get('.card.product-card').eq(3).find(ProductListingPageConst.ProductCardId).click()
		return this
	}

	// Validate notification element state
	validateNotification(waitForNotificationDisappear = false, expectedText) {
		cy.log(`Checking notification related to action on basket - expected text: ${expectedText}`)
		cy.wait(1000)
		cy.get(ProductListingPageConst.NotificationQueueId)
			.find(ProductListingPageConst.NotificationTextId)
			.should('exist')
			.and('have.text', expectedText)
		if (waitForNotificationDisappear) {
			cy.log(`Waiting for notification to 'auto dissapear' before next action`)
			cy.get(ProductListingPageConst.NotificationQueueId)
				.find(ProductListingPageConst.NotificationTextId, { timeout: 5500 }) // total delay for notification in code is 6 sec
				.should('not.exist')
		}
		return this
	}
}
export default ProductListingPage
