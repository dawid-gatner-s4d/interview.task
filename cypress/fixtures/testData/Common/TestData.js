const commonTestData = {
	CurrencySymbol: '€',
	Products: {
		EditablePizza: {
			Id: '1000700',
			Title: 'TA_EditablePizza',
			PriceDefualtDeliveryOption1: 10.11
		},
		NotEditablePizza: {
			Id: '1000600',
			Title: 'TA_NotEditablePizza',
			PriceDefualtDeliveryOption1: 10.11
		},
		TA_DAG_Pizza: {
			Id: 1002640,
			Title: 'TA_DAG_Pizza',
			PriceCrustOptionWithDefaultAndAlternativeBound_SubType_1_Delivery: 18.5
		},
		BoundProduct_1: {
			Id: 1000300,
			Title: 'TA_BoundProduct_1',
			Description: 'TA_BoundProduct_1 0.05 Eu TA_VAT_High',
			PriceBoundOption1_Delivery: 0.1
		}
	},
	ProductCategories: {
		TA_BoundCategory_1Name: 'TA_BoundCategory_1'
	}
}

export default commonTestData
