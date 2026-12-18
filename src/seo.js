export const origin = 'https://kinoloy.ro'
export const pages = {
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
  bucuresti: ['/bucuresti', 'București post-apocaliptic', 'Cum ar arăta Bucureștiul peste 300 și 1.000 de ani? Explorează 17 locuri într-un atlas vizual imaginar.']
}

export function metadata(section, entry) {
  const [path, name, summary] = pages[section]
  const url = origin + path + (entry ? '/' + entry.id : '')
  const title = entry ? entry.title + ' · Istoria navigației' : name
  const description = entry?.summary || summary
  const schema = {
    '@context': 'https://schema.org',
    '@type': entry ? 'Article' : section === 'hub' ? 'WebSite' : 'CollectionPage',
    name: section === 'hub' ? 'Kino Loy' : title, url, description,
    ...(section === 'hub' && { creator: { '@type': 'Person', name: 'Mirel Axinte' } }),
    ...(entry && { headline: entry.title, image: [entry.media.src, entry.media.photoSrc, entry.media.modelSrc].filter(Boolean).map(src => origin + src) })
  }
  return { title: section === 'hub' ? title : title + ' · Kino Loy', description, url, schema }
}

export function updateMetadata(section, entry) {
  const { title, description, url, schema } = metadata(section, entry)
  document.title = title
  const set = (selector, key, value) => document.querySelector(selector)?.setAttribute(key, value)
  set('meta[name=description]', 'content', description)
  set('link[rel=canonical]', 'href', url)
  for (const [key, value] of Object.entries({ title, description, url, type: entry ? 'article' : 'website' })) {
    set('meta[property="og:' + key + '"]', 'content', value)
  }
  const json = document.querySelector('#page-schema')
  if (json) json.textContent = JSON.stringify(schema)
}
