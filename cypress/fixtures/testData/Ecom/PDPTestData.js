const testDataPDP = {
	test: {
		// Product Base option
		SubTypeBase: baseNumber => `tasubtype${baseNumber}`,
		// Product Size option
		TAPizzaCrustOptionSize: sizeNumber => `tapizzacrustoption${sizeNumber}`
	}
}
const testDataEnvVarResolved = testDataPDP[Cypress.config('environment')]

export { testDataEnvVarResolved as testDataPDP }
