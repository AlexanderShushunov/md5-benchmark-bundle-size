import { execSync } from 'node:child_process'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { gzipSync } from 'node:zlib'

const variants = [
  'baseline',
  'md5',
  'crypto-js',
  'blueimp-md5',
  'spark-md5',
  'hash-wasm',
  'js-md5',
]

const projectRoot = process.cwd()
const assetDir = path.join(projectRoot, 'dist', 'assets')
const reportDir = path.join(projectRoot, 'reports')
const reportPath = path.join(reportDir, 'bundle-size-report.json')

function buildVariant(variant) {
  execSync('npm run build --silent', {
    cwd: projectRoot,
    env: { ...process.env, HASH_LIB: variant },
    stdio: 'pipe',
  })
}

async function collectSizes() {
  const files = await fs.readdir(assetDir)
  const jsFiles = files.filter((file) => file.endsWith('.js'))

  let rawJsBytes = 0
  let gzipJsBytes = 0

  for (const file of jsFiles) {
    const fullPath = path.join(assetDir, file)
    const content = await fs.readFile(fullPath)
    rawJsBytes += content.byteLength
    gzipJsBytes += gzipSync(content).byteLength
  }

  return { rawJsBytes, gzipJsBytes }
}

function formatDelta(value) {
  const sign = value > 0 ? '+' : ''
  return `${sign}${value}`
}

const results = []

for (const variant of variants) {
  process.stdout.write(`Building ${variant}...\n`)
  buildVariant(variant)
  const sizes = await collectSizes()

  results.push({
    variant,
    ...sizes,
  })
}

const baseline = results.find((entry) => entry.variant === 'baseline')
const withDelta = results.map((entry) => ({
  ...entry,
  additionalRawJsBytes: entry.rawJsBytes - baseline.rawJsBytes,
  additionalGzipJsBytes: entry.gzipJsBytes - baseline.gzipJsBytes,
}))

await fs.mkdir(reportDir, { recursive: true })
await fs.writeFile(reportPath, `${JSON.stringify(withDelta, null, 2)}\n`)

process.stdout.write('\nBundle size report (JS only):\n')
for (const entry of withDelta) {
  process.stdout.write(
    [
      entry.variant.padEnd(12),
      `raw=${entry.rawJsBytes.toString().padStart(6)}B`,
      `gzip=${entry.gzipJsBytes.toString().padStart(6)}B`,
      `deltaRaw=${formatDelta(entry.additionalRawJsBytes).padStart(6)}B`,
      `deltaGzip=${formatDelta(entry.additionalGzipJsBytes).padStart(6)}B`,
    ].join('  ') + '\n',
  )
}

process.stdout.write(`\nSaved: ${path.relative(projectRoot, reportPath)}\n`)
