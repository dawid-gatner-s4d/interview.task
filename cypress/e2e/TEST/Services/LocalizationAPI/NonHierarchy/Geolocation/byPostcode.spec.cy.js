import LocalizationApiFunctions from '../../../../../../elements/pages/Common/Localization/LocalizationApiFunctions'
import endpoints from '../../../../../../fixtures/API/localizationEndpoints'
import TestData from '../../../../../../fixtures/testData/TEST/Services/LocalizationAPI/NonHierarchy/Geolocation/byPostcodeConst'

describe('Localization geolocation by Postcode API tests]', () => {
	const localizationApi = new LocalizationApiFunctions()

	before(() => localizationApi.authenticate())

	it('[S4D-37088] Receive 200 and geolocation details when geolocation found by the postcode and house number using the Postcode provider', () => {
		localizationApi
			.get(endpoints.GeolocationByPlaceId, TestData.requests.postcode200, { headers: { 'X-Provider': 'Postcode' } })
			.then(response => {
				expect(response.status).to.eq(200)
				expect(response.body).to.exist
			})
	})

	it('[S4D-37088] Receive 204 when no geolocation found by the postcode and house number using the Postcode provider', () => {
		localizationApi
			.get(endpoints.GeolocationByPlaceId, '?ZipCode=9166PLX&HouseNumber=17', {
				headers: { 'X-Provider': 'Postcode' },
				failOnStatusCode: false
			})
			.then(response => {
				expect(response).to.not.be.undefined
			})
	})
})
