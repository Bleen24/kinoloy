import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { origin, alternatePaths, pages } from '../src/seo.js'

const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const urls = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]))
const entries = JSON.parse(await readFile('src/data/repere.json', 'utf8'))
const translations = JSON.parse(await readFile('src/en/repere.json', 'utf8'))
const miniaturePages = {
  stations: { data: JSON.parse(await readFile('src/data/gari.json', 'utf8')), base: '/gari/images/' },
  dioramas: { data: JSON.parse(await readFile('src/data/diorame.json', 'utf8')), base: '/img/diorame/' },
  cats: { data: JSON.parse(await readFile('src/data/pisici.json', 'utf8')), base: '/img/pisici/' }
}

async function check(section, entry) {
  const paths = alternatePaths(section, entry)
  for (const [locale, path] of Object.entries(paths)) {
    const url = origin + path
    assert(urls.has(url), 'Missing sitemap entry ' + url)
    const html = await readFile('dist' + (path === '/' ? '/index' : path) + '.html', 'utf8')
    assert(html.includes('<html lang="' + locale + '"'), path)
    assert(html.includes('rel="canonical" href="' + url + '"'), path)
    const schema = JSON.parse(html.match(/id="page-schema" type="application\/ld\+json">([^<]+)</)[1])
    assert.equal(schema.url, url)
    assert.equal(schema.inLanguage, locale)
    if (miniaturePages[section]) {
      const { data, base } = miniaturePages[section]
      const cover = origin + base + data.section.hero.src.split('/').pop()
      assert.deepEqual(schema.image, [cover])
      const sources = new Set()
      for (const { id, media } of data.items) {
        assert(html.includes('id="' + id + '"'), id)
        sources.add(media.src)
        if (media.originalSrc) sources.add(media.originalSrc)
      }
      for (const source of sources) {
        const src = base + source.split('/').pop()
        assert(html.includes('src="' + src + '"'), src)
        const image = await readFile('dist' + src)
        assert.equal(image.toString('ascii', 8, 12), 'WEBP', src)
      }
    }
    if (!entry) {
      const preview = ['dioramas', 'cats', 'world-history'].includes(section) ? schema.image[0] : origin + '/og/' + section + '.jpg'
      assert(html.includes('property="og:image" content="' + preview + '"'), path)
    }
    for (const [lang, dest] of Object.entries(paths)) {
      assert(html.toLowerCase().includes('hreflang="' + lang + '" href="' + origin + dest + '"'), path)
      assert(html.includes('href="' + dest + '" hreflang="' + lang + '"'), path)
    }
    if (section === 'hub') {
      assert(html.includes('Mirel Axinte'), path)
      for (const key of Object.keys(pages)) {
        if (key !== 'hub') assert(html.includes('href="' + alternatePaths(key)[locale] + '"'), key)
      }
    }
    if (entry) {
      assert.equal(schema.headline, locale === 'en' ? translations[entry.title] : entry.title)
      const images = [entry.media.src, entry.media.photoSrc, entry.media.modelSrc].filter(Boolean)
      assert.deepEqual(schema.image, images.map(src => origin + src))
    }
  }
}

for (const section of Object.keys(pages)) await check(section)
for (const entry of entries) await check('sea', entry)
assert.equal(urls.size, 2 * (Object.keys(pages).length + entries.length))
console.log('Verified ' + urls.size + ' pages in Romanian and English')
