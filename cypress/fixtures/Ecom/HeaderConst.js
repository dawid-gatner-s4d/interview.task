const HeaderConst = {
	BasketsInHeaderId: '[data-testid^="main-bar-navigation-item-ic-shopping-cart"]',
	CategoryNameId: categoryName => `[data-testid="categories-tile-text"]:contains(${categoryName})`,
	SearchBarInHeaderId: '#desktop-header-search'
}
export default HeaderConst
