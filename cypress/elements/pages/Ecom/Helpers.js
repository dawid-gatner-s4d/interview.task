import CookieBanner from './CookieBanner'
import { Header } from './Header'
import Basket from './Basket'
import ProductListingPage from './ProductListingPage'
import commonTestData from '../../../fixtures/testData/Common/TestData'
import Utils from '../../helpers/utils'

export default class Helpers {
	constructor() {
		this.cookieBanner = new CookieBanner()
		this.header = new Header()
		this.basket = new Basket()
		this.productListingPage = new ProductListingPage()
	}

	/**
	 * Initialize application with cookie acceptance
	 */
	initializeApp(url = Cypress.config('wwwUrl')) {
		cy.visit(url)
		this.cookieBanner.pressAcceptCookieBanner()
		return this
	}

	/**
	 * Open a product from a PLP category. Confirms the category URL, then opens the product
	 * with the listing control that leads to PDP: add to cart or the product image.
	 * @param openWith 'addToCart' | 'image'
	 */
	openProductFromCategory({ categoryName, categoryEndpoint, product, openWith }) {
		cy.log(`Opening product ${product.Id} from category ${categoryName} via ${openWith}`)
		if (!categoryEndpoint) {
			throw new Error('openProductFromCategory: categoryEndpoint is required')
		}
		const openActions = {
			addToCart: () => this.productListingPage.pressAddToCartButton(product.Id),
			image: () => this.productListingPage.pressProductImg(product.Id)
		}
		const openAction = openActions[openWith]
		if (!openAction) {
			throw new Error(`openProductFromCategory: unsupported openWith "${openWith}"`)
		}
		this.header.pressCategory(categoryName)
		Utils.validateCurrentUrl(categoryEndpoint)
		openAction()
		return this
	}

	/**
	 * Basket tail after adding a product: not empty, title, one row and price.
	 */
	validateConfiguredProductInBasket({ productTitle, price, rows = 1 }) {
		cy.log(`Validating configured product in basket: ${productTitle}`)
		this.basket.validateIfBasketIsEmpty(false).validateIfProductAddedToBasket(productTitle)
		this.basket
			.validateNumberOfProductRowsInBasket(rows)
			.validateProductPriceInBasket(price, commonTestData.CurrencySymbol)
		return this
	}
}
