import BasketConst from '../../../fixtures/Ecom/BasketConst'
import SharedDetailsPage from './SharedDetailsPage'
import Utils from '../../helpers/utils'

const detailsPage = new SharedDetailsPage()
export default class Basket {
	// Decrease product amount in the receipt by provided int value
	decreaseProductQuantityInReceipt(quantity, productId) {
		cy.log(`Decreasing product amount in the receipt by ${quantity}`)
		let random = Utils.randomNumber(4)
		let interceptId1 = `ReceiptPartial_${random}`
		let interceptId2 = `DecreaseReceiptAmount_${random}`
		cy.intercept('POST', '*/_ReceiptPartial').as(interceptId1)
		cy.intercept('POST', '/Order/DecreaseReceiptAmount').as(interceptId2)
		for (let n = quantity; n > 0; n--) {
			cy.get(BasketConst.DecreaseProductAmountButton(productId)).click()
			cy.wait(`@${interceptId2}`)
			cy.wait(`@${interceptId1}`)
		}
		return this
	}

	// Press expand bound section button in basket
	doExpandBoundSection() {
		cy.log('Pressing expand bound section button in basket')
		cy.get(BasketConst.ExpandableSectionArrow).click()
		return this
	}

	//Verify basket subtotal value
	validateBasketSubtotalValue({ ExpectedValue, CostsSubtotalName = 'Subtotal', CurrencySymbol = '€' }) {
		cy.log(`Checking if Order Subtotal Price is: ${ExpectedValue}`)
		cy.get(BasketConst.FullPageReceiptCostsSectionElement(CostsSubtotalName)).as('subtotalValue').scrollIntoView()
		cy.get('@subtotalValue').should('be.visible')
		cy.get('@subtotalValue').then($CurrentSubtotal => {
			detailsPage.priceValidator($CurrentSubtotal, ExpectedValue, CurrencySymbol)
		})
		return this
	}

	//Verify basket Total value
	validateBasketTotalValue(basketValue, expectedCurrencySymbol) {
		cy.log(`Checking if basket Total value is: ${basketValue}`)
		cy.get(BasketConst.TotalPriceId).as('totalPrice')
		cy.get('@totalPrice').scrollIntoView()
		cy.get('@totalPrice').should('be.visible')
		cy.get('@totalPrice').then($Price => {
			detailsPage.priceValidator($Price, basketValue, expectedCurrencySymbol)
		})
		return this
	}

	// Validate if product is added to the basket
	validateIfProductAddedToBasket(productName) {
		cy.log(`Validating if ${productName} is added to the basket`)
		cy.wait(200)
		cy.get(BasketConst.ReceipItemstWrapperId).contains(productName)
		return this
	}

	// Validate how many product rows are in basket
	validateNumberOfProductRowsInBasket(expectedNumberOfRows) {
		cy.log(`Validating if in basket is expected number of product rows: ${expectedNumberOfRows}`)
		cy.wait(200)
		cy.get(BasketConst.ReceipItemstWrapperId).children().should('have.length', expectedNumberOfRows)
		return this
	}

	// Verify if basket is empty by checking 'empty receipt' element
	validateIfBasketIsEmpty(expectToBeEmpty = true) {
		cy.log(`Checking if basket element is in expected state - expect to be empty: '${expectToBeEmpty}'`)
		expectToBeEmpty
			? cy.get(BasketConst.EmptyReceiptElementId).should('be.visible')
			: cy.get(BasketConst.EmptyReceiptElementId).should('not.exist')
		return this
	}

	// Validate product price in virtual basket
	validateProductPriceInBasket(productPrice, expectedCurrencySymbol, productPosition = 1) {
		cy.log(`Validating if product on position ${productPosition} has price ${productPrice} in virtual basket`)
		let currentPrice
		cy.get(BasketConst.ProductPrice(productPosition)).then($Price => {
			currentPrice = $Price
		})
		if (currentPrice) {
			detailsPage.priceValidator(currentPrice, productPrice, expectedCurrencySymbol)
		}
		return this
	}

	// Check bound category name in expandable section
	validateBoundCategoryNameInExpandableSection(boundCategoryName) {
		cy.log(`Checking if bound category name ${boundCategoryName} is correct in expandable section.`)
		cy.get(BasketConst.BoundCategoryNameInExpandableSection)
			.should('be.visible')
			.and('contain.text', boundCategoryName)
		return this
	}

	// Check bound category price in expandable section
	validateBoundCategoryPriceInExpandableSection(boundCategoryPrice, currencySymbol = '€') {
		cy.log(`Checking if bound category price ${boundCategoryPrice} is in expandable section.`)
		cy.get(BasketConst.BoundCategoryPriceInExpandableSection).then($price => {
			detailsPage.priceValidator($price, boundCategoryPrice, currencySymbol)
		})
		return this
	}

	// Validate bound product row in expandable section matched by product name
	validateBoundProductInExpandableSection({
		boundProductName,
		boundProductPrice,
		boundProductQuantity,
		boundProductDescription,
		currencySymbol = '€'
	}) {
		cy.log(`Validating bound product "${boundProductName}" in expandable section`)
		cy.get(BasketConst.ExpandableBoundSubtotalSection)
			.find(BasketConst.BoundProductNameInExpandableSection)
			.filter(`:contains(${boundProductName})`)
			.first()
			.parent()
			.within(() => {
				cy.get(BasketConst.BoundProductNameInExpandableSection).should('contain.text', boundProductName)
				if (boundProductPrice !== undefined) {
					cy.get(BasketConst.BoundProductPriceInExpandableSection).then($price => {
						detailsPage.priceValidator($price, boundProductPrice, currencySymbol)
					})
				}
				if (boundProductQuantity !== undefined) {
					cy.get(BasketConst.BoundProductQuantityInExpandableSection).should(
						'contain.text',
						boundProductQuantity
					)
				}
				if (boundProductDescription !== undefined) {
					cy.get(BasketConst.BoundProductDescriptionInExpandableSection).should(
						'contain.text',
						boundProductDescription
					)
				}
			})
		return this
	}

	// Check if expandable bound section is removed from basket
	validateExpandableBoundSubtotalSectionRemoved() {
		cy.log('Checking if expandable bound subtotal section is removed from basket')
		cy.get(BasketConst.ExpandableBoundSubtotalSection).should('not.exist')
	}
}
