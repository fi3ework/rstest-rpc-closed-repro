# rstest "[birpc] rpc is closed" repro

Minimal reproduction for an `unhandledRejection: [birpc] rpc is closed, cannot
call "onConsoleLog"` that occurs with `isolate: false` when a `console` call
runs after its test file has finished.

## Run

```bash
npm install
npm test
```

## Expected

All tests pass; no unhandled rejection.

## Actual

`b.test.ts` fails with:

```
unhandledRejection: [birpc] rpc is closed, cannot call "onConsoleLog"
```

The log is actually produced by `a.test.ts` (a `setTimeout` callback that
outlives the file), but the failure is attributed to `b.test.ts` — the file
that happens to be running when the late log fires.
