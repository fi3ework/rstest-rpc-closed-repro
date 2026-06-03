import { test } from '@rstest/core'

const log = globalThis.console

test('schedules a console call that outlives the test file', () => {
  setTimeout(() => {
    log.log('late log from a.test.ts')
  }, 200)
})
