import Helpers from '../../../../../elements/pages/Ecom/Helpers'
import SearchPage from '../../../../../elements/pages/Ecom/SearchPage'
import { Header } from '../../../../../elements/pages/Ecom/Header'
import { testDataSearch } from '../../../../../fixtures/testData/Ecom/SearchTestData'
import { testDataTranslations } from '../../../../../fixtures/testData/Ecom/TranslationsTestData'

describe('[Desktop][Search]', () => {
	const helpers = new Helpers()
	const search = new SearchPage()
	const header = new Header()

	it.only(`[S4D-74944] Search no results`, () => {
		cy.clearLocalStorage()
		helpers.initializeApp()
		header.pressSearchBarInHeader()
		search
			.validateSearchIsOpen()
			.typeSearchQuery(testDataSearch.Queries.NoResults)
			.validateNoResults(
				testDataTranslations.Search.EN.NoResultsTitle,
				testDataTranslations.Search.EN.NoResultsDescription
			)
			.validateSectionTitle(testDataTranslations.Search.EN.PopularTitle)
			.validatePopularSearches(testDataSearch.PopularSearches)
			.pressPopularSearch(testDataSearch.PopularSearches[0])
			.validateSuggestionsAreVisible(testDataSearch.MaxSuggestions)
			.validateSuggestionHighlight(testDataSearch.PopularSearches[0])
	})

	it(`Search exact product name`, () => {
		cy.clearLocalStorage()
		helpers.initializeApp()
		header.pressSearchBarInHeader()
		search
			.validateSearchIsOpen()
			.typeSearchQuery(testDataSearch.Queries.ExactEditablePizza)
			.validateSuggestionsAreVisible(1)
	})
})
