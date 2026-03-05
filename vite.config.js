import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

const supportedLibraries = new Set([
  'baseline',
  'md5',
  'crypto-js',
  'blueimp-md5',
  'spark-md5',
  'hash-wasm',
  'js-md5',
])

const selectedLibrary = process.env.HASH_LIB ?? 'blueimp-md5'

if (!supportedLibraries.has(selectedLibrary)) {
  throw new Error(
    `Unsupported HASH_LIB "${selectedLibrary}". Supported values: ${[
      ...supportedLibraries,
    ].join(', ')}`,
  )
}

const hashImplPath = fileURLToPath(
  new URL(`./src/hash/impl-${selectedLibrary}.js`, import.meta.url),
)

export default defineConfig({
  resolve: {
    alias: {
      '@hash-impl': hashImplPath,
    },
  },
  define: {
    __HASH_LIB_NAME__: JSON.stringify(selectedLibrary),
  },
})
