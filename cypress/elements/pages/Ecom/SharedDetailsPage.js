import Utils from '../../helpers/utils.js'

const utils = new Utils()

export default class SharedDetailsPage {
	// Helper method to convert price and currency symbol and then validate price and currency symbol
	priceValidator(currentPriceElement, expectedPriceValue, expectedCurrencySymbol) {
		let expectedPriceAsNumberFixed = +expectedPriceValue.toFixed(2)
		let price = Utils.changeCommaSign(Utils.removeCurrencySymbol(currentPriceElement))
		let currencySymbol = utils.removeSpecialChar(Utils.removePrice(currentPriceElement))
		expect(price).to.be.equal(expectedPriceAsNumberFixed)
		expect(currencySymbol).to.be.equal(expectedCurrencySymbol)
		return this
	}
}
