export const CANON_ERAS = [
  {
    id: 'high-republic',
    name: 'The High Republic',
    roSubtitle: 'Epoca de Aur a Republicii și a Ordinului Jedi',
    years: 'c. 500 BBY – 100 BBY',
    color: '#f59e0b',
    descriptionRo:
      'Secole înainte de Saga Skywalker, Republica Galactică se află la apogeul păcii și explorării în Outer Rim, protejată de Cavalerii Jedi ca păstrători ai luminii — însă primele fisuri din umbră încep deja să apară.'
  },
  {
    id: 'fall-of-the-jedi',
    name: 'Fall of the Jedi',
    roSubtitle: 'Amurgul Republicii și Războiul Clonelor',
    years: 'c. 100 BBY – 19 BBY',
    color: '#38bdf8',
    descriptionRo:
      'Corupția din Senat și mașinațiunile secrete ale lui Darth Sidious aruncă galaxia în Războiul Clonelor. Ordinul Jedi este atras într-o capcană militară care culminează cu Ordinul 66 și căderea lui Anakin Skywalker.'
  },
  {
    id: 'reign-of-the-empire',
    name: 'Reign of the Empire',
    roSubtitle: 'Tirania Imperială și Supraviețuitorii',
    years: '19 BBY – 5 BBY',
    color: '#ef4444',
    descriptionRo:
      'Palpatine transformă Republica în primul Imperiu Galactic. Darth Vader și Inchizitorii vânează ultimii Jedi supraviețuitori, în timp ce clonele scoase din uz și primele celule insurgente luptă în umbră.'
  },
  {
    id: 'age-of-rebellion',
    name: 'Age of Rebellion',
    roSubtitle: 'Alianța Rebelă și Războiul Civil Galactic',
    years: '5 BBY – 4 ABY',
    color: '#f97316',
    descriptionRo:
      'De la spionajul clandestin al rețelei lui Luthen Rael și celula Phoenix până la furtul planurilor Stelei Morții pe Scarif și victoria decisivă a lui Luke Skywalker și a Alianței la Endor.'
  },
  {
    id: 'new-republic',
    name: 'The New Republic',
    roSubtitle: 'Reconstrucția Galaxiei, Mandalorienii și Întoarcerea lui Thrawn',
    years: '4 ABY – c. 12 ABY',
    color: '#10b981',
    descriptionRo:
      'După prăbușirea Imperiului la Endor și Jakku, Noua Republică încearcă să mențină ordinea. În Outer Rim, Din Djarin și Grogu reunesc moștenirea Mandaloriană, iar Ahsoka Tano înfruntă întoarcerea Marelui Amiral Thrawn.'
  }
];

