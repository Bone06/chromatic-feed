import './runtime-check.js'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { verifyActiveFeedFiles } from './feed-files.js'
import { getFeedHealth, parseMaxAgeSeconds } from './health.js'
import { createSourceTasks } from './source-tasks.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const feedPath = process.env.PRODUCTION_FEED_PATH ||
  '/srv/chromium-build-sources/chromium/versions.json'
const maxAgeSeconds = parseMaxAgeSeconds(process.env.FEED_MAX_AGE_SECONDS)
const feed = await verifyActiveFeedFiles({
  feedPath,
  publicKeyPath: resolve(root, 'keys', 'feed-public-key.json')
})
const expectedSourceIds = createSourceTasks(feed.generatedAt).map(task => task.sourceId)
const health = getFeedHealth({ feed, maxAgeSeconds, expectedSourceIds })

console.log(
  `${health.status === 'healthy' ? 'Healthy' : 'Degraded'} signed feed: ${feed.builds.length} builds, ` +
  `generated ${health.generatedAt}, age ${health.ageSeconds} seconds.`
)
for (const warning of health.warnings) console.warn(warning)
