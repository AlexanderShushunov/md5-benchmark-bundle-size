import hashWasmMd5Module from 'hash-wasm/dist/md5.umd.min.js'

const md5 = hashWasmMd5Module.md5

export const ready = Promise.resolve()

export function hashText(text) {
  return md5(text)
}
