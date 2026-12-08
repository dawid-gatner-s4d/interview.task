import CookieBannerConst from '../../../fixtures/Ecom/CookieBannerConst'
export default class CookieBanner {
	// Press accept cookies button in new modal
	pressAcceptCookieBanner() {
		cy.log(`Pressing accept cookies button`)
		cy.get(CookieBannerConst.AcceptCookiesButtonId).click()
		return this
	}
}
