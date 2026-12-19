import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { build, createServer } from 'vite'
import { origin } from '../src/seo.js'

const define = { __BUILD_ID__: JSON.stringify(Date.now().toString(36)) }
const { output } = await build({ define, build: { manifest: true } })
const manifest = JSON.parse(output.find(asset => asset.fileName === '.vite/manifest.json').source)

function styles(component) {
  const files = new Set()
  function collect(key) {
    const chunk = manifest[key]
    if (!chunk || key === 'index.html') return
    for (const dep of chunk.imports || []) collect(dep)
    for (const file of chunk.css || []) files.add(file)
  }
  collect('src/components/' + component + '.jsx')
  return [...files].map(file => h('link', { rel: 'stylesheet', href: '/' + file }))
}

const template = await readFile('dist/index.html', 'utf8')
const urls = []
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

async function emit({ metadata, alternatePaths, pages }, locale, section, body, entry) {
  const paths = alternatePaths(section, entry)
  const { title, description, url, schema, openGraph } = metadata(section, entry)
  const head = [
    ...Object.entries(paths).map(([lang, path]) => h('link', { rel: 'alternate', hrefLang: lang, href: origin + path })),
    h('title', null, title),
    h('meta', { name: 'description', content: description }),
    h('link', { rel: 'canonical', href: url }),
    ...Object.entries(openGraph)
      .map(([key, content]) => h('meta', { property: 'og:' + key, content })),
    h('meta', { name: 'twitter:card', content: 'summary_large_image' })
  ].map(node => renderToStaticMarkup(node)).join('\n    ')
  const json = JSON.stringify(schema).replaceAll('<', '\\u003c')
  const css = styles(pages[section][3]).map(node => renderToStaticMarkup(node)).join('\n    ')
  const html = template.replace('<html lang="ro"', '<html lang="' + locale + '"')
    .replace('href="/" hreflang="ro"', 'href="' + paths.ro + '" hreflang="ro"')
    .replace('href="/en" hreflang="en"', 'href="' + paths.en + '" hreflang="en"')
    .replace('</head>', css + '\n  </head>').replace('<title>Kino Loy</title>', () =>
    head + '\n    <script id="page-schema" type="application/ld+json">' + json + '</script>')
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>')
  const path = new URL(url).pathname
  await mkdir('dist' + path.slice(0, path.lastIndexOf('/')), { recursive: true })
  await writeFile('dist' + (path === '/' ? '/index' : path) + '.html', html)
  const images = schema.image || []
  urls.push('  <url><loc>' + escape(url) + '</loc>' + images.map(src =>
    '<image:image><image:loc>' + escape(src) + '</image:loc></image:image>').join('') + '</url>')
}

// Render the history components using the same build ID as the browser bundle.
for (const locale of ['ro', 'en']) {
  const server = await createServer({
    define: { ...define, __LANGUAGE__: JSON.stringify(locale) },
    cacheDir: 'node_modules/.vite-prerender',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    appType: 'custom'
  })
  try {
    const seo = await server.ssrLoadModule('/src/seo.js')
    const { pages } = seo
    for (const [section, [, name, summary, component]] of Object.entries(pages)) {
      const module = component && await server.ssrLoadModule('/src/components/' + component + '.jsx')
      const body = module ? h(module.default, { theme: 'dark' }) :
        h('main', null, h('a', { href: pages.hub[0] }, 'Kino Loy'), h('h1', null, name), h('p', null, summary))
      await emit(seo, locale, section, renderToStaticMarkup(body))
      if (section === 'sea') {
        for (const entry of module.landmarks) {
          if (!/^[a-z0-9-]+$/.test(entry.id)) throw Error('Invalid landmark ID ' + entry.id)
          await emit(seo, locale, section, renderToStaticMarkup(h(module.Landmark, { entry })), entry)
        }
      }
    }
  } finally {
    await server.close()
  }
}
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...urls, '</urlset>'
].join('\n'))
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n')
console.log('Generated ' + urls.length + ' pages and sitemap')