export const MEDIA_PRODUCTIONS = [
  {
    id: 'the-acolyte',
    title: 'The Acolyte',
    eraId: 'high-republic',
    type: 'live-action',
    releaseYear: 2024,
    chronologyLabel: '132 BBY',
    yearNumeric: -132,
    isEssential: false,
    priorityRank: 15,
    episodesOrRuntime: '1 sezon (8 episoade)',
    creator: 'Leslye Headland',
    synopsisRo:
      'Cu un secol înainte de nașterea Imperiului, o serie de crime împotriva Maeștrilor Jedi îl determină pe Maestrul Sol să investigheze un mister legat de fostele gemene Osha și Mae și de un utilizator al Părții Întunecate ascuns în umbră.',
    chronologicalContextRo:
      'Cea mai timpurie producție live-action din Canon, plasată la finalul erei The High Republic, cu 100 de ani înainte de The Phantom Menace. Arată primele vulnerabilități instituționale ale Consiliului Jedi și prezența discretă a lui Darth Plagueis.',
    keyEventsRo: [
      'Incidentul de pe Brendok și destrămarea sabatului vrăjitoarelor Forței conduse de Mother Aniseya',
      'Confruntarea sângeroasă de pe Khofar cu misteriosul The Stranger (Qimir)',
      'Sângerarea cristalului kyber de către Osha și mușamalizarea politică din Senat'
    ],
    characterIds: ['yoda'],
    planetIds: ['coruscant']
  },
  {
    id: 'tales-of-the-jedi-dooku',
    title: 'Tales of the Jedi (Arcul Count Dooku)',
    eraId: 'fall-of-the-jedi',
    type: 'animation',
    releaseYear: 2022,
    chronologyLabel: 'c. 68 BBY – 32 BBY',
    yearNumeric: -50,
    isEssential: true,
    priorityRank: 4,
    episodesOrRuntime: 'Episoadele 2, 3 și 4 (Antologie)',
    creator: 'Dave Filoni',
    synopsisRo:
      'Trei episoade esențiale care urmăresc deziluzia treptată a Maestrului Jedi Dooku față de corupția Senatului, relația cu Padawanul său Qui-Gon Jinn și trădarea finală alături de Darth Sidious.',
    chronologicalContextRo:
      'Episoadele 2 și 3 au loc cu decenii înainte de Episode I, iar Episodul 4 („The Sith Lord”) se desfășoară exact în timpul evenimentelor din The Phantom Menace (32 BBY), arătând ștergerea Kamino din Arhivele Jedi și duelul cu Yaddle.',
    keyEventsRo: [
      'Misiunile lui Dooku și tânărul Qui-Gon Jinn în lumile sărăcite de senatori corupți',
      'Ștergerea sistemului Kamino din Arhivele Templului Jedi folosind codul lui Sifo-Dyas',
      'Duelul tragic dintre Dooku și Maestra Yaddle pe Coruscant după moartea lui Qui-Gon'
    ],
    characterIds: ['dooku', 'qui-gon-jinn', 'mace-windu', 'palpatine', 'yoda'],
    planetIds: ['coruscant']
  },
  {
    id: 'phantom-menace',
    title: 'Star Wars: Episode I – The Phantom Menace',
    eraId: 'fall-of-the-jedi',
    type: 'film',
    releaseYear: 1999,
    chronologyLabel: '32 BBY',
    yearNumeric: -32,
    isEssential: true,
    priorityRank: 7,
    episodesOrRuntime: 'Film (136 min)',
    creator: 'George Lucas',
    synopsisRo:
      'Maeștrii Jedi Qui-Gon Jinn și tânărul său Padawan Obi-Wan Kenobi o salvează pe Regina Padmé Amidala de blocada Federației Comerțului asupra planetei Naboo și îl descoperă pe Tatooine pe Anakin Skywalker, un copil cu un potențial nemaiîntâlnit în Forță.',
    chronologicalContextRo:
      'Punctul de pornire al Sagăi Skywalker. Marchează revenirea deschisă a Ordinului Sith prin Darth Maul, alegerea lui Sheev Palpatine ca Suprem Cancelar și începutul antrenamentului lui Anakin de către Obi-Wan.',
    keyEventsRo: [
      'Blocada planetei Naboo orchestrată din umbră de Darth Sidious',
      'Descoperirea și eliberarea lui Anakin Skywalker la cursa Boonta Eve pe Tatooine',
      'Duelul Destinelor („Duel of the Fates”) pe Naboo: moartea lui Qui-Gon Jinn și înfrângerea lui Maul'
    ],
    characterIds: ['qui-gon-jinn', 'obi-wan-kenobi', 'anakin-skywalker', 'padme-amidala', 'palpatine', 'maul', 'yoda', 'mace-windu', 'r2-d2', 'c-3po'],
    planetIds: ['naboo', 'tatooine', 'coruscant']
  },
  {
    id: 'attack-of-the-clones',
    title: 'Star Wars: Episode II – Attack of the Clones',
    eraId: 'fall-of-the-jedi',
    type: 'film',
    releaseYear: 2002,
    chronologyLabel: '22 BBY',
    yearNumeric: -22.5,
    isEssential: true,
    priorityRank: 7,
    episodesOrRuntime: 'Film (142 min)',
    creator: 'George Lucas',
    synopsisRo:
      'La zece ani după criza de pe Naboo, mii de sisteme solare amenință să se separe de Republică sub conducerea Contelui Dooku. Obi-Wan descoperă armata secretă de clone pe Kamino, în timp ce Anakin o protejează pe Padmé și cade pradă furiei pe Tatooine.',
    chronologicalContextRo:
      'Declanșează oficial Războiul Clonelor (22 BBY). Imediat după Bătălia de pe Geonosis începe acțiunea serialului și filmului animat The Clone Wars.',
    keyEventsRo: [
      'Descoperirea armatei de clone create din ADN-ul vânătorului de recompense Jango Fett pe Kamino',
      'Moartea lui Shmi Skywalker pe Tatooine — primul pas întunecat major al lui Anakin',
      'Prima Bătălie de pe Geonosis și căsătoria secretă dintre Anakin și Padmé pe Naboo'
    ],
    characterIds: ['anakin-skywalker', 'obi-wan-kenobi', 'padme-amidala', 'dooku', 'yoda', 'mace-windu', 'palpatine', 'boba-fett', 'r2-d2', 'c-3po'],
    planetIds: ['coruscant', 'kamino', 'tatooine', 'naboo', 'geonosis']
  },
  {
    id: 'the-clone-wars',
    title: 'Star Wars: The Clone Wars (Film + Sezoanele 1–7)',
    eraId: 'fall-of-the-jedi',
    type: 'animation',
    releaseYear: 2008,
    chronologyLabel: '22 BBY – 19 BBY',
    yearNumeric: -21,
    isEssential: true,
    priorityRank: 4,
    episodesOrRuntime: '1 Film + 133 Episoade (7 Sezoane)',
    creator: 'George Lucas & Dave Filoni',
    hasDedicatedGuide: true,
    synopsisRo:
      'Fresca monumentală a Războiului Clonelor: Anakin Skywalker devine maestru pentru tânăra Padawan Ahsoka Tano, Căpitanul Rex și clonele își descoperă propria umanitate și conspirația cipurilor inhibitoare, iar Darth Maul se întoarce pentru a cuceri lumea interlopă și Mandalore.',
    chronologicalContextRo:
      'ATENȚIE: Episoadele NU au fost lansate în ordine cronologică! De exemplu, Sezonul 2 Ep. 16 și Sezonul 1 Ep. 16 au loc înaintea filmului din 2008. Folosește tab-ul dedicat „Ordinea Clone Wars” pentru toate cele 134 de intrări în ordinea oficială StarWars.com! Ultimele 4 episoade (Sezonul 7, Asediul Mandalore) au loc simultan cu Revenge of the Sith.',
    keyEventsRo: [
      'Ahsoka Tano devine Padawanul lui Anakin și ulterior părăsește Ordinul Jedi după un proces nedrept',
      'Revenirea lui Maul, preluarea Death Watch și uciderea Ducesei Satine Kryze pe Mandalore',
      'Descoperirea de către clona Fives a secretului Ordinului 66 și a cipurilor inhibitoare',
      'Asediul de pe Mandalore și supraviețuirea lui Ahsoka și Rex în timpul Ordinului 66'
    ],
    characterIds: ['anakin-skywalker', 'ahsoka-tano', 'obi-wan-kenobi', 'captain-rex', 'maul', 'bo-katan-kryze', 'dooku', 'palpatine', 'yoda', 'padme-amidala', 'boba-fett', 'cad-bane', 'saw-gerrera', 'tarkin'],
    planetIds: ['coruscant', 'mandalore', 'kamino', 'christophsis', 'geonosis', 'umbara', 'dathomir', 'mortis', 'onderon']
  },
  {
    id: 'revenge-of-the-sith',
    title: 'Star Wars: Episode III – Revenge of the Sith',
    eraId: 'fall-of-the-jedi',
    type: 'film',
    releaseYear: 2005,
    chronologyLabel: '19 BBY',
    yearNumeric: -19,
    isEssential: true,
    priorityRank: 7,
    episodesOrRuntime: 'Film (140 min)',
    creator: 'George Lucas',
    synopsisRo:
      'În al treilea an al Războiului Clonelor, Anakin Skywalker este măcinat de viziunile morții lui Padmé. Manipulat de Cancelarul Palpatine (Darth Sidious), Anakin trădează Ordinul Jedi, devine Darth Vader, iar Republica este înlocuită de Imperiul Galactic.',
    chronologicalContextRo:
      'Punctul de cotitură central al întregii istorii galactice (19 BBY). Se desfășoară simultan cu arcul final din The Clone Wars (Sezonul 7, Ep. 9–12: Asediul de pe Mandalore) și cu primul episod din The Bad Batch.',
    keyEventsRo: [
      'Bătălia de deasupra Coruscantului și execuția Contelui Dooku de către Anakin',
      'Declanșarea Ordinului 66, distrugerea Templului Jedi și proclamarea Imperiului Galactic',
      'Duelul legendar dintre Obi-Wan Kenobi și Darth Vader pe râurile de lavă de pe Mustafar',
      'Nașterea gemenilor Luke și Leia pe Polis Massa și exilul lui Obi-Wan și Yoda'
    ],
    characterIds: ['anakin-skywalker', 'darth-vader', 'obi-wan-kenobi', 'padme-amidala', 'palpatine', 'yoda', 'mace-windu', 'dooku', 'bail-organa', 'tarkin', 'r2-d2', 'c-3po'],
    planetIds: ['coruscant', 'mustafar', 'utapau', 'kashyyyk', 'tatooine']
  },
  {
    id: 'the-bad-batch',
    title: 'Star Wars: The Bad Batch (Sezoanele 1–3)',
    eraId: 'reign-of-the-empire',
    type: 'animation',
    releaseYear: 2021,
    chronologyLabel: '19 BBY – 18 BBY',
    yearNumeric: -18.5,
    isEssential: false,
    priorityRank: 11,
    episodesOrRuntime: '3 sezoane (47 episoade)',
    creator: 'Dave Filoni & Jennifer Corbett',
    synopsisRo:
      'Clone Force 99 — un pluton de clone cu mutații genetice imune inițial la Ordinul 66 — dezertează din proaspătul Imperiu Galactic pentru a o proteja pe Omega, o tânără clonă nemodificată, în timp ce Imperiul înlocuiește clonele cu Stormtrooperi recrutați.',
    chronologicalContextRo:
      'Continuarea directă a serialului The Clone Wars, începând chiar în minutul declanșării Ordinului 66 (cu tânărul Caleb Dume / Kanan Jarrus pe Kaller) și arătând distrugerea orașului Tipoca de pe Kamino.',
    keyEventsRo: [
      'Scăparea lui Caleb Dume (viitorul Kanan Jarrus din Rebels) în timpul Ordinului 66',
      'Bombardarea și scufundarea facilităților de clonare de pe Kamino la ordinul Amiralului Rampart și Tarkin',
      'Secretul Proiectului Necromancer de pe Muntele Tantiss'
    ],
    characterIds: ['captain-rex', 'kanan-jarrus', 'tarkin', 'cad-bane', 'saw-gerrera', 'palpatine'],
    planetIds: ['kamino', 'coruscant']
  },
  {
    id: 'solo',
    title: 'Solo: A Star Wars Story',
    eraId: 'reign-of-the-empire',
    type: 'film',
    releaseYear: 2018,
    chronologyLabel: '13 BBY – 10 BBY',
    yearNumeric: -10,
    isEssential: false,
    priorityRank: 12,
    episodesOrRuntime: 'Film (135 min)',
    creator: 'Ron Howard / Lawrence & Jonathan Kasdan',
    synopsisRo:
      'Tânărul Han Solo evadează de pe șantierele navale din Corellia, îl întâlnește pe Chewbacca și pe fermecătorul Lando Calrissian, câștigă nava Millennium Falcon la sabacc și parcurge legendarul Kessel Run în mai puțin de 12 parseci.',
    chronologicalContextRo:
      'Plasat la 9 ani după nașterea Imperiului și cu 10 ani înainte de A New Hope. Face și legătura surpriză cu The Clone Wars și Rebels prin apariția lui Maul ca lider suprem al sindicatului Crimson Dawn.',
    keyEventsRo: [
      'Prima întâlnire dintre Han Solo și Chewbacca pe câmpul de luptă de pe Mimban',
      'Cursa Kessel Run cu Millennium Falcon și nașterea rebeliunii lui Enfys Nest',
      'Dezvăluirea că sindicatul Crimson Dawn este condus din umbră de Maul pe Dathomir'
    ],
    characterIds: ['han-solo', 'chewbacca', 'lando-calrissian', 'maul'],
    planetIds: ['corellia', 'kessel', 'dathomir', 'tatooine']
  },
  {
    id: 'obi-wan-kenobi-series',
    title: 'Obi-Wan Kenobi',
    eraId: 'reign-of-the-empire',
    type: 'live-action',
    releaseYear: 2022,
    chronologyLabel: '9 BBY',
    yearNumeric: -9,
    isEssential: true,
    priorityRank: 10,
    episodesOrRuntime: 'Miniserie (6 episoade)',
    creator: 'Deborah Chow',
    synopsisRo:
      'La zece ani după tragedia de pe Mustafar, un Obi-Wan Kenobi frânt sufletește veghează în secret asupra micului Luke pe Tatooine. Când tânăra Prințesă Leia Organa (10 ani) este răpită ca momeală de Inchizitoarea Reva, Obi-Wan este forțat să iasă din exil și să-l înfrunte din nou pe Darth Vader.',
    chronologicalContextRo:
      'Exact la jumătatea distanței dintre Revenge of the Sith (19 BBY) și A New Hope (0 BBY). Explică legătura profundă a Leiei cu numele „Ben Kenobi” și împăcarea lăuntrică a lui Obi-Wan care îi permite să comunice cu spiritul lui Qui-Gon Jinn.',
    keyEventsRo: [
      'Răpirea Leiei de pe Alderaan și infiltrarea lui Obi-Wan în Fortăreața Inchizitoriei de pe Nur',
      'Rețeaua clandestină „The Path” care salvează supraviețuitorii sensibili la Forță',
      'Duelul emoționant dintre Obi-Wan și Darth Vader cu masca spartă („Anakin is gone. I am what remains.”)'
    ],
    characterIds: ['obi-wan-kenobi', 'darth-vader', 'leia-organa', 'luke-skywalker', 'bail-organa', 'qui-gon-jinn', 'palpatine'],
    planetIds: ['tatooine', 'alderaan', 'mustafar']
  },
  {
    id: 'andor',
    title: 'Andor (Sezoanele 1–2)',
    eraId: 'age-of-rebellion',
    type: 'live-action',
    releaseYear: 2022,
    chronologyLabel: '5 BBY – 1 BBY',
    yearNumeric: -5,
    isEssential: true,
    priorityRank: 2,
    episodesOrRuntime: '2 sezoane (24 episoade)',
    creator: 'Tony Gilroy',
    synopsisRo:
      'Thrillerul politic matur al universului Star Wars: urmărește transformarea lui Cassian Andor dintr-un supraviețuitor cinic în spionul devotat al Rebeliunii, în paralel cu rețeaua nemiloasă a lui Luthen Rael, finanțările secrete ale Senatoarei Mon Mothma și aparatul de represiune al ISB (Dedra Meero).',
    chronologicalContextRo:
      'Sezonul 1 acoperă anul 5 BBY (jaful de pe Aldhani, închisoarea Narkina 5 și revolta de pe Ferrix). Sezonul 2 este împărțit în 4 blocuri a câte 3 episoade (4 BBY, 3 BBY, 2 BBY, 1 BBY), acoperind Masacrul de pe Ghorman, discursul și fuga lui Mon Mothma din Senat, formarea bazei de pe Yavin 4 și terminându-se exact în momentul în care Cassian decolează spre Kafrene — prima sa scenă din Rogue One!',
    keyEventsRo: [
      'Jaful îndrăzneț al garnizoanei imperiale de pe Aldhani (5 BBY) care declanșează legea P.O.R.D.',
      'Evadarea din închisoarea-fabrică Narkina 5 („One Way Out!”) unde deținuții asamblau piese pentru Steaua Morții',
      'Revolta funerară de pe Ferrix sub discursul holografic al Maarvei Andor',
      'Masacrul de pe Ghorman (2 BBY), denunțarea publică a lui Palpatine de către Mon Mothma și consolidarea Alianței pe Yavin 4'
    ],
    characterIds: ['cassian-andor', 'luthen-rael', 'mon-mothma', 'dedra-meero', 'kino-loy', 'saw-gerrera', 'k-2so', 'bail-organa'],
    planetIds: ['ferrix', 'coruscant', 'aldhani', 'narkina-5', 'ghorman', 'yavin-4']
  },
  {
    id: 'rebels',
    title: 'Star Wars Rebels (Sezoanele 1–4)',
    eraId: 'age-of-rebellion',
    type: 'animation',
    releaseYear: 2014,
    chronologyLabel: '5 BBY – 1 BBY',
    yearNumeric: -4,
    isEssential: true,
    priorityRank: 5,
    episodesOrRuntime: '4 sezoane (75 episoade)',
    creator: 'Dave Filoni, Simon Kinberg & Carrie Beck',
    synopsisRo:
      'Pe planeta ocupată Lothal, tânărul orfan Ezra Bridger se alătură echipajului navei Ghost: Jedi-ul supraviețuitor Kanan Jarrus, pilota Hera Syndulla, războinica Mandaloriană Sabine Wren, Zeb și droidul Chopper. Împreună aprind scânteia Alianței Rebele și îi înfruntă pe Vader, Maul și genialul Mare Amiral Thrawn.',
    chronologicalContextRo:
      'Se desfășoară în paralel cu Andor (5 BBY – 1 BBY)! În Sezonul 3 Ep. 18 („Secret Cargo”, 2 BBY), echipajul Ghost o preia pe Mon Mothma imediat după fuga din Senat prezentată în Andor S2, pentru a transmite proclamația oficială a Alianței Rebele de deasupra planetei Dantooine. Epilogul finalului din Sezonul 4 sare după Return of the Jedi și deschide direct serialul Ahsoka.',
    keyEventsRo: [
      'Confruntarea sfâșietoare dintre Ahsoka Tano („Fulcrum”) și fostul ei maestru Darth Vader în templul Sith de pe Malachor',
      'Ultimul duel din deșertul Tatooine dintre Obi-Wan Kenobi și Maul („Twin Suns”, 2 BBY)',
      'Intrarea Marelui Amiral Thrawn în luptă și bătălia de la Atollon',
      'Sacrificiul lui Kanan Jarrus și dispariția lui Ezra și Thrawn în hiperspațiu la Eliberarea planetei Lothal (1 BBY)'
    ],
    characterIds: ['ezra-bridger', 'kanan-jarrus', 'hera-syndulla', 'sabine-wren', 'ahsoka-tano', 'thrawn', 'darth-vader', 'maul', 'obi-wan-kenobi', 'mon-mothma', 'saw-gerrera', 'bo-katan-kryze', 'captain-rex', 'tarkin'],
    planetIds: ['lothal', 'malachor', 'mandalore', 'atollon', 'yavin-4', 'tatooine']
  },
  {
    id: 'rogue-one',
    title: 'Rogue One: A Star Wars Story',
    eraId: 'age-of-rebellion',
    type: 'film',
    releaseYear: 2016,
    chronologyLabel: '1 BBY – 0 BBY',
    yearNumeric: -0.1,
    isEssential: true,
    priorityRank: 3,
    episodesOrRuntime: 'Film (133 min)',
    creator: 'Gareth Edwards & Tony Gilroy',
    synopsisRo:
      'Jyn Erso, fiica savantului Galen Erso — cel forțat de Imperiu să proiecteze Steaua Morții și care i-a lăsat o vulnerabilitate secretă — face echipă cu Căpitanul Cassian Andor, K-2SO, Chirrut Îmwe și Baze Malbus într-o misiune sinucigașă pe planeta tropicală Scarif pentru a fura planurile super-armei.',
    chronologicalContextRo:
      'Puntea perfectă între Andor și Trilogia Originală: începe imediat după scena finală din Andor Sezonul 2 și se încheie pe coridorul navei Tantive IV, cu literalmente 10 minute înainte de primul cadru din Episode IV: A New Hope!',
    keyEventsRo: [
      'Demonstrația devastatoare a Stelei Morții asupra Orașului Sfânt de pe Jedha',
      'Asaltul neautorizat al escadrilei „Rogue One” și al flotei Amiralului Raddus asupra arhivei imperiale de pe Scarif',
      'Sacrificiul suprem al lui Jyn Erso și Cassian Andor pe plaja de pe Scarif după transmiterea planurilor',
      'Atacul terifiant al lui Darth Vader pe coridorul navei amiral și fuga navei Tantive IV cu Prințesa Leia'
    ],
    characterIds: ['cassian-andor', 'jyn-erso', 'k-2so', 'darth-vader', 'tarkin', 'mon-mothma', 'saw-gerrera', 'bail-organa', 'leia-organa', 'hera-syndulla', 'r2-d2', 'c-3po'],
    planetIds: ['yavin-4', 'jedha', 'eadu', 'scarif', 'mustafar']
  },
  {
    id: 'a-new-hope',
    title: 'Star Wars: Episode IV – A New Hope',
    eraId: 'age-of-rebellion',
    type: 'film',
    releaseYear: 1977,
    chronologyLabel: '0 BBY / 0 ABY',
    yearNumeric: 0,
    isEssential: true,
    priorityRank: 1,
    episodesOrRuntime: 'Film (121 min)',
    creator: 'George Lucas',
    synopsisRo:
      'Filmul fondator al întregului univers: tânărul fermier Luke Skywalker descoperă pe Tatooine mesajul Prințesei Leia ascuns în R2-D2. Alături de bătrânul maestru Obi-Wan Kenobi, contrabandistul Han Solo și Chewbacca, Luke o salvează pe Leia și distruge Steaua Morții în Bătălia de la Yavin.',
    chronologicalContextRo:
      'Punctul ZERO al calendarului galactic! Toată cronologia Star Wars se măsoară raportat la distrugerea primei Stele a Morții din acest film: BBY (Before the Battle of Yavin) și ABY (After the Battle of Yavin).',
    keyEventsRo: [
      'Distrugerea planetei Alderaan la ordinul Marelui Moff Tarkin',
      'Sacrificiul lui Obi-Wan Kenobi în duelul cu Darth Vader la bordul Stelei Morții',
      'Bătălia de la Yavin (0 BBY/ABY): Luke Skywalker folosește Forța pentru a distruge Steaua Morții'
    ],
    characterIds: ['luke-skywalker', 'leia-organa', 'han-solo', 'darth-vader', 'obi-wan-kenobi', 'chewbacca', 'tarkin', 'r2-d2', 'c-3po'],
    planetIds: ['tatooine', 'alderaan', 'yavin-4']
  },
  {
    id: 'empire-strikes-back',
    title: 'Star Wars: Episode V – The Empire Strikes Back',
    eraId: 'age-of-rebellion',
    type: 'film',
    releaseYear: 1980,
    chronologyLabel: '3 ABY',
    yearNumeric: 3,
    isEssential: true,
    priorityRank: 1,
    episodesOrRuntime: 'Film (124 min)',
    creator: 'Irvin Kershner / George Lucas',
    synopsisRo:
      'La trei ani după Yavin, flota imperială condusă de Darth Vader zdrobește baza rebelă de pe planeta înghețată Hoth. În timp ce Han și Leia sunt vânați prin asteroizi până în Orașul din Nori (Bespin) și trădați sub presiune, Luke călătorește pe Dagobah pentru a fi antrenat de legendarul Maestru Yoda.',
    chronologicalContextRo:
      'Capodopera centrală a Trilogiei Originale (3 ABY). Conține cea mai celebră dezvăluire din istoria cinematografiei, care leagă retrospectiv întreaga tragedie a lui Anakin Skywalker de destinul lui Luke și Leia.',
    keyEventsRo: [
      'Asaltul blindatelor imperiale AT-AT în Bătălia de pe Hoth',
      'Antrenamentul Jedi al lui Luke Skywalker cu Maestrul Yoda în mlaștinile de pe Dagobah',
      'Înghețarea lui Han Solo în carbonită și predarea lui către vânătorul de recompense Boba Fett',
      'Duelul din Cloud City și revelația cutremurătoare a lui Darth Vader: „No, I am your father.”'
    ],
    characterIds: ['luke-skywalker', 'darth-vader', 'leia-organa', 'han-solo', 'yoda', 'lando-calrissian', 'boba-fett', 'chewbacca', 'palpatine', 'obi-wan-kenobi', 'r2-d2', 'c-3po'],
    planetIds: ['hoth', 'dagobah', 'bespin']
  },
  {
    id: 'return-of-the-jedi',
    title: 'Star Wars: Episode VI – Return of the Jedi',
    eraId: 'age-of-rebellion',
    type: 'film',
    releaseYear: 1983,
    chronologyLabel: '4 ABY',
    yearNumeric: 4,
    isEssential: true,
    priorityRank: 1,
    episodesOrRuntime: 'Film (131 min)',
    creator: 'Richard Marquand / George Lucas',
    synopsisRo:
      'După salvarea lui Han Solo din palatul lui Jabba the Hutt de pe Tatooine, Alianța Rebelă lansează atacul decisiv asupra celei de-a doua Stele a Morții de deasupra lunii împădurite Endor, în timp ce Luke Skywalker refuză să-și ucidă tatăl și îl mântuiește pe Anakin Skywalker în fața Împăratului Palpatine.',
    chronologicalContextRo:
      'Punctul culminant al Războiului Civil Galactic (4 ABY) și împlinirea profeției Alesului: Anakin Skywalker îl distruge pe Darth Sidious pentru a-și salva fiul, readucând echilibrul în Forță.',
    keyEventsRo: [
      'Misiunea de salvare de la palatul lui Jabba și lupta de deasupra gropii Sarlacc pe Tatooine',
      'Trecerea în Forță a Maestrului Yoda pe Dagobah (la vârsta de 900 de ani)',
      'Bătălia de la Endor pe trei fronturi: pădure (Leia, Han, Ewoks), spațiu (Lando, Ackbar) și sala tronului',
      'Mântuirea lui Anakin Skywalker, moartea Împăratului și sărbătoarea libertății în întreaga galaxie'
    ],
    characterIds: ['luke-skywalker', 'darth-vader', 'anakin-skywalker', 'leia-organa', 'han-solo', 'palpatine', 'lando-calrissian', 'chewbacca', 'yoda', 'obi-wan-kenobi', 'mon-mothma', 'boba-fett', 'r2-d2', 'c-3po'],
    planetIds: ['tatooine', 'dagobah', 'endor']
  },
  {
    id: 'the-mandalorian-s1-s2',
    title: 'The Mandalorian (Sezoanele 1–2)',
    eraId: 'new-republic',
    type: 'live-action',
    releaseYear: 2019,
    chronologyLabel: '9 ABY',
    yearNumeric: 9,
    isEssential: true,
    priorityRank: 6,
    episodesOrRuntime: 'Sezoanele 1 & 2 (16 episoade)',
    creator: 'Jon Favreau & Dave Filoni',
    synopsisRo:
      'La cinci ani după căderea Imperiului, vânătorul de recompense singuratic Din Djarin încalcă codul breslei pentru a-l salva pe Grogu — un copil misterios din aceeași specie cu Yoda, vânat de rămășițele imperiale ale lui Moff Gideon. Călătoria lor îi aduce față în față cu Bo-Katan Kryze, Boba Fett, Ahsoka Tano și Luke Skywalker.',
    chronologicalContextRo:
      'IMPORTANȚĂ DE VIZIONARE: Vizionați Sezoanele 1 și 2 din The Mandalorian, apoi OBLIGATORIU The Book of Boba Fett, și abia apoi Sezonul 3 din The Mandalorian! Reuniunea dintre Din Djarin și Grogu are loc în The Book of Boba Fett (Ep. 5–7).',
    keyEventsRo: [
      'Adoptarea lui Grogu de către Din Djarin ca „clan din doi” cu sigiliul Mudhorn pe Nevarro',
      'Întâlnirea cu Ahsoka Tano pe Corvus (unde aflăm numele real al lui Grogu și ținta ei: Marele Amiral Thrawn)',
      'Câștigarea sabiei Darksaber în luptă dreaptă cu Moff Gideon și sosirea legendară a lui Luke Skywalker pentru a-l antrena pe Grogu'
    ],
    characterIds: ['din-djarin', 'grogu', 'bo-katan-kryze', 'moff-gideon', 'ahsoka-tano', 'boba-fett', 'luke-skywalker'],
    planetIds: ['nevarro', 'tatooine', 'tython', 'mandalore']
  },
  {
    id: 'book-of-boba-fett',
    title: 'The Book of Boba Fett',
    eraId: 'new-republic',
    type: 'live-action',
    releaseYear: 2021,
    chronologyLabel: '9 ABY (flashback-uri 4–9 ABY)',
    yearNumeric: 9.4,
    isEssential: true,
    priorityRank: 9,
    episodesOrRuntime: 'Miniserie (7 episoade)',
    creator: 'Jon Favreau, Dave Filoni & Robert Rodriguez',
    synopsisRo:
      'Supraviețuind miraculos gropii Sarlacc și adoptat ani de zile de un trib de Tusken Raiders, Boba Fett își recuperează armura și preia tronul criminal din Mos Espa alături de Fennec Shand, înfruntând Sindicatul Pyke și vechiul său rival din tinerețe, Cad Bane.',
    chronologicalContextRo:
      'Funcționează ca „The Mandalorian Sezonul 2.5”! Episoadele 5, 6 și 7 îi urmăresc direct pe Din Djarin, antrenamentul lui Grogu cu Luke Skywalker și Ahsoka Tano, și alegerea emoționantă a lui Grogu de a alege cămașa de beskar în locul sabiei laser a lui Yoda.',
    keyEventsRo: [
      'Evadarea lui Boba Fett din Sarlacc și ritualul de inițiere în tribul Tusken de pe Tatooine',
      'Antrenamentul lui Grogu pe Ossus alături de Luke Skywalker și întâlnirea dintre Luke și Ahsoka',
      'Reuniunea dintre Din Djarin și Grogu și duelul final dintre Boba Fett și Cad Bane pe străzile din Mos Espa'
    ],
    characterIds: ['boba-fett', 'din-djarin', 'grogu', 'luke-skywalker', 'ahsoka-tano', 'cad-bane'],
    planetIds: ['tatooine']
  },
  {
    id: 'the-mandalorian-s3',
    title: 'The Mandalorian (Sezonul 3)',
    eraId: 'new-republic',
    type: 'live-action',
    releaseYear: 2023,
    chronologyLabel: 'c. 9–10 ABY',
    yearNumeric: 10,
    isEssential: true,
    priorityRank: 6,
    episodesOrRuntime: 'Sezonul 3 (8 episoade)',
    creator: 'Jon Favreau & Dave Filoni',
    synopsisRo:
      'Reunit cu Grogu dar considerat apostat pentru că și-a scos casca, Din Djarin călătorește spre ruinele planetei Mandalore pentru a se purifica în Apele Vii. Alături de Bo-Katan Kryze, el reunește facțiunile dezbinate ale Mandalorienilor pentru a elibera planeta natală de baza secretă a lui Moff Gideon și a Consiliului din Umbră imperial.',
    chronologicalContextRo:
      'Continuă direct după finalul din The Book of Boba Fett și pregătește terenul pentru Ahsoka prin introducerea Consiliului din Umbră (Shadow Council) care așteaptă întoarcerea Marelui Amiral Thrawn.',
    keyEventsRo: [
      'Scufundarea în Apele Vii de sub minele de pe Mandalore și zărirea legendarului Mythosaur de către Bo-Katan',
      'Predarea legitimă a sabiei Darksaber către Bo-Katan Kryze și unirea triburilor Mandaloriene',
      'Bătălia pentru recucerirea planetei Mandalore, distrugerea clonelor lui Moff Gideon și adoptarea oficială a lui Din Grogu'
    ],
    characterIds: ['din-djarin', 'grogu', 'bo-katan-kryze', 'moff-gideon'],
    planetIds: ['mandalore', 'nevarro', 'coruscant']
  },
  {
    id: 'ahsoka-series',
    title: 'Ahsoka (Sezonul 1)',
    eraId: 'new-republic',
    type: 'live-action',
    releaseYear: 2023,
    chronologyLabel: 'c. 10–11 ABY',
    yearNumeric: 11,
    isEssential: true,
    priorityRank: 8,
    episodesOrRuntime: 'Sezonul 1 (8 episoade)',
    creator: 'Dave Filoni',
    synopsisRo:
      'Fosta Cavaleră Jedi Ahsoka Tano se reunește cu ucenica ei Mandaloriană Sabine Wren și cu Generala Hera Syndulla pentru a opri complotul lui Morgan Elsbeth și al mercenarilor întunecați Baylan Skoll și Shin Hati de a-l aduce înapoi pe Marele Amiral Thrawn dintr-o galaxie îndepărtată (Peridea).',
    chronologicalContextRo:
      'În esență „Star Wars Rebels Sezonul 5” în format live-action! Se leagă organic de The Clone Wars (prin viziunea extraordinară cu Anakin Skywalker în World Between Worlds), de Rebels și de era The Mandalorian.',
    keyEventsRo: [
      'Lecția finală a lui Anakin Skywalker către Ahsoka („Live, or die”) în Lumea Dintre Lumi (World Between Worlds)',
      'Saltul intergalactic cu inelul Eye of Sion către planeta antică a Surorilor Nopții, Peridea',
      'Regăsirea lui Ezra Bridger și întoarcerea lui împreună cu Thrawn în galaxia principală (pe Dathomir), în timp ce Ahsoka și Sabine rămân pe Peridea'
    ],
    characterIds: ['ahsoka-tano', 'sabine-wren', 'hera-syndulla', 'ezra-bridger', 'thrawn', 'anakin-skywalker', 'mon-mothma', 'c-3po'],
    planetIds: ['lothal', 'peridea', 'dathomir', 'coruscant', 'corellia']
  }
];
