import HeaderConst from '../../../fixtures/Ecom/HeaderConst'
export class Header {
	// Press search bar in header
	pressSearchBarInHeader() {
		cy.log('Pressing search bar in header')
		cy.scrollTo('top', { ensureScrollable: false })
		cy.get(HeaderConst.SearchBarInHeaderId).should('be.visible').click({ scrollBehavior: false })
		return this
	}

	// Press at new basket in header
	pressNewBasketInHeader(waitForReceiptDocument = false) {
		cy.log(`Pressing at new basket in header`)
		cy.scrollTo('top')
		cy.intercept('GET', '/receiptpage').as('ReceiptPageDocument')
		cy.get(HeaderConst.BasketsInHeaderId).should('be.visible').click()
		if (waitForReceiptDocument) {
			cy.wait('@ReceiptPageDocument').its('response.statusCode').should('eq', 200)
		}
		return this
	}

	// Press category
	pressCategory(categoryName) {
		cy.log(`Pressing at category: ${categoryName}`)
		cy.get(HeaderConst.CategoryNameId(categoryName)).first().scrollIntoView().click()
		cy.wait(1500) // Added because there is no request and subcategories or products need to be fully loaded
		return this
	}
}
