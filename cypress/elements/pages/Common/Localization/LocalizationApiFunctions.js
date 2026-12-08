import IdentityServerAuth from '../../../helpers/IdentityServerAuth'

let token

export default class LocalizationApiFunctions {
	constructor() {
		this.identityAuth = new IdentityServerAuth()
	}

	authenticate() {
		return cy
			.env(['facadeIdentityClientSecret', 'localizationIdentityClientSecret'])
			.then(({ facadeIdentityClientSecret, localizationIdentityClientSecret }) => {
				if (!facadeIdentityClientSecret) {
					cy.log('No identity client secret available - skipping auth')
					return
				}
				return this.identityAuth
					.getToken(
						Cypress.expose('identityServerUrl'),
						Cypress.expose('localizationIdentityClientId'),
						localizationIdentityClientSecret
					)
					.then(accessToken => {
						token = accessToken
					})
			})
	}

	get(endpoint, query = '', { headers = {}, failOnStatusCode = true } = {}) {
		cy.log(`GET localization: ${endpoint}${query}`)
		// baseUrl resolved lazily at request time (Cypress.expose is not reliably populated at
		// module-load time, when the page object is instantiated).
		return cy.request({
			method: 'GET',
			url: Cypress.expose('localizationApiUrl') + endpoint + query,
			headers: { Authorization: 'Bearer ' + token, ...headers },
			failOnStatusCode
		})
	}
}
