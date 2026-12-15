/// <reference types="node" />
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

test('deployment preparation preserves static route HTML and its 404 page', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'zaad-static-'))
  try {
    fs.mkdirSync(path.join(root, 'scripts'))
    fs.mkdirSync(path.join(root, 'dist'))
    fs.copyFileSync(path.join(__dirname, '../scripts/prepare-gh-pages-routes.js'), path.join(root, 'scripts/prepare-gh-pages-routes.js'))
    fs.writeFileSync(path.join(root, 'app.json'), JSON.stringify({ expo: { web: { output: 'static' } } }))
    for (const [name, content] of [['index', 'landing'], ['login', 'login page'], ['+not-found', 'not found']]) {
      fs.writeFileSync(path.join(root, `dist/${name}.html`), content)
    }
    execFileSync(process.execPath, [path.join(root, 'scripts/prepare-gh-pages-routes.js')])
    expect(fs.readFileSync(path.join(root, 'dist/login.html'), 'utf8')).toBe('login page')
    expect(fs.existsSync(path.join(root, 'dist/login/index.html'))).toBe(false)
    expect(fs.readFileSync(path.join(root, 'dist/404.html'), 'utf8')).toBe('not found')
    expect(fs.readFileSync(path.join(root, 'dist/_redirects'), 'utf8')).toBe('')
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})
