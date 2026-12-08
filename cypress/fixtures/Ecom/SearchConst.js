const SearchConst = {
	SearchFieldId: '#product-search',
	ContentId: '#product-search-content',
	InputId: '[data-testid="search-input-product-search"]',
	SectionTitleId: title => `#product-search-content p:contains("${title}")`,
	ListItemTextId: '[data-testid="list-item-main-text"]',
	PopularItemId: '#product-search-content [data-testid="list-item"]:has(.ic-rating-full-24)',
	PopularItemByTextId: term =>
		`#product-search-content [data-testid="list-item"]:has(.ic-rating-full-24):contains("${term}")`,
	SuggestionItemId: '#product-search-content [data-testid="list-item"]:not(:has(.list-item-left-icon))',
	HighlightedPhraseId: '.highlighted',
	NoResultsImageId: '#product-search-content .no-results-image',
	LoaderId: '#product-search-content .loader-type-2-container',
	ProductResultId: '#product-search-content [data-testid="product-list-item"]',
	SearchResultsEndpoint: '**/search/getSearchResults*'
}

export default SearchConst
