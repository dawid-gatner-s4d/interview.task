class Utils {
	static randomNumber(lenght = 10) {
		let text = ''
		const dict = '0123456789'
		for (let i = 0; i < lenght; i++) {
			text += dict.charAt(Math.floor(Math.random() * dict.length))
		}
		return text
	}

	removeSpecialChar = string => {
		let formattedString = string.replace(/[&\/\\#,+()$~%_.'":*?<>{} ]/g, '').toLowerCase()
		return formattedString
	}

	//Function to remove currency and return only price without currency symbol
	static removeCurrencySymbol(string) {
		let formattedString = string
			.text()
			.replace(/[\$£€+]/g, '')
			.trim()
		return formattedString
	}

	//Function to remove price and return only currency symbol
	static removePrice(string) {
		let formattedString = string
			.text()
			.replace(/[0-9]+,?.[0-9]{2}/g, '')
			.trim()
		return formattedString
	}

	//Function to change comma sign to dot sign
	static changeCommaSign(string) {
		let formattedString = parseFloat(string.trim().replace(',', '.'))
		return formattedString
	}

	// Check current url with delay if needed
	static validateCurrentUrl(endpoint, delay = 1000, configEndpoint = 'wwwUrl') {
		cy.wait(delay)
		cy.log(`Checking if current url is as expected. If no endppoint passed main '/' is expected`)
		cy.url().then(currentUrl => {
			const url = new URL(currentUrl)
			expect(url.origin + url.pathname).to.eq(`${Cypress.config(configEndpoint)}${endpoint ? endpoint : '/'}`)
		})
		return this
	}
}
export default Utils
