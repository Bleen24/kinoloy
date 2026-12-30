import { language } from './i18n.js'
export const origin = 'https://kinoloy.ro'
export const stationCover = '/gari/images/gara-predeal.webp'
export const dioramaCover = '/img/diorame/giurgiu-centru.webp'
export const miraslauCover = '/miraslau/poze/coperta.jpg'
export const worldHistoryCover = '/istoria-lumii/images/unelte-piatra-foc-400000bc.webp'
const roPages = {
  hub: ['/', 'Kino Loy – Istorie ilustrată, filme și seriale', 'Explorează cronologii ilustrate, hărți interactive, nave și trenuri, universul Star Wars și ghiduri de seriale, episod cu episod.', 'KinoLoyHub'],
  'star-wars': ['/star-wars', 'Star Wars – Holocron', 'Explorează ordinea cronologică a filmelor și serialelor Star Wars, personajele și planetele galaxiei.'],
  series: ['/series', 'Prestige Series – Ghid de seriale', 'Descoperă poveștile și personajele din Mad Men, The Sopranos, The Wire și alte seriale, episod cu episod.'],
  vietnam: ['/vietnam', 'Războiul din Vietnam, 1954–1975', 'Urmărește bătăliile, operațiunile și unitățile militare pe harta interactivă a Indochinei.'],
  sea: ['/navigatie', 'Istoria navigației', 'De la barca solară a lui Khufu la navigația modernă, descoperă nave, instrumente și exploratori în planșe și navomodele.', 'Maritime'],
  pushboats: ['/impingatoare', 'Istoria împingătoarelor fluviale', 'Urmărește evoluția împingătoarelor de pe Mississippi și Dunăre prin fotografii, navomodele și fișe tehnice.', 'Pushboats'],
  battles: ['/batalii-navale', 'Mari bătălii navale', 'Explorează bătălii navale din Antichitate până astăzi cu hărți tactice, reconstituiri și modele ale navelor.', 'Battles'],
  japan: ['/japonia', 'Istoria Japoniei, 1180–1877', 'Urmărește istoria Japoniei de la războiul Genpei la Restaurația Meiji prin planșe, artefacte și cronologii.', 'Japan'],
  romania: ['/romania-miniaturi', 'Istoria României în miniaturi', 'Descoperă bătălii din istoria României reconstituite pe masa de joc cu miniaturi de 15 și 28 mm și reguli DBA și DBM.', 'Romania'],
  trains: ['/trenuri', 'Istoria trenurilor', 'Explorează locomotivele cu abur, trenurile de mare viteză și căile ferate românești în fotografii și machete.', 'Trains'],
  stations: ['/gari', 'Gări în miniatură', 'Descoperă gările din Giurgiu, Ploiești Sud și Predeal în diorame de amurg din 2026. Explorează arhitectura, istoria și trenurile de la peron.', 'Stations'],
  dioramas: ['/diorame', 'Diorame', 'Explorează centrul orașului Giurgiu, Piața Obor și Parcul IOR în diorame la amurg. Mărește fiecare scenă și citește poveștile locurilor din cadru.', 'Dioramas'],
  bucuresti: ['/bucuresti', 'București post-apocaliptic', 'Cum ar arăta Bucureștiul peste 300 și 1.000 de ani? Explorează 17 locuri într-un atlas vizual imaginar.'],
  indoeuropeana: ['/indoeuropeana', 'Rădăcini indo-europene – atlasul cuvintelor', 'Caută un cuvânt în orice limbă, urcă până la rădăcina lui indo-europeană și vezi pe hartă cum a ajuns în sanscrită, greacă, latină, română sau engleză.', 'Indoeuropeana'],
  miraslau: ['/miraslau', 'ESKIRA NAVAL SIMULATION — Mirăslău pe Dunăre', 'Un împingător de 2 × 1200 CP, opt barje și Dunărea dintre Giurgiu și Ruse: Podul Prieteniei, Bazinul Veriga, prezentarea și manualul jocului.', 'Miraslau'],
  'world-history': ['/istoria-lumii', 'Istoria lumii — Fotografie & Dioramă', 'Marile salturi ale civilizației umane, văzute în dublă perspectivă: cadre fotorealiste de documentar 35mm și diorame de muzeu pe soclu de nuc.', 'WorldHistory']
}

