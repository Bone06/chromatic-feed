import { fetchHibbikiRelease } from './adapters/hibbiki-win64.js'
import { fetchGoogleSnapshot, SNAPSHOT_CONFIGS } from './adapters/google-snapshots.js'
import { fetchMacchromeSource, MACCHROME_CONFIGS } from './adapters/macchrome.js'
import { fetchRobRichSource } from './adapters/robrich.js'

export const createSourceTasks = checkedAt => [
  {
    run: () => fetchHibbikiRelease({ checkedAt }),
    sourceId: 'hibbiki-chromium-win64'
  },
  ...MACCHROME_CONFIGS.map(config => ({
    run: () => fetchMacchromeSource(config, { checkedAt }),
    sourceId: config.id
  })),
  ...SNAPSHOT_CONFIGS.map(config => ({
    run: () => fetchGoogleSnapshot(config, { checkedAt }),
    sourceId: config.id
  })),
  {
    run: () => fetchRobRichSource({ checkedAt }),
    sourceId: 'robrich-chromium-clang'
  }
]
