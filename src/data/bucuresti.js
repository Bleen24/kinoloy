// București post-apocaliptic: locurile de pe hartă.
// Imaginile stau în public/bucuresti/<id>-<epoca>.webp (de ex. casa-poporului-1000.webp).
// Lipsa unei imagini nu strică pagina: apare un panou „imagine în lucru”.

export const eras = [
  { id: 'azi', label: 'Azi', short: 'Azi' },
  { id: '300', label: 'Peste 300 de ani', short: '+300' },
  { id: '1000', label: 'Peste 1000 de ani', short: '+1000' },
];

export const imageFor = (id, era) => `/bucuresti/${id}-${era}.webp`;

export const places = [
  {
    id: 'casa-poporului', name: 'Palatul Parlamentului', alias: 'Casa Poporului',
    coords: [44.4275, 26.0875], built: '1984–1997',
    azi: 'A doua cea mai mare clădire administrativă din lume: 365.000 m² de marmură, beton și candelabre.',
    300: 'Acoperișul a cedat în aripile laterale. Pe terase cresc mesteceni și salcâmi, iar în sălile fără tavan cuibăresc berzele. Bulevardul din față e o pajiște înaltă, pe care pasc cai sălbatici.',
    1000: 'Masa uriașă de zidărie a rezistat mai bine decât orice în oraș: a devenit un deal împădurit, cu stejari și tei, din care ies colonade prăbușite. Pe Dealul Arsenalului vânează lupii.',
    prompt: 'the Palace of the Parliament in Bucharest, Romania, the colossal white neoclassical-socialist palace seen from the end of the wide Union Boulevard (Bulevardul Unirii), with its tiered facade, colonnades and central tower',
  },
  {
    id: 'universitate', name: 'Piața Universității', alias: 'Kilometrul 0 al protestelor',
    coords: [44.4355, 26.1025], built: 'Universitatea 1857–1869',
    azi: 'Intersecția Bulevardului Regina Elisabeta cu Magheru, cu Universitatea, Teatrul Național și Hotelul Intercontinental.',
    300: 'Asfaltul s-a crăpat în dale de iarbă. Hotelul Intercontinental stă încă în picioare, cu ferestrele sparte și iederă până la etajul 10. Mistreții scormonesc prin pasajul subteran inundat.',
    1000: 'Turnul hotelului s-a prăbușit într-o movilă de beton acoperită de mușchi. Din Universitate a rămas fațada cu statui ciuntite, prinsă între rădăcini de platani uriași. Pasajul e acum un iaz cu broaște și stârci.',
    prompt: 'University Square (Piața Universității) in Bucharest, Romania: the ornate 19th-century University of Bucharest building with its statues, the tall modernist InterContinental hotel tower behind it and the wide Regina Elisabeta boulevard intersection',
  },
  {
    id: 'arcul-de-triumf', name: 'Arcul de Triumf', alias: 'Șoseaua Kiseleff',
    coords: [44.4672, 26.0784], built: '1935–1936',
    azi: 'Arcul de granit ridicat pentru eroii Primului Război Mondial, în mijlocul unui sens giratoriu.',
    300: 'Sensul giratoriu a dispărut sub o dumbravă de tei. Basoreliefurile sunt îmbrăcate în viță sălbatică, iar căprioarele trec pe sub arc spre parcurile din nord.',
    1000: 'Arcul stă încă, singur și înclinat, într-o pădure de stejar. Inscripțiile s-au șters, rămășițele de granit sunt acoperite de licheni portocalii, iar o pereche de bufnițe cuibărește în atic.',
    prompt: 'the Arcul de Triumf (Triumphal Arch) in Bucharest, Romania, a granite triumphal arch with sculpted reliefs standing in a roundabout on Kiseleff boulevard, surrounded by trees',
  },
  {
    id: 'ateneul-roman', name: 'Ateneul Român', alias: 'Calea Victoriei',
    coords: [44.4413, 26.0973], built: '1886–1888',
    azi: 'Sala de concerte cu cupolă și portic ionic, simbolul Bucureștiului de dinainte de război.',
    300: 'Cupola s-a înverzit de tot și s-a spart într-o parte. Prin gaura ei cresc doi carpeni spre lumină, iar treptele porticului sunt locul de însorit al șopârlelor. Seara, în sală cântă privighetorile.',
    1000: 'Din Ateneu au rămas coloanele ionice, ca un templu antic într-o poiană. Cupola e o grămadă de pietre acoperite de ferigi. Prin fostul parc din față curge un pârâu.',
    prompt: 'the Romanian Athenaeum (Ateneul Român) in Bucharest, a circular 19th-century concert hall with a large dome and an ionic columned portico, seen from the small park in front of it',
  },
  {
    id: 'gara-de-nord', name: 'Gara de Nord', alias: 'Piața Gării de Nord',
    coords: [44.4467, 26.0743], built: '1868–1872',
    azi: 'Cea mai mare gară din România: peroane acoperite, zeci de linii, trenuri spre toată țara.',
    300: 'Copertinele de metal au ruginit și s-au prăbușit peste trenurile oprite. Pe linii crește o pădure de mesteceni drepți, aliniați pe terasamente. Vulpile își fac vizuini în vagoane.',
    1000: 'Șinele au putrezit în pământ, dar terasamentele au rămas ca niște diguri lungi și drepte prin pădure: drumurile preferate ale cerbilor. Din clădirea gării se mai văd arcadele de la intrare.',
    prompt: 'the main platform hall of Bucharest North railway station (Gara de Nord), Romania, with long platforms, steel canopies, railway tracks and parked passenger trains',
  },
  {
    id: 'piata-victoriei', name: 'Piața Victoriei', alias: 'Palatul Victoria',
    coords: [44.4521, 26.0858], built: 'Palatul Victoria 1937–1952',
    azi: 'Sediul Guvernului, Muzeul Antipa și cel mai aglomerat sens giratoriu din oraș.',
    300: 'Fântâna din mijloc a devenit o mlaștină cu stuf. Turnurile de birouri din jur au fațadele de sticlă căzute, iar șoimii călători cuibăresc pe ultimele etaje. Muzeul Antipa a fost preluat de animalele reale.',
    1000: 'Piața e o poiană rotundă cu iarbă înaltă, mărginită de movile de moloz pe unde au fost blocurile. Palatul Victoria e o ruină scundă de travertin, năpădită de măceși.',
    prompt: 'Victory Square (Piața Victoriei) in Bucharest, Romania, with the Victoria Palace government building, a large roundabout with fountains and modern glass office towers around it',
  },
  {
    id: 'piata-unirii', name: 'Piața Unirii', alias: 'Fântânile și Dâmbovița',
    coords: [44.4271, 26.1025], built: 'Sistematizată în anii 1980',
    azi: 'Cel mai mare rond din oraș, cu fântânile arteziene și Dâmbovița canalizată pe sub piață.',
    300: 'Dâmbovița a spart canalul de beton și a inundat piața. Fântânile sunt acum un lac cu nuferi, unde pescuiesc cormoranii și vidrele. Blocurile de pe Bulevardul Unirii se oglindesc în apă, goale.',
    1000: 'Râul și-a reluat meandrele vechi și a făcut din fosta piață o luncă cu sălcii bătrâne și bălți. Castorii au construit baraje din bucăți de lemn și fier. Bulevardul e un șir lung de dâmburi împădurite.',
    prompt: 'Union Square (Piața Unirii) in Bucharest, Romania, a vast square with fountains, the Dâmbovița river canal, and long rows of 1980s communist-era apartment blocks lining Union Boulevard',
  },
  {
    id: 'curtea-veche', name: 'Curtea Veche', alias: 'Centrul Vechi',
    coords: [44.4300, 26.1013], built: 'Sec. XV–XVI',
    azi: 'Ruinele palatului domnesc al lui Vlad Țepeș și biserica Buna Vestire, lângă străzile Lipscani.',
    300: 'Locul cel mai vechi al orașului redevine ruină, de data asta alături de tot Centrul Vechi. Pe terasele barurilor cresc cireși sălbatici, iar ulițele sunt tuneluri verzi de salcâm.',
    1000: 'Zidurile de cărămidă ale Curții Vechi au supraviețuit clădirilor moderne din jur, mai fragile. Arheologii unei alte lumi ar găsi aici două straturi de ruine, unul peste altul.',
    prompt: 'the Old Princely Court (Curtea Veche) ruins and the small Orthodox church next to it in the Old Town of Bucharest, Romania, with brick walls, old cobbled streets and 19th-century buildings around',
  },
  {
    id: 'palatul-telefoanelor', name: 'Palatul Telefoanelor', alias: 'Calea Victoriei',
    coords: [44.4378, 26.0975], built: '1931–1933',
    azi: 'Primul „zgârie-nori” al Bucureștiului, în stil Art Deco, înalt de 52 de metri.',
    300: 'Turnul Art Deco s-a încovoiat, dar încă stă. Pe Calea Victoriei crește o alee spontană de plopi, iar în etajele de sus locuiesc colonii de lilieci.',
    1000: 'Din turn a rămas un trunchi de beton înalt de câteva etaje, ca un menhir. Calea Victoriei a devenit o potecă prin pădure, pe care o mai recunoști doar după linia dreaptă a copacilor.',
    prompt: 'the Art Deco Telephone Palace (Palatul Telefoanelor) tower on Calea Victoriei in Bucharest, Romania, a tall 1930s stepped Art Deco building above a historic avenue',
  },
  {
    id: 'cismigiu', name: 'Grădina Cișmigiu', alias: 'Lacul și Rotonda Scriitorilor',
    coords: [44.4377, 26.0905], built: '1847–1860',
    azi: 'Cel mai vechi parc public al orașului, cu lac, bărci și alei umbroase.',
    300: 'Cișmigiul a scăpat de grădinari și a devenit o pădure deasă. Lacul s-a umplut de stuf, iar busturile scriitorilor de pe Rotondă privesc acum doar spre frunze.',
    1000: 'Fostul parc e cea mai bătrână pădure din oraș, cu stejari de trei oameni în cerc. Bălțile lacului sunt pline de țestoase de baltă, iar urșii coboară toamna după ghinde.',
    prompt: 'Cișmigiu Gardens in Bucharest, Romania, a romantic 19th-century public park with a lake, rowing boats, footbridges, lamp posts and old trees',
  },
  {
    id: 'casa-presei', name: 'Casa Presei Libere', alias: 'Nordul orașului',
    coords: [44.4794, 26.0723], built: '1952–1957',
    azi: 'Zgârie-nori în stil realist-socialist, frate mai mic al Universității Lomonosov din Moscova.',
    300: 'Turnul cu stea de pe vârf s-a rupt, dar silueta stalinistă încă domină pădurea din jur. Din Lacul Herăstrău a ieșit o deltă mică, cu pelicani și egrete.',
    1000: 'Clădirea s-a surpat în trepte, ca un ziggurat acoperit de pădure. De pe ruinele ei se vede o mare de copaci până la Herăstrău, care e acum o mlaștină întinsă.',
    prompt: 'the House of the Free Press (Casa Presei Libere) in Bucharest, Romania, a massive Stalinist socialist-realist tower building with a central spire, with a wide square in front',
  },
  {
    id: 'arena-nationala', name: 'Arena Națională', alias: 'Stadionul din Lia Manoliu',
    coords: [44.4371, 26.1525], built: '2007–2011',
    azi: 'Stadionul național, 55.000 de locuri și un acoperiș culisant.',
    300: 'Acoperișul textil s-a sfâșiat de mult. Gazonul a devenit o poiană cu flori sălbatice, iar pe tribune cresc puieți de mesteacăn. O turmă de zimbri pasc unde se juca finala.',
    1000: 'Din stadion a rămas un inel de beton spart, ca un amfiteatru roman. În mijloc e un iaz rotund, cu sălcii, unde vin să se adape cerbii.',
    prompt: 'the National Arena (Arena Națională) football stadium in Bucharest, Romania, a modern oval stadium with a retractable roof, seen from inside with the pitch and tiered stands',
  },
  {
    id: 'catedrala', name: 'Catedrala Mântuirii Neamului', alias: 'Dealul Arsenalului',
    coords: [44.4252, 26.0786], built: '2010–azi',
    azi: 'Cea mai înaltă biserică ortodoxă din lume, 127 de metri, cu turle aurite, în spatele Parlamentului.',
    300: 'Turlele și-au pierdut aurul și s-au înverzit de patină. Pe zidurile ei uriașe cresc salcâmi agățați de cornișe, iar în clopotniță trăiesc ciorile.',
    1000: 'Cupola centrală s-a prăbușit înăuntru. Ruina, înconjurată de pădure, seamănă cu o catedrală gotică uitată din Europa de după ciumă.',
    prompt: 'the People\'s Salvation Cathedral (Catedrala Mântuirii Neamului) in Bucharest, Romania, a huge new Orthodox cathedral with golden domes and tall bell tower, standing on a hill behind the Palace of the Parliament',
  },
  {
    id: 'palatul-cec', name: 'Palatul CEC', alias: 'Calea Victoriei',
    coords: [44.4316, 26.0965], built: '1897–1900',
    azi: 'Palatul eclectic al Casei de Depuneri, cu cupolă de sticlă și metal, la capătul Căii Victoriei.',
    300: 'Cupola de sticlă s-a spart, iar sala de ghișee a devenit o seră sălbatică, cu smochini scăpați din apartamentele vecine. Dâmbovița mișună de castori la doi pași.',
    1000: 'Din palat a rămas soclul de piatră și portalul, acoperite de viță și iederă. Prin arcada intrării trece o potecă de mistreți spre râu.',
    prompt: 'the CEC Palace (Palatul CEC) in Bucharest, Romania, an ornate eclectic Beaux-Arts palace with a glass-and-metal dome and an arched entrance, on Calea Victoriei',
  },
  {
    id: 'delta-vacaresti', name: 'Delta Văcărești', alias: 'Unde a început deja',
    coords: [44.4008, 26.1302], built: 'Lac abandonat în 1989',
    azi: 'Un lac de acumulare abandonat, pe care natura l-a recucerit singură în 30 de ani: azi e parc natural, cu peste 100 de specii de păsări.',
    300: 'Delta s-a lățit peste cartierele din jur. Blocurile din Berceni și Văcărești stau cu picioarele în apă, ca niște stânci în mijlocul unei mlaștini cu stuf.',
    1000: 'Aici a început totul. Văcăreștiul a devenit centrul unei delte urbane întinse până la Dâmbovița, cu pelicani, lebede și cormorani. Blocurile sunt doar insule de moloz.',
    prompt: 'the Văcărești Nature Park ("Delta Văcărești") in Bucharest, Romania, a wild urban wetland of reeds and ponds enclosed by a concrete dam, with communist-era apartment blocks on the horizon',
  },
];
