import { release } from '@changba-compnent-v3/cli'
import { runTaskQueue } from './build.mjs'

await release({ task: runTaskQueue })
