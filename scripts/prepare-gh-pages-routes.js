const fs = require('fs')
const path = require('path')

const distDir = path.join(__dirname, '..', 'dist')
const indexPath = path.join(distDir, 'index.html')
const staticOutput = require('../app.json').expo.web.output === 'static'

const routes = [
  'login',
  'register',
  'reset-password',
  'profile',
  'onboarding',
  'goals',
  'diet',
  'schedule',
  'notifications',
  'family',
  'consultation',
  'privacy',
]

if (!fs.existsSync(indexPath)) {
  throw new Error(`Missing ${indexPath}. Run expo export before preparing GitHub Pages routes.`)
}

const notFoundPath = path.join(distDir, '+not-found.html')
fs.copyFileSync(staticOutput && fs.existsSync(notFoundPath) ? notFoundPath : indexPath, path.join(distDir, '404.html'))
fs.writeFileSync(path.join(distDir, '.nojekyll'), '')
fs.writeFileSync(path.join(distDir, '_redirects'), staticOutput ? '' : '/* /index.html 200\n')

for (const route of routes) {
  if (staticOutput) continue
  const routeDir = path.join(distDir, route)
  fs.mkdirSync(routeDir, { recursive: true })
  fs.copyFileSync(indexPath, path.join(routeDir, 'index.html'))
}

console.log(staticOutput ? 'Preserved Expo static routes and prepared the 404 page.' : `Prepared web SPA routes and Cloudflare Pages fallback: ${routes.join(', ')}`)
