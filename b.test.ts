import { test } from '@rstest/core'

test('keeps the worker alive', async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
})
