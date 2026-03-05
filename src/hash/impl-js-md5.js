import md5 from 'js-md5'

export const ready = Promise.resolve()

export function hashText(text) {
  return md5(text)
}
