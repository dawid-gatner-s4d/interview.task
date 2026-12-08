const testDataPLP = {
	test: {
		Categories: {
			CategoryPizza: 'Pizzas'
		},
		Endpoints: {
			Pizzas: '/menuv2/pizza'
		}
	}
}

testDataPLP['nyp-nl'] = {
	...testDataPLP.test,
	Endpoints: {
		...testDataPLP.test.Endpoints,
		Pizzas: '/bestellen/pizza'
	}
}

const testDataEnvVarResolved = testDataPLP[Cypress.config('environment')]

export { testDataEnvVarResolved as testDataPLP }
