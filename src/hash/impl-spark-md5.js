import SparkMD5 from 'spark-md5'

export const ready = Promise.resolve()

export function hashText(text) {
  return SparkMD5.hash(text)
}
