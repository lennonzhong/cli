import { resolve as resolvePath } from 'path'
import conventionalChangelog from 'conventional-changelog'
import { createWriteStream } from 'fs-extra'
import ora from 'ora'

interface ChangelogCommandOptions {
  file?: string
  releaseCount?: number
}

export function changelog({ releaseCount = 0, file = 'CHANGELOG.md' }: ChangelogCommandOptions = {}): Promise<void> {
  const s = ora().start(`Generating changelog`)

  return new Promise((resolve) => {
    conventionalChangelog({
      preset: 'angular',
      releaseCount,
    })
      .pipe(createWriteStream(resolvePath(process.cwd(), file)))
      .on('close', () => {
        s.succeed(`Changelog generated success!`)
        resolve()
      })
  })
}
