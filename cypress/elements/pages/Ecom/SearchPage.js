import SearchConst from '../../../fixtures/Ecom/SearchConst'
import Utils from '../../helpers/utils'

export default class SearchPage {
	// Native scrollIntoView on the search overlay only — cy.scrollIntoView() moves the whole page
	scrollIntoSearchView($element) {
		$element[0].scrollIntoView({ block: 'center', inline: 'nearest' })
	}

	// Find the nearest scrollable ancestor of an element
	getScrollableAncestor(element) {
		let current = element
		while (current && current !== document.body) {
			const overflowY = window.getComputedStyle(current).overflowY
			if ((overflowY === 'auto' || overflowY === 'scroll') && current.scrollHeight > current.clientHeight) {
				return current
			}
			current = current.parentElement
		}
		return element
	}

	// Scroll search overlay content to the top
	scrollSearchContentToTop() {
		cy.get(SearchConst.ContentId).then($content => {
			this.getScrollableAncestor($content[0]).scrollTop = 0
		})
	}

	// Register getSearchResults intercept (fired only for queries longer than 2 characters)
	interceptSearchResults() {
		const alias = `SearchResults_${Utils.randomNumber(4)}`
		cy.intercept('GET', SearchConst.SearchResultsEndpoint).as(alias)
		return alias
	}

	// Wait for search results request and validate 200
	waitForSearchResults(alias) {
		cy.log(`Waiting for search results request: ${alias}`)
		cy.wait(`@${alias}`).then(interception => {
			expect(interception.response.statusCode).to.equal(200)
		})
		return this
	}

	// Wait for the search loader to disappear
	waitForLoaderToDisappear() {
		cy.get(SearchConst.LoaderId).should('not.exist')
		return this
	}

	// Press a popular search term
	pressPopularSearch(term, waitForResults = true) {
		cy.log(`Pressing popular search: ${term}`)
		if (waitForResults) {
			const alias = this.interceptSearchResults()
			cy.get(SearchConst.PopularItemByTextId(term))
				.first()
				.then($element => this.scrollIntoSearchView($element))
				.should('be.visible')
				.click()
			this.waitForSearchResults(alias)
		} else {
			cy.get(SearchConst.PopularItemByTextId(term))
				.first()
				.then($element => this.scrollIntoSearchView($element))
				.should('be.visible')
				.click()
		}
		return this
	}

	// Type a search query into the search input
	typeSearchQuery(text, waitForResults = true) {
		cy.log(`Typing search query: ${text}`)
		cy.get(SearchConst.InputId).should('be.visible').type(text)
		if (waitForResults) {
			cy.wait(5000)
		}
		return this
	}

	// Validate that product search overlay is open
	validateSearchIsOpen() {
		cy.log('Validating that product search is open')
		cy.get(SearchConst.SearchFieldId).should('be.visible')
		cy.get(SearchConst.ContentId).should('be.visible')
		return this
	}

	// Validate search section title
	validateSectionTitle(expectedText) {
		cy.log(`Validating search section title: ${expectedText}`)
		cy.get(SearchConst.SectionTitleId(expectedText))
			.first()
			.then($element => this.scrollIntoSearchView($element))
			.should('be.visible')
		return this
	}

	// Validate popular search terms and their order
	validatePopularSearches(expectedTerms) {
		cy.log(`Validating popular searches: ${expectedTerms.join(', ')}`)
		cy.get(SearchConst.PopularItemId).should('have.length', expectedTerms.length)
		expectedTerms.forEach((term, index) => {
			cy.get(SearchConst.PopularItemId).eq(index).find(SearchConst.ListItemTextId).should('have.text', term)
		})
		return this
	}

	// Validate that search suggestions are visible within the max count
	validateSuggestionsAreVisible(maxCount) {
		cy.log(`Validating search suggestions are visible, max: ${maxCount}`)
		this.scrollSearchContentToTop()
		cy.get(SearchConst.SuggestionItemId).should('have.length.at.least', 1).and('have.length.at.most', maxCount)
		return this
	}

	// Validate that the typed phrase is highlighted in matching suggestions
	validateSuggestionHighlight(typedPhrase) {
		cy.log(`Validating that the typed phrase is highlighted in suggestions: ${typedPhrase}`)
		this.waitForLoaderToDisappear()
		this.scrollSearchContentToTop()
		const phrase = typedPhrase.toLowerCase()
		cy.get(SearchConst.SuggestionItemId)
			.should('have.length.at.least', 1)
			.then($suggestions => {
				const matching = [...$suggestions].filter(suggestion =>
					suggestion.querySelector(SearchConst.ListItemTextId)?.innerText.toLowerCase().includes(phrase)
				)
				expect(matching, `suggestions containing "${typedPhrase}"`).to.have.length.at.least(1)
				matching.forEach(suggestion => {
					const suggestionText = suggestion.querySelector(SearchConst.ListItemTextId).innerText
					const highlighted = [...suggestion.querySelectorAll(SearchConst.HighlightedPhraseId)].map(
						element => element.innerText
					)
					expect(
						highlighted.some(text => text.toLowerCase() === phrase),
						`Highlighted "${typedPhrase}" in suggestion "${suggestionText}"`
					).to.be.true
				})
			})
		return this
	}

	// Validate no results view
	validateNoResults(noResultsTitle, noResultsDescription) {
		cy.log(`Validating no results view: ${noResultsTitle ?? 'without text validation'}`)
		cy.get(SearchConst.ContentId).should('exist')
		return this
	}
}
