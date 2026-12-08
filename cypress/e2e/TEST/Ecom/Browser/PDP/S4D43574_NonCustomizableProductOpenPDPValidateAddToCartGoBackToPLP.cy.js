import Helpers from '../../../../../elements/pages/Ecom/Helpers'
import ProductDetailsPage from '../../../../../elements/pages/Ecom/ProductDetailsPage'
import ProductListingPage from '../../../../../elements/pages/Ecom/ProductListingPage'
import Basket from '../../../../../elements/pages/Ecom/Basket'
import { Header } from '../../../../../elements/pages/Ecom/Header'
import commonTestData from '../../../../../fixtures/testData/Common/TestData'
import { testDataPLP } from '../../../../../fixtures/testData/Ecom/PLPTestData'
import { testDataPDP } from '../../../../../fixtures/testData/Ecom/PDPTestData'
import { testDataTranslations } from '../../../../../fixtures/testData/Ecom/TranslationsTestData'

describe('[Desktop][PDP]', () => {
	const helpers = new Helpers()
	const productDetails = new ProductDetailsPage()
	const header = new Header()
	const productListing = new ProductListingPage()
	const basket = new Basket()

	it(`[S4D-43574] Non customizable product, open PDP, validate, add to cart and go back to PLP`, () => {
		helpers.initializeApp().openProductFromCategory({
			categoryName: testDataPLP.Categories.CategoryPizza,
			categoryEndpoint: testDataPLP.Endpoints.Pizzas,
			product: commonTestData.Products.NotEditablePizza,
			openWith: 'image'
		})
		productDetails
			.validateProductTitle('TA_NotEditablePizza')
			.validateProductAmount(1)
			.validateProductPrice(10.11, '€')
			.validateProductBaseSelected(testDataPDP.SubTypeBase(1))
			.validateProductSizeSelected(testDataPDP.TAPizzaCrustOptionSize(1))
			.pressAddToOrderButton()
		productListing.validateNotification(
			true,
			testDataTranslations.Alerts.EN.ItemAddedAlert(commonTestData.Products.NotEditablePizza.Title)
		)
		header.pressNewBasketInHeader()
		helpers.validateConfiguredProductInBasket({
			productTitle: commonTestData.Products.NotEditablePizza.Title,
			price: commonTestData.Products.EditablePizza.PriceDefualtDeliveryOption1
		})
	})

	it(`[S4D-43575] Remove non customizable product from basket`, () => {
		basket
			.decreaseProductQuantityInReceipt(1, commonTestData.Products.NotEditablePizza.Id)
			.validateIfBasketIsEmpty(true)
	})
})
