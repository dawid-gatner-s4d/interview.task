Cypress.on('uncaught:exception', () => {
	return false
})

Cypress.on('test:before:run', () => {
	sessionStorage.clear()
})
