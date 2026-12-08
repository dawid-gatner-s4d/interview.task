class IdentityServerAuth {
	getToken(IdentityServerURL, clientId, clientSecret) {
		return cy
			.request({
				method: 'POST',
				url: IdentityServerURL,
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
					Accept: '*/*',
					'Accept-Encoding': 'gzip, deflate, br'
				},
				body: `client_id=${clientId}&client_secret=${clientSecret}&grant_type=client_credentials`,
				failOnStatusCode: false
			})
			.then(response => {
				return response.body.access_token
			})
	}
}
export default IdentityServerAuth
