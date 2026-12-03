import { describe, expect, it } from 'vitest'
import { findEntryInHtml } from '../src/node/detect-entry'

describe('findEntryInHtml', () => {
  it('finds the entry in a single-line script tag', () => {
    const html = `<!DOCTYPE html>
<html lang="en">
  <body>
    <div id="app" class="app"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>`
    expect(findEntryInHtml(html)).toBe('./main.ts')
  })

  it('finds the entry when the script tag is formatted over multiple lines', () => {
    const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link
      rel="icon"
      href="favicon.ico" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0" />
    <title>Published</title>
  </head>
  <body>
    <div
      id="app"
      class="app"></div>
    <script
      type="module"
      src="./main.ts"></script>
  </body>
</html>`
    expect(findEntryInHtml(html)).toBe('./main.ts')
  })

  it('finds the entry when src comes before type', () => {
    const html = `<script src="./main.ts" type="module"></script>`
    expect(findEntryInHtml(html)).toBe('./main.ts')
  })

  it('skips scripts that are not modules', () => {
    const html = `<script src="./legacy.js"></script>
<script type="text/javascript" src="./other.js"></script>
<script type="module" src="./main.ts"></script>`
    expect(findEntryInHtml(html)).toBe('./main.ts')
  })

  it('returns undefined when there is no module script', () => {
    expect(findEntryInHtml('<div id="app"></div>')).toBeUndefined()
    expect(findEntryInHtml('<script src="./legacy.js"></script>')).toBeUndefined()
  })

  it('supports an unquoted type attribute', () => {
    const html = `<script type=module src="./main.ts"></script>`
    expect(findEntryInHtml(html)).toBe('./main.ts')
  })
})
