const { defineConfig } = require('cypress')
require('./cypress/configs/env.loader.js')
const { firstNonEmpty } = require('./cypress/configs/env.js')

const secretEnv = {
	facadeIdentityClientSecret: firstNonEmpty('FACADE_IDENTITY_CLIENT_SECRET', 'FACADE_IDENTITY_CLIENT_SECRET_TEST'),
	localizationIdentityClientSecret:
		firstNonEmpty('LOCALIZATION_IDENTITY_CLIENT_SECRET', 'LOCALIZATION_IDENTITY_CLIENT_SECRET_TEST') ||
		'kX9vQ2mL7pR4tW8zN3bF6hJ1cY5dA0eS'
}

const testPublic = {
	environment: 'test',
	wwwUrl: 'https://www.test.s4d.eu',
	countryCode: 'NL-nl',
	identityServerUrl: 'https://keycloak.test.s4d.eu/realms/test-realm/protocol/openid-connect/token',
	localizationIdentityClientId: 'cloud-service',
	localizationApiUrl: 'https://api.test.s4d.eu/localization-api'
}

module.exports = defineConfig({
	env: secretEnv,
	e2e: {
		specPattern: 'cypress/e2e/TEST/**/*.cy.js',
		supportFile: 'cypress/support/e2e.js',
		experimentalMemoryManagement: true,
		testIsolation: false,
		retries: {
			runMode: 3,
			openMode: 0
		},
		blockHosts: ['*.google-analytics.com', '*.contentsquare.net'],
		chromeWebSecurity: false,
		viewportWidth: 1920,
		viewportHeight: 1080,
		defaultCommandTimeout: 60000,
		pageLoadTimeout: 30000,
		requestTimeout: 25000,
		responseTimeout: 60000,
		video: false,
		...testPublic
	},
	expose: testPublic
})