const enPages = {
  hub: ['/en', 'Kino Loy – Illustrated history, film and television', 'Explore illustrated timelines, interactive maps, ships, railways, Star Wars and episode guides to classic and contemporary television.', 'KinoLoyHub'],
  'star-wars': ['/en/star-wars', 'Star Wars – Holocron', 'Explore the Star Wars timeline, characters and planets, with films and series in chronological order.'],
  series: ['/en/series', 'Prestige Series – TV episode guides', 'Meet the characters and follow the stories of Mad Men, The Sopranos, The Wire and more, episode by episode.'],
  vietnam: ['/en/vietnam', 'The Vietnam War, 1954–1975', 'Follow the battles, operations and military units on an interactive map of Indochina.'],
  sea: ['/en/history-of-navigation', 'History of Navigation', 'From Khufu’s solar boat to GPS, explore ships, instruments and navigators through illustrations and scale models.', 'Maritime'],
  pushboats: ['/en/river-pushboats', 'History of River Pushboats', 'Explore the evolution of pushboats on the Mississippi and Danube with photographs, scale models and technical drawings.', 'Pushboats'],
  battles: ['/en/naval-battles', 'Great Naval Battles', 'Trace naval battles from antiquity to today with tactical maps, reconstructions and model ships.', 'Battles'],
  japan: ['/en/history-of-japan', 'History of Japan, 1180–1877', 'Explore Japanese history from the Genpei War to the Meiji Restoration in illustrations, artifacts and timelines.', 'Japan'],
  romania: ['/en/romania-in-miniature', 'Romanian History in Miniature', 'Explore Romanian battles recreated on the tabletop using 15 mm and 28 mm miniatures with DBA and DBM rules.', 'Romania'],
  trains: ['/en/history-of-railways', 'History of Railways', 'Discover steam locomotives, high-speed trains and Romanian railways through photographs and scale models.', 'Trains'],
  stations: ['/en/railway-stations', 'Railway stations in miniature', 'Visit Giurgiu, Ploiești Sud and Predeal in miniature at dusk in 2026. Discover the architecture and history of each station and the trains at its platforms.', 'Stations'],
  dioramas: ['/en/dioramas', 'Dioramas', 'Explore the centre of Giurgiu, Obor Market and IOR Park in miniature at dusk. Zoom in on each diorama and read the stories behind its landmarks.', 'Dioramas'],
  bucuresti: ['/en/bucharest', 'Post-apocalyptic Bucharest', 'What might Bucharest look like in 300 or 1,000 years? Explore 17 places in an imaginary visual atlas.'],
  indoeuropeana: ['/en/indo-european-roots', 'Indo-European roots – an atlas of words', 'Look up a word in any language, trace it back to its Indo-European root and see on a map how it reached Sanskrit, Greek, Latin, Romanian or English.', 'Indoeuropeana'],
  miraslau: ['/en/miraslau', 'ESKIRA NAVAL SIMULATION — Mirăslău on the Danube', 'One 2 × 1200 HP pushboat, eight barges and the Danube between Giurgiu and Ruse: Friendship Bridge, Veriga Basin, game overview and manual.', 'Miraslau'],
  'world-history': ['/en/world-history', 'World History — Photograph & Diorama', 'Key milestones of human civilization, seen from a dual perspective: photorealistic 35mm documentary frames and museum dioramas on walnut plinths.', 'WorldHistory']
}

export const pages = language === 'en' ? enPages : roPages
export function alternatePaths(section, entry) {
  const suffix = entry ? '/' + entry.id : ''
  return { ro: roPages[section][0] + suffix, en: enPages[section][0] + suffix }
}

export function sectionFor(pathname) {
  const path = pathname.replace(/\/$/, '') || '/'
  return Object.keys(pages).find(key => path === pages[key][0] ||
    (['sea','series','star-wars','vietnam','bucuresti','indoeuropeana'].includes(key) && path.startsWith(pages[key][0] + '/'))) || 'hub'
}

export function metadata(section, entry) {
  const [path, name, summary] = pages[section]
  const url = origin + path + (entry ? '/' + entry.id : '')
  const title = entry ? entry.title + ' · ' + name : name
  const description = entry?.summary || summary
  const schema = {
    '@context': 'https://schema.org',
    '@type': entry ? 'Article' : section === 'hub' ? 'WebSite' : 'CollectionPage',
    inLanguage: language, name: section === 'hub' ? 'Kino Loy' : title, url, description,
    ...(section === 'hub' && { creator: { '@type': 'Person', name: 'Mirel Axinte' } }),
    ...(section === 'stations' && { image: [origin + stationCover] }),
    ...(section === 'dioramas' && { image: [origin + dioramaCover] }),
    ...(section === 'miraslau' && { image: [origin + miraslauCover] }),
    ...(section === 'world-history' && { image: [origin + worldHistoryCover] }),
    ...(section === 'indoeuropeana' && { image: [origin + '/img/indoeuropeana/cover.webp'] }),
    ...(entry && { headline: entry.title, image: [entry.media.src, entry.media.photoSrc, entry.media.modelSrc].filter(Boolean).map(src => origin + src) })
  }
  const pageTitle = section === 'hub' ? title : title + ' · Kino Loy'
  const entryImage = entry && schema.image[0]
  const wideCover = section === 'dioramas' || section === 'world-history'
  const openGraph = { site_name: 'Kino Loy', locale: language === 'en' ? 'en_US' : 'ro_RO',
    title: pageTitle, description, url, type: entry ? 'article' : 'website',
    image: entryImage || (wideCover ? schema.image[0] : origin + '/og/' + section + '.jpg'),
    ...(!entryImage && (wideCover
      ? { 'image:width': '1600', 'image:height': '900' }
      : { 'image:width': '1200', 'image:height': '630' })) }
  return { title: pageTitle, description, url, schema, openGraph }
}

export function updateMetadata(section, entry) {
  const { title, description, url, schema, openGraph } = metadata(section, entry)
  document.title = title
  const set = (selector, key, value) => document.querySelector(selector)?.setAttribute(key, value)
  set('meta[name=description]', 'content', description)
  set('link[rel=canonical]', 'href', url)
  if (!openGraph['image:width']) document.querySelectorAll('meta[property^="og:image:"]').forEach(tag => tag.remove())
  for (const [key, value] of Object.entries(openGraph)) {
    let tag = document.querySelector('meta[property="og:' + key + '"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('property', 'og:' + key)
      document.head.append(tag)
    }
    tag.setAttribute('content', value)
  }
  for (const [lang, path] of Object.entries(alternatePaths(section, entry))) {
    set('link[hreflang="' + lang + '"]', 'href', origin + path)
    set('.site-language a[hreflang="' + lang + '"]', 'href', path)
  }
  const json = document.querySelector('#page-schema')
  if (json) json.textContent = JSON.stringify(schema)
}
