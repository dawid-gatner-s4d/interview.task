const testDataSearch = {
	test: {
		PopularSearches: ['Pizza', 'Drink', 'Product', 'Topping', 'Sauce'],
		Queries: {
			NoResults: 'zzznotfound',
			ExactEditablePizza: 'TA_EditablePizza'
		},
		MaxSuggestions: 6
	}
}

const testDataEnvVarResolved = testDataSearch[Cypress.config('environment')]

export { testDataEnvVarResolved as testDataSearch }
