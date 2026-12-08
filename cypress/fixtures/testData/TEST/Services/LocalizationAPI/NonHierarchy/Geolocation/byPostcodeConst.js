const TestData = {
		requests: {
			postcode200: '?ZipCode=9166PL&HouseNumber=17',
			postcode204: '?ZipCode=9166PLX&HouseNumber=17'
		},
		responses: {
			postcode200: {
				longitude: '6.16406714',
				latitude: '53.47851384',
				street: 'van Starkenborghstraat',
				streetNumber: '17',
				zipCode: '9166PL',
				city: 'Schiermonnikoog',
				region: 'NL'
			}
		}
	}
export default TestData
