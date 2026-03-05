# MD5 Browser App (Vite)

Simple browser app built with Vite.

The app has:
- One text input for plain text
- One read-only output with MD5 hash

Default build uses `blueimp-md5` because it had the smallest additional bundle size in this project benchmark.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

To build with a specific library:

```bash
HASH_LIB=md5 npm run build
HASH_LIB=crypto-js npm run build
HASH_LIB=blueimp-md5 npm run build
HASH_LIB=spark-md5 npm run build
HASH_LIB=hash-wasm npm run build
HASH_LIB=js-md5 npm run build
```

Also supported:

```bash
HASH_LIB=baseline npm run build
```

`baseline` builds the same UI without importing any MD5 package and is used to measure extra bundle size.

## Measure Bundle Size

Run all builds and generate report:

```bash
npm run measure:bundles
```

Generated file:

- `reports/bundle-size-report.json`

## Bundle Size Comparison (JS only)

Measured on March 5, 2026.

| Library | Total JS (raw) | Total JS (gzip) | Additional vs baseline (raw) | Additional vs baseline (gzip) |
| --- | ---: | ---: | ---: | ---: |
| baseline | 1,681 B | 830 B | +0 B | +0 B |
| blueimp-md5 | 5,626 B | 2,487 B | +3,945 B | +1,657 B |
| md5 | 7,295 B | 3,130 B | +5,614 B | +2,300 B |
| crypto-js | 9,971 B | 3,998 B | +8,290 B | +3,168 B |
| spark-md5 | 10,017 B | 3,400 B | +8,336 B | +2,570 B |
| hash-wasm | 12,027 B | 5,622 B | +10,346 B | +4,792 B |
| js-md5 | 12,708 B | 4,557 B | +11,027 B | +3,727 B |

## Notes

- Comparison is done with identical app UI/logic and only hash implementation swapped at build time.
- Adapters currently use a mix of package imports and focused subpath imports.
- Sizes above are total emitted JavaScript in `dist/assets`.
