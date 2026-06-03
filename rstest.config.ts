import { defineConfig } from '@rstest/core'

export default defineConfig({
  // Share a single worker across files so file A's channel is closed
  // while file B is still running.
  isolate: false,
  pool: { maxWorkers: 1 },
})
