/**
 * Loads environment variables from .env at project root.
 * Use for local development (Windows/macOS). CI should set vars via Azure DevOps / pipeline.
 * Optional: set CYPRESS_ENV_FILE to path (e.g. .env.rc) to load a specific file.
 */
const path = require('path')

const projectRoot = path.resolve(__dirname, '../..')
const defaultEnvPath = path.join(projectRoot, '.env')

require('dotenv').config({ path: defaultEnvPath })

if (process.env.CYPRESS_ENV_FILE) {
	const customPath = path.isAbsolute(process.env.CYPRESS_ENV_FILE)
		? process.env.CYPRESS_ENV_FILE
		: path.join(projectRoot, process.env.CYPRESS_ENV_FILE)
	require('dotenv').config({ path: customPath, override: true })
}
