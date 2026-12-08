const testTranslations = {
	test: {
		Alerts: {
			EN: {
				ItemAddedAlert: itemName => `${itemName} has been added to the basket!`
			}
		},
		Search: {
			EN: {
				PopularTitle: 'Popular searches',
				NoResultsTitle: 'Product not found.',
				NoResultsDescription: 'Try searching something else!'
			}
		}
	}
}

testTranslations['nyp-nl'] = {
	...testTranslations.test,
	Alerts: {
		EN: {
			ItemAddedAlert: itemName => `${itemName} is toegevoegd aan bestelling`
		}
	}
}

const testDataEnvVarResolved = testTranslations[Cypress.config('environment')]

export { testDataEnvVarResolved as testDataTranslations }
