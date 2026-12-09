# Wi-Fi Password Punchline Sprint

## The punchline

> The Wi-Fi password is taped under the router — which is why the plumber, the babysitter, and the neighbor's kid all stream faster than me.

## How to run

```sh
node main.ts
```

This writes exactly one line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`), then prints the line to stdout.

Zero dependencies, Node 22 TypeScript. Deterministic: no randomness,
no clock, no network.

## The 140-character gate

The entry file must be UTF-8 and 1–140 characters **total, including the
trailing newline**. The punchline above is 138 characters; with the
newline the file is 139 characters. `main.ts` enforces the gate in code
and throws (failing loudly) if the limit would ever be exceeded.
