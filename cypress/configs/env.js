/**
 * Helpers for RC Cypress configs — env var names match Azure DevOps Library group `cypress_variables_rc`.
 * Use firstNonEmpty when ADO uses either suffixed or generic names (e.g. REST_API_KEY vs REST_API_KEY_RC).
 */
require('./env.loader.js')

/**
 * @param {string[]} keys - tried in order
 * @returns {string}
 */
function firstNonEmpty(...keys) {
	for (const k of keys) {
		if (!k) continue
		const v = process.env[k]
		if (v != null && String(v).trim() !== '') return v
	}
	return ''
}

module.exports = { firstNonEmpty }
