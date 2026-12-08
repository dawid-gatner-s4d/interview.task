import Helpers from '../../../../../../elements/pages/Ecom/Helpers'
import Basket from '../../../../../../elements/pages/Ecom/Basket'
import { Header } from '../../../../../../elements/pages/Ecom/Header'
import ProductListingPage from '../../../../../../elements/pages/Ecom/ProductListingPage'
import commonTestData from '../../../../../../fixtures/testData/Common/TestData'
import { testDataPLP } from '../../../../../../fixtures/testData/Ecom/PLPTestData'
import { testDataTranslations } from '../../../../../../fixtures/testData/Ecom/TranslationsTestData'

describe('[Desktop][PDP][Bound product]', () => {
	const helpers = new Helpers()
	const header = new Header()
	const basket = new Basket()
	const productListing = new ProductListingPage()

	it(`[S4D-72537] Add product with option with bound to cart, open basket, check price, remove product from cart, check if bound removed`, () => {
		helpers.initializeApp('https://www.test.s4d.eu')
		header.pressCategory(testDataPLP.Categories.CategoryPizza)
		productListing
			.pressAddToCartButton(commonTestData.Products.TA_DAG_Pizza.Id)
			.validateNotification(
				true,
				testDataTranslations.Alerts.EN.ItemAddedAlert(commonTestData.Products.TA_DAG_Pizza.Title)
			)
		header.pressNewBasketInHeader()
		basket
			.validateIfBasketIsEmpty(false)
			.validateIfProductAddedToBasket(commonTestData.Products.TA_DAG_Pizza.Title)
			.validateProductPriceInBasket(
				commonTestData.Products.TA_DAG_Pizza.PriceCrustOptionWithDefaultAndAlternativeBound_SubType_1_Delivery,
				commonTestData.CurrencySymbol
			)
			.validateBasketSubtotalValue({
				ExpectedValue: commonTestData.Products.BoundProduct_1.PriceBoundOption1_Delivery,
				CostsSubtotalName: commonTestData.ProductCategories.TA_BoundCategory_1Name,
				CurrencySymbol: commonTestData.CurrencySymbol
			})
		cy.get('.s4d-receipt-price').should('be.visible').and('contain', '18,60')
		basket
			.validateBoundCategoryNameInExpandableSection(commonTestData.ProductCategories.TA_BoundCategory_1Name)
			.validateBoundCategoryPriceInExpandableSection(
				commonTestData.Products.BoundProduct_1.PriceBoundOption1_Delivery
			)
			.doExpandBoundSection()
			.validateBoundProductInExpandableSection({
				boundProductName: commonTestData.Products.BoundProduct_1.Title,
				boundProductPrice: commonTestData.Products.BoundProduct_1.PriceBoundOption1_Delivery,
				boundProductQuantity: 1,
				boundProductDescription: commonTestData.Products.BoundProduct_1.Description,
				currencySymbol: commonTestData.CurrencySymbol
			})
			.decreaseProductQuantityInReceipt(1, commonTestData.Products.TA_DAG_Pizza.Id)
			.validateIfBasketIsEmpty(true)
			.validateExpandableBoundSubtotalSectionRemoved()
	})
})
