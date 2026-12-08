import ProductDetailsPageConst from '../../../fixtures/Ecom/ProductDetailsPageConst'
import SharedDetailsPage from './SharedDetailsPage'

const detailsPage = new SharedDetailsPage()

export default class ProductDetailsPage {
	// Press add to order button in PDP header
	pressAddToOrderButton(finalStep = true) {
		cy.log(`Clicking at 'Add to order' button in PDP header`)
		cy.intercept('POST', '/Order/*').as('AddProduct')
		cy.get(ProductDetailsPageConst.AddToOrderButtonId)
			.first()
			.scrollIntoView({
				behavior: 'smooth'
			})
			.click({ force: true })
		if (finalStep) {
			cy.wait('@AddProduct')
		}
		return this
	}

	// Validate if product title has expected text
	validateProductTitle(expectedText, activeProduct = true) {
		cy.log(`Checking if product title has text: ${expectedText}`)
		cy.get(ProductDetailsPageConst.ProductTitleId).should('have.text', expectedText)
		if (this.isDesktopView() && activeProduct) {
			cy.get(ProductDetailsPageConst.ProductTitleStickyBarId).then($StickyBarTitle => {
				if ($StickyBarTitle.length > 0 && $StickyBarTitle.is(':visible')) {
					cy.get(ProductDetailsPageConst.ProductTitleStickyBarId)
						.scrollIntoView()
						.should('have.text', expectedText)
				} else {
					cy.get(ProductDetailsPageConst.ProductTitleStickyBarId).should('not.be.visible')
				}
			})
		}
		return this
	}

	// Validate if product price has expected value
	validateProductPrice(expectedValue, expectedCurrencySymbol, delay = 0) {
		cy.log(`Checking if product price has value: ${expectedValue}`)
		cy.wait(delay) // TODO: workaround for now, priceValidator method will be refactored and then wait will be removed
		cy.get(ProductDetailsPageConst.ProductPriceId)
			.first()
			.scrollIntoView()
			.should('be.visible')
			.then($Price => {
				detailsPage.priceValidator($Price, expectedValue, expectedCurrencySymbol)
			})
		cy.scrollTo('bottom')
		cy.get(ProductDetailsPageConst.ProductPriceId).then($StickyBarPrice => {
			if ($StickyBarPrice.length > 1) {
				cy.get(ProductDetailsPageConst.ProductPriceId)
					.last()
					.scrollIntoView({ offset: { top: 50, left: 0 } })
					.then($Price => {
						detailsPage.priceValidator($Price, expectedValue, expectedCurrencySymbol)
					})
			} else {
				cy.scrollTo('top')
				cy.get(ProductDetailsPageConst.ProductSubtitleStickyBarId).should('not.be.visible')
			}
		})
		return this
	}

	// Validate if product amount has expected value
	validateProductAmount(expectedValue) {
		cy.log(`Checking if product amount has value: ${expectedValue}`)
		cy.get(ProductDetailsPageConst.ProductAmountId).first().should('be.visible').and('have.text', expectedValue)
		return this
	}

	// Validate if expected product base is selected
	validateProductBaseSelected(productOptionName) {
		cy.log(`Checking if product base option: ${productOptionName} is selected`)
		cy.get(ProductDetailsPageConst.ProductBaseOptionId(productOptionName)).should('have.class', 'selected')
		return this
	}

	// Validate if expected product size is selected
	validateProductSizeSelected(productOptionName) {
		cy.log(`Checking if product size option: ${productOptionName} is selected`)
		cy.get(ProductDetailsPageConst.ProductSizeOptionId(productOptionName)).should('have.class', 'selected')
		return this
	}

	// Check and return information if test is running for desktop view
	isDesktopView() {
		return Cypress.config('viewportWidth') > '904'
	}
}
