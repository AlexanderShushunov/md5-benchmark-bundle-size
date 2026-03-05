import './style.css'
import { hashText, ready } from '@hash-impl'

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="container">
    <h1>MD5 Hash Generator</h1>
    <p class="description">
      Type any text and the app prints its MD5 hash.
    </p>
    <p class="library">
      Build target: <code>${__HASH_LIB_NAME__}</code>
    </p>
    <label for="plain-text">Text input</label>
    <textarea
      id="plain-text"
      placeholder="Type text here..."
      autocomplete="off"
      spellcheck="false"
    ></textarea>
    <label for="md5-output">MD5 output</label>
    <textarea
      id="md5-output"
      readonly
      placeholder="MD5 hash will appear here..."
    ></textarea>
  </main>
`

const input = document.querySelector('#plain-text')
const output = document.querySelector('#md5-output')
let inputVersion = 0

const renderHash = async () => {
  const currentVersion = ++inputVersion
  const text = input.value

  if (!text) {
    output.value = ''
    return
  }

  try {
    const digest = await hashText(text)

    if (currentVersion === inputVersion) {
      output.value = digest
    }
  } catch {
    if (currentVersion === inputVersion) {
      output.value = 'Hashing failed'
    }
  }
}

await ready
input.addEventListener('input', renderHash)
