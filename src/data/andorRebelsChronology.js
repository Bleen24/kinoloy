// Cronologia detaliată pe arcuri și episoade pentru:
// 1. ANDOR (Sezoanele 1 & 2, 24 episoade — structurat pe blocuri de 3 episoade din 5 BBY până la 1 BBY + Rogue One)
// 2. STAR WARS REBELS (Sezoanele 1–4, toate cele 75 de episoade din 5 BBY până la 1 BBY / Epilog ABY)
// 3. SINCRONIZAREA REBELIUNII (Cum se intercalează pe ani Andor + Rebels + Rogue One între 5 BBY și 0 BBY!)

export const ANDOR_ARCS = [
  {
    id: 'andor-s1-ferrix',
    year: '5 BBY (Începutul)',
    yearSort: -5.4,
    titleRo: 'Sezonul 1, Arcul 1: Scânteia de pe Morlana One & Ferrix',
    essential: true,
    noteRo: 'Incidentul din zona corporatistă Preox-Morlana îl aduce pe Cassian Andor în atenția lui Syril Karn și îl conectează pentru prima dată cu misteriosul cumpărător Luthen Rael.',
    episodes: [
      { order: 1, code: 'AND-S1E01', title: 'Kassa', noteRo: 'Cassian caută urmele surorii sale pe Morlana One și ucide doi paznici corporatiști corupți.' },
      { order: 2, code: 'AND-S1E02', title: 'That Would Be Me', noteRo: 'Bix Caleen ia legătura cu „Cumpărătorul” (Luthen Rael) pentru unitatea furată Starpath.' },
      { order: 3, code: 'AND-S1E03', title: 'Reckoning', essentialEp: true, noteRo: 'Luthen Rael îl recrutează pe Cassian chiar în mijlocul ambuscadei trupelor lui Syril Karn pe Ferrix.' }
    ]
  },
  {
    id: 'andor-s1-aldhani',
    year: '5 BBY',
    yearSort: -5.3,
    titleRo: 'Sezonul 1, Arcul 2: Jaful de pe Aldhani („The Eye”)',
    essential: true,
    noteRo: 'Prima lovitură financiară masivă dată Imperiului (80 de milioane de credite), care provoacă reacția furioasă a ISB și decretul P.O.R.D.',
    episodes: [
      { order: 4, code: 'AND-S1E04', title: 'Aldhani', noteRo: 'Cassian („Clem”) ajunge în tabăra rebelă a lui Vel Sartha; pe Coruscant o vedem pe Mon Mothma și Dedra Meero.' },
      { order: 5, code: 'AND-S1E05', title: 'The Axe Forgets', noteRo: 'Tensiuni în celulă și manifestul politic al tânărului Nemik.' },
      { order: 6, code: 'AND-S1E06', title: 'The Eye', essentialEp: true, noteRo: 'CAPODOPERĂ: Furtul tezaurului imperial sub spectacolul ceresc al meteoriților de pe Aldhani.' }
    ]
  },
  {
    id: 'andor-s1-narkina',
    year: '5 BBY',
    yearSort: -5.2,
    titleRo: 'Sezonul 1, Arcul 3: Gulagul Imperial Narkina 5 („One Way Out!”)',
    essential: true,
    noteRo: 'Arestat absurd pe Niamos sub un nume fals, Cassian trăiește pe pielea lui teroarea carcerală a Imperiului și conduce evadarea alături de Kino Loy.',
    episodes: [
      { order: 7, code: 'AND-S1E07', title: 'Announcement', noteRo: 'Represiunea imperială se declanșează în toată galaxia; Cassian este condamnat la 6 ani pe Niamos.' },
      { order: 8, code: 'AND-S1E08', title: 'Narkina 5', essentialEp: true, noteRo: 'Cassian („Keef Girgo”) ajunge pe Etajul 5 condus de Kino Loy; Luthen se întâlnește cu Saw Gerrera.' },
      { order: 9, code: 'AND-S1E09', title: 'Nobody’s Listening!', essentialEp: true, noteRo: 'Tortura fonică a lui Bix pe Ferrix și eroarea fatală a închisorii la Etajul 2 care le dezvăluie prizonierilor adevărul.' },
      { order: 10, code: 'AND-S1E10', title: 'One Way Out', essentialEp: true, noteRo: 'CAPODOPERĂ ABSOLUTĂ: Evadarea de pe Narkina 5 (Kino Loy) și monologul legendar al lui Luthen Rael către Lonni Jung!' }
    ]
  },
  {
    id: 'andor-s1-rix-road',
    year: '5 BBY (Finalul anului)',
    yearSort: -5.1,
    titleRo: 'Sezonul 1, Arcul 4: Revolta de pe Rix Road (Ferrix)',
    essential: true,
    noteRo: 'Înmormântarea Maarvei Andor adună pe Ferrix toate firele sezonului: Cassian, Luthen, Dedra Meero, Syril, Vel și Cinta.',
    episodes: [
      { order: 11, code: 'AND-S1E11', title: 'Daughter of Ferrix', noteRo: 'Cassian și Melshi scapă de pe Narkina 5; Luthen distruge un crucișător Arrestor cu nava sa Fondor.' },
      { order: 12, code: 'AND-S1E12', title: 'Rix Road', essentialEp: true, noteRo: 'CAPODOPERĂ: Discursul Maarvei („Fight the Empire!”), salvarea lui Bix și decizia lui Cassian de a i se alătura lui Luthen (plus scena post-credits cu Steaua Morții!).' }
    ]
  },
  {
    id: 'andor-s2-4bby',
    year: '4 BBY',
    yearSort: -4.2,
    titleRo: 'Sezonul 2, Arcul 5 (Anul 4 BBY): Nunta pe Chandrila & Mina Machinațiile Ghorman',
    essential: true,
    noteRo: 'Fiecare bloc de 3 episoade din Sezonul 2 avansează cu câte un an spre Rogue One! În 4 BBY vedem conferința secretă a lui Krennic despre planeta Ghorman.',
    episodes: [
      { order: 13, code: 'AND-S2E01', title: 'One Year Later', essentialEp: true, noteRo: 'Cassian fură un prototip TIE Avenger; Krennic convoacă ședința secretă pentru exploatarea Kalkite-ului de pe Ghorman.' },
      { order: 14, code: 'AND-S2E02', title: 'Sagrona Teema', noteRo: 'Cassian este ținut captiv de o celulă rebelă haotică pe Yavin 4; nunta fiicei lui Mon Mothma pe Chandrila.' },
      { order: 15, code: 'AND-S2E03', title: 'Harvest', essentialEp: true, noteRo: 'Inspecția imperială pe planeta agricolă Mina-Rau și dansul disperat al lui Mon Mothma după sacrificarea lui Tay Kolma.' }
    ]
  },
  {
    id: 'andor-s2-3bby',
    year: '3 BBY',
    yearSort: -3.2,
    titleRo: 'Sezonul 2, Arcul 6 (Anul 3 BBY): Capcana de pe Ghorman & Rețeaua din Umbră',
    essential: true,
    noteRo: 'Dedra Meero și Syril Karn sunt folosiți pentru a provoca intenționat o insurecție pe Ghorman ca pretext pentru legea marțială.',
    episodes: [
      { order: 16, code: 'AND-S2E04', title: 'Ever Been to Ghorman?', noteRo: 'Cassian evaluează Frontul din Ghorman și avertizează că este o capcană imperială.' },
      { order: 17, code: 'AND-S2E05', title: 'I Have Friends Everywhere', noteRo: 'Saw Gerrera și Wilmon Paak extrag Rhydonium; Vel și Cinta conduc operațiunea de pe Ghorman.' },
      { order: 18, code: 'AND-S2E06', title: 'What a Festive Evening', essentialEp: true, noteRo: 'Gala de pe Coruscant unde Luthen, Mon Mothma și Krennic se înfruntă subtil, iar Bix își ia revanșa asupra dr. Gorst.' }
    ]
  },
  {
    id: 'andor-s2-2bby',
    year: '2 BBY',
    yearSort: -2.1,
    titleRo: 'Sezonul 2, Arcul 7 (Anul 2 BBY): Masacrul de pe Ghorman & Discursul lui Mon Mothma',
    essential: true,
    noteRo: 'PUNTEA DIRECTĂ CU STAR WARS REBELS! Imediat după episodul S2E09 („Welcome to the Rebellion”), Mon Mothma este preluată de nava Ghost în Rebels S3E18 („Secret Cargo”) pentru discursul de la Dantooine!',
    episodes: [
      { order: 19, code: 'AND-S2E07', title: 'Messenger', noteRo: 'Baza rebelă organizată de pe Yavin 4 prinde contur; Cassian pleacă pe Ghorman cu o ultimă misiune.' },
      { order: 20, code: 'AND-S2E08', title: 'Who Are You?', essentialEp: true, noteRo: 'CAPODOPERĂ ISTORICĂ: Masacrul din Piața Palmo de pe Ghorman și nașterea lui K-2SO!' },
      { order: 21, code: 'AND-S2E09', title: 'Welcome to the Rebellion', essentialEp: true, noteRo: 'CAPODOPERĂ: Mon Mothma îl numește pe Palpatine „monstru” în plin Senat, iar Cassian o extrage din Coruscant!' }
    ]
  },
  {
    id: 'andor-s2-1bby',
    year: '1 BBY (Cu câteva zile înainte de Rogue One!)',
    yearSort: -1.05,
    titleRo: 'Sezonul 2, Arcul 8 (Anul 1 BBY): Sacrificiul lui Luthen & Drumul spre Rogue One',
    essential: true,
    noteRo: 'Ultimele zile înainte de Rogue One: Lonni Jung descoperă numele „Steaua Morții” și numele lui Galen Erso în contul Dedrei Meero!',
    episodes: [
      { order: 22, code: 'AND-S2E10', title: 'Make It Stop', essentialEp: true, noteRo: 'Dedra Meero îl confruntă în sfârșit pe Luthen Rael în galeria de antichități; flashback-ul copilăriei Kleyei și al lui Luthen.' },
      { order: 23, code: 'AND-S2E11', title: 'Who Else Knows?', essentialEp: true, noteRo: 'Misiunea disperată a Kleyei în spitalul imperial și sosirea lui Cassian, Melshi și K-2SO pe Coruscant.' },
      { order: 24, code: 'AND-S2E12', title: 'Jedha, Kyber, Erso', essentialEp: true, noteRo: 'FINALUL DIRECT ÎN ROGUE ONE: Kleya ajunge pe Yavin 4 cu informația despre Galen Erso, iar Cassian decolează spre inelul Kafrene!' }
    ]
  }
];

export const REBELS_ARCS = [
  {
    id: 'rebels-s1',
    year: '5 BBY – 4 BBY',
    yearSort: -4.8,
    titleRo: 'Sezonul 1: Scânteia Rebeliunii pe Lothal & Dezvăluirea lui „Fulcrum” (Ep. 1–15)',
    essential: true,
    noteRo: 'Ezra Bridger este găsit de echipajul navei Ghost pe Lothal; Marele Inchizitor și Tarkin intervin, iar în final apare Ahsoka Tano ca „Fulcrum” și Darth Vader!',
    episodes: [
      { order: 1, code: 'REB-S1E01', title: 'Spark of Rebellion: Part 1', essentialEp: true, noteRo: 'Ezra întâlnește echipajul Ghost (Kanan, Hera, Sabine, Zeb, Chopper).' },
      { order: 2, code: 'REB-S1E02', title: 'Spark of Rebellion: Part 2', essentialEp: true, noteRo: 'Salvarea prizonierilor Wookiee pe Kessel; Kanan își aprinde sabia laser în fața Imperiului!' },
      { order: 3, code: 'REB-S1E03', title: 'Droids in Distress', noteRo: 'C-3PO, R2-D2 și Bail Organa află de celula rebelă de pe Lothal.' },
      { order: 4, code: 'REB-S1E04', title: 'Fighter Flight', noteRo: 'Ezra și Zeb fură un TIE Fighter imperial (care va juca un rol crucial la finalul sezonului!).' },
      { order: 5, code: 'REB-S1E05', title: 'Rise of the Old Masters', essentialEp: true, noteRo: 'Capcana Marelui Inchizitor la închisoarea Spire folosind rămășițele Maestrului Luminara Unduli.' },
      { order: 6, code: 'REB-S1E06', title: 'Breaking Ranks', noteRo: 'Ezra se infiltrează ca cadet la Academia Imperială de pe Lothal.' },
      { order: 7, code: 'REB-S1E07', title: 'Out of Darkness', noteRo: 'Hera și Sabine primesc provizii secrete de la informatorul anonim „Fulcrum”.' },
      { order: 8, code: 'REB-S1E08', title: 'Empire Day', essentialEp: true, noteRo: 'Ziua Imperiului (și ziua de naștere a lui Ezra, născut exact la proclamarea Imperiului!).' },
      { order: 9, code: 'REB-S1E09', title: 'Gathering Forces', essentialEp: true, noteRo: 'Ezra atinge pentru scurt timp Partea Întunecată pentru a-l salva pe Kanan de Marele Inchizitor.' },
      { order: 10, code: 'REB-S1E10', title: 'Path of the Jedi', essentialEp: true, noteRo: 'Templul Jedi ascuns din Lothal: vocea Maestrului Yoda îi ghidează pe Kanan și Ezra, care își construiește prima sabie!' },
      { order: 11, code: 'REB-S1E11', title: 'Idiot’s Array', noteRo: 'Lando Calrissian antrenează fără voie echipajul Ghost într-o schemă de contrabandă.' },
      { order: 12, code: 'REB-S1E12', title: 'Vision of Hope', noteRo: 'Capcana Senatorului în exil Gall Trayvis.' },
      { order: 13, code: 'REB-S1E13', title: 'Call to Action', essentialEp: true, noteRo: 'Sosirea Guvernatorului Tarkin pe Lothal și capturarea lui Kanan Jarrus!' },
      { order: 14, code: 'REB-S1E14', title: 'Rebel Resolve', essentialEp: true, noteRo: 'Echipajul încalcă ordinele lui Fulcrum pentru a afla că Kanan este dus în sistemul Mustafar.' },
      { order: 15, code: 'REB-S1E15', title: 'Fire Across the Galaxy', essentialEp: true, noteRo: 'Duelul Kanan vs. Marele Inchizitor deasupra Mustafar, sosirea escadrilei Phoenix, AHSOKA TANO se dezvăluie ca Fulcrum, iar Tarkin îl aduce pe DARTH VADER!' }
    ]
  },
  {
    id: 'rebels-s2',
    year: '4 BBY – 3 BBY',
    yearSort: -3.5,
    titleRo: 'Sezonul 2: Asediul Lothal, Căpitanul Rex & Amurgul Ucenicului pe Malachor (Ep. 16–37)',
    essential: true,
    noteRo: 'Darth Vader zdrobește singur escadrila Phoenix și descoperă că fosta sa ucenică Ahsoka Tano trăiește; Rex revine în luptă, iar finalul de pe Malachor (Ahsoka vs. Vader, plus Maul) este legendar!',
    episodes: [
      { order: 16, code: 'REB-S2E01', title: 'The Siege of Lothal: Part 1', essentialEp: true, noteRo: 'Darth Vader întinde o capcană pe Lothal împotriva echipajului Ghost.' },
      { order: 17, code: 'REB-S2E02', title: 'The Siege of Lothal: Part 2', essentialEp: true, noteRo: 'Vader și Ahsoka se simt reciproc în Forță în plină luptă spațială!' },
      { order: 18, code: 'REB-S2E03', title: 'The Lost Commanders', essentialEp: true, noteRo: 'Ahsoka îi trimite pe Kanan, Ezra și Sabine pe Seelos să-l găsească pe Căpitanul REX (alături de Wolffe și Gregor)!' },
      { order: 19, code: 'REB-S2E04', title: 'Relics of the Old Republic', essentialEp: true, noteRo: 'Lupta AT-TE-ului clonelor împotriva blindatelor imperiale AT-AT ale agentului Kallus.' },
      { order: 20, code: 'REB-S2E05', title: 'Always Two There Are', noteRo: 'Noii Inchizitori (Fifth Brother & Seventh Sister) îi încolțesc pe Ezra, Sabine și Zeb.' },
      { order: 21, code: 'REB-S2E06', title: 'Brothers of the Broken Horn', noteRo: 'Ezra îl întâlnește pe piratul Hondo Ohnaka din Clone Wars.' },
      { order: 22, code: 'REB-S2E07', title: 'Wings of the Master', noteRo: 'Hera testează prototipul bombardierului B-Wing creat de Quarrie.' },
      { order: 23, code: 'REB-S2E08', title: 'Blood Sisters', noteRo: 'Trecutul lui Sabine Wren la Academia Imperială din Mandalore și prietena ei Ketsu Onyo.' },
      { order: 24, code: 'REB-S2E09', title: 'Stealth Strike', noteRo: 'Rex și Kanan se deghizează în Stormtrooperi pe un crucișător Interdictor.' },
      { order: 25, code: 'REB-S2E10', title: 'The Future of the Force', essentialEp: true, noteRo: 'Ahsoka îi înfruntă și îi umilește în duel simultan pe cei doi Inchizitori pentru a salva copii sensibili la Forță.' },
      { order: 26, code: 'REB-S2E11', title: 'Legacy', noteRo: 'Ezra află soarta părinților săi din închisorile Imperiului.' },
      { order: 27, code: 'REB-S2E12', title: 'A Princess on Lothal', essentialEp: true, noteRo: 'Tânăra Prințesă Leia Organa livrează sub acoperire trei corvete Hammerhead celulei Phoenix (aceleași din Rogue One!).' },
      { order: 28, code: 'REB-S2E13', title: 'The Protector of Concord Dawn', essentialEp: true, noteRo: 'Sabine și Hera îl confruntă pe liderul Mandalorian Fenn Rau.' },
      { order: 29, code: 'REB-S2E14', title: 'Legends of the Lasat', noteRo: 'Zeb își ghidează supraviețuitorii spre lumea originară Lira San prin nebuloasă.' },
      { order: 30, code: 'REB-S2E15', title: 'The Call', essentialEp: true, noteRo: 'Prima apariție a balenelor hiperspațiale PURRGIL — cruciale pentru finalul Rebels și serialul Ahsoka!' },
      { order: 31, code: 'REB-S2E16', title: 'Homecoming', noteRo: 'Hera se reunește cu tatăl ei, Cham Syndulla, pentru a fura portavionul imperial de deasupra Ryloth.' },
      { order: 32, code: 'REB-S2E17', title: 'The Honorable Ones', essentialEp: true, noteRo: 'Zeb și agentul imperial Kallus naufragiază împreună pe o lună înghețată a Geonosis — începutul dezertării lui Kallus!' },
      { order: 33, code: 'REB-S2E18', title: 'Shroud of Darkness', essentialEp: true, noteRo: 'În Templul din Lothal, Kanan primește rangul de Cavaler Jedi, Ezra vorbește cu Yoda, iar Ahsoka află adevărul sfâșietor că Anakin este Vader!' },
      { order: 34, code: 'REB-S2E19', title: 'The Forgotten Droid', noteRo: 'Chopper și droidul de inventar AP-5 descoperă coordonatele viitoarei baze Atollon.' },
      { order: 35, code: 'REB-S2E20', title: 'The Mystery of Chopper Base', noteRo: 'Stabilirea bazei Phoenix pe Atollon și întâlnirea cu misteriosul Bendu.' },
      { order: 36, code: 'REB-S2E21', title: 'Twilight of the Apprentice: Part 1', essentialEp: true, noteRo: 'CAPODOPERĂ: Ahsoka, Kanan și Ezra ajung pe Malachor, unde Ezra îl întâlnește pe bătrânul MAUL!' },
      { order: 37, code: 'REB-S2E22', title: 'Twilight of the Apprentice: Part 2', essentialEp: true, noteRo: 'CAPODOPERĂ ABSOLUTĂ: Maul îl orbește pe Kanan, iar Ahsoka își înfruntă fostul maestru Darth Vader („I won’t leave you! Not this time.”)!' }
    ]
  },
  {
    id: 'rebels-s3',
    year: '2 BBY',
    yearSort: -2.0,
    titleRo: 'Sezonul 3: Marele Amiral Thrawn, Darksaber, Mon Mothma & Twin Suns (Ep. 38–59)',
    essential: true,
    noteRo: 'Thrawn preia comanda împotriva rebelilor, Sabine învață să mânuiască Darksaber-ul, Mon Mothma proclamă oficial Alianța Rebelă (imediat după Andor S2E09!), iar Obi-Wan și Maul poartă ultimul lor duel pe Tatooine.',
    episodes: [
      { order: 38, code: 'REB-S3E01', title: 'Steps Into Shadow: Part 1', essentialEp: true, noteRo: 'Ezra folosește Holocronul Sith, Kanan îl întâlnește pe Bendu (cel din mijlocul Forței), și apare GRAND ADMIRAL THRAWN!' },
      { order: 39, code: 'REB-S3E02', title: 'Steps Into Shadow: Part 2', essentialEp: true, noteRo: 'Kanan și Ezra se reconciliază și recuperează Holocronul.' },
      { order: 40, code: 'REB-S3E03', title: 'The Holocrons of Fate', essentialEp: true, noteRo: 'Maul fuzionează Holocronul Jedi cu cel Sith și descoperă că OB-WAN KENOBI este în viață pe planeta cu doi sori!' },
      { order: 41, code: 'REB-S3E04', title: 'The Antilles Extraction', noteRo: 'Sabine îl extrage pe tânărul pilot imperial dezertor Wedge Antilles (eroul din Trilogia Originală!).' },
      { order: 42, code: 'REB-S3E05', title: 'Hera’s Heroes', essentialEp: true, noteRo: 'Thrawn ocupă casa ancestrală a Herei pe Ryloth și îi studiază Kalikori-ul familial pentru a-i înțelege sufletul.' },
      { order: 43, code: 'REB-S3E06', title: 'The Last Battle', noteRo: 'Rex, Kanan și Ezra poartă „ultima bătălie a Războiului Clonelor” împotriva generalului droid Kalani pe Agamar.' },
      { order: 44, code: 'REB-S3E07', title: 'Imperial Super Commandos', noteRo: 'Fenn Rau și Sabine îl înfruntă pe trădătorul Mandalorian Gar Saxon.' },
      { order: 45, code: 'REB-S3E08', title: 'Iron Squadron', noteRo: 'Nepotul Comandantului Sato și Thrawn.' },
      { order: 46, code: 'REB-S3E09', title: 'The Wynkahthu Job', noteRo: 'Hondo și Azmorigan pe o navă cargo imperială.' },
      { order: 47, code: 'REB-S3E10', title: 'An Inside Man', essentialEp: true, noteRo: 'Thrawn vizitează fabrica din Lothal; Kallus se dezvăluie ca noul agent rebel „Fulcrum”!' },
      { order: 48, code: 'REB-S3E11', title: 'Visions and Voices', essentialEp: true, noteRo: 'Ritualul lui Maul pe Dathomir: Sabine recuperează sabia neagră DARKSABER!' },
      { order: 49, code: 'REB-S3E12', title: 'Ghosts of Geonosis: Part 1', essentialEp: true, noteRo: 'Echipajul Ghost face echipă cu SAW GERRERA pe Geonosis pustiită pentru a afla ce construia Imperiul acolo.' },
      { order: 50, code: 'REB-S3E13', title: 'Ghosts of Geonosis: Part 2', essentialEp: true, noteRo: 'Ultimul Geonosian („Klik-Klak”) desenează în nisip forma Stelei Morții; cearta dintre Saw Gerrera și rebeli!' },
      { order: 51, code: 'REB-S3E14', title: 'Warhead', noteRo: 'Zeb și Chopper întorc droidul infiltrator al lui Thrawn împotriva unui Star Destroyer.' },
      { order: 52, code: 'REB-S3E15', title: 'Trials of the Darksaber', essentialEp: true, noteRo: 'CAPODOPERĂ: Kanan o antrenează pe Sabine Wren cu Darksaber-ul și o forțează să-și înfrunte trauma familiei.' },
      { order: 53, code: 'REB-S3E16', title: 'Legacy of Mandalore', essentialEp: true, noteRo: 'Sabine se întoarce acasă pe Krownest și îl învinge în duel pe viceregele imperial Gar Saxon.' },
      { order: 54, code: 'REB-S3E17', title: 'Through Imperial Eyes', essentialEp: true, noteRo: 'Thriller de spionaj cu Kallus și Thrawn la bordul Chimaerei (apariția Colonelului Yularen din ISB!).' },
      { order: 55, code: 'REB-S3E18', title: 'Secret Cargo', essentialEp: true, noteRo: 'SINCRONIZARE CU ANDOR S2E09: Echipajul Ghost o preia pe MON MOTHMA pe drumul dinspre Coruscant și transmite nașterea oficială a Alianței Rebele deasupra Dantooine!' },
      { order: 56, code: 'REB-S3E19', title: 'Double Agent Droid', noteRo: 'Chopper și AP-5 îl salvează pe Wedge de spionii imperiali.' },
      { order: 57, code: 'REB-S3E20', title: 'Twin Suns', essentialEp: true, noteRo: 'CAPODOPERĂ ABSOLUTĂ: Ultimul duel de 3 mișcări în lumina focului de tabără pe Tatooine dintre OBI-WAN KENOBI și MAUL!' },
      { order: 58, code: 'REB-S3E21', title: 'Zero Hour: Part 1', essentialEp: true, noteRo: 'Thrawn descoperă baza secretă de pe Atollon și lansează asediul flotei imperiale!' },
      { order: 59, code: 'REB-S3E22', title: 'Zero Hour: Part 2', essentialEp: true, noteRo: 'Sacrificiul Comandantului Sato, furtuna dezlănțuită de Bendu și retragerea supraviețuitorilor pe Yavin 4!' }
    ]
  },
  {
    id: 'rebels-s4',
    year: '1 BBY (și Epilog post-4 ABY)',
    yearSort: -1.3,
    titleRo: 'Sezonul 4: Bo-Katan primește Darksaber, World Between Worlds & Eliberarea Lothal (Ep. 60–75)',
    essential: true,
    noteRo: 'Ultimul sezon este un singur arc narativ continuu în 1 BBY: sacrificiul lui Kanan, salvarea lui Ahsoka în World Between Worlds și dispariția lui Ezra cu Thrawn — cu epilogul care duce direct în serialul Ahsoka!',
    episodes: [
      { order: 60, code: 'REB-S4E01', title: 'Heroes of Mandalore: Part 1', essentialEp: true, noteRo: 'Sabine, Ezra, Kanan și Bo-Katan Kryze luptă pe Mandalore împotriva propriei arme create de Sabine („The Duchess”).' },
      { order: 61, code: 'REB-S4E02', title: 'Heroes of Mandalore: Part 2', essentialEp: true, noteRo: 'Sabine distruge arma și îi oferă legitim sabia Darksaber lui BO-KATAN KRYZE pentru a uni Mandalore!' },
      { order: 62, code: 'REB-S4E03', title: 'In the Name of the Rebellion: Part 1', essentialEp: true, noteRo: 'Pe Yavin 4! Cearta aprinsă prin hologramă dintre Mon Mothma și Saw Gerrera.' },
      { order: 63, code: 'REB-S4E04', title: 'In the Name of the Rebellion: Part 2', essentialEp: true, noteRo: 'Saw, Ezra și Sabine descoperă un imens cristal kyber transportat secret de Imperiu pentru Steaua Morții!' },
      { order: 64, code: 'REB-S4E05', title: 'The Occupation', essentialEp: true, noteRo: 'Echipajul se întoarce incognito pe un Lothal devastat ecologic de fabricile Imperiului.' },
      { order: 65, code: 'REB-S4E06', title: 'Flight of the Defender', essentialEp: true, noteRo: 'Ezra și Sabine fură datele prototipului TIE Defender Elite sub privirea lui Thrawn și prima apariție a lupului Loth-wolf.' },
      { order: 66, code: 'REB-S4E07', title: 'Kindred', essentialEp: true, noteRo: 'Lupii mistici Loth-wolves transportă echipajul prin tuneluri ale Forței pe cealaltă parte a planetei.' },
      { order: 67, code: 'REB-S4E08', title: 'Crawler Commandeers', noteRo: 'Trimiterea planurilor TIE Defender către comandamentul Alianței de pe Yavin 4.' },
      { order: 68, code: 'REB-S4E09', title: 'Rebel Assault', essentialEp: true, noteRo: 'Asaltul aerian al escadrilei Herei asupra Lothal eșuează, iar Hera este capturată de Guvernatorul Pryce și Rukh!' },
      { order: 69, code: 'REB-S4E10', title: 'Jedi Night', essentialEp: true, noteRo: 'CAPODOPERĂ TRAGICĂ: Kanan Jarrus își recapătă vederea în ultima secundă înainte de a-și da viața pentru a-i salva pe Hera, Ezra și Sabine.' },
      { order: 70, code: 'REB-S4E11', title: 'DUME', essentialEp: true, noteRo: 'Durerea familiei Ghost și apariția uriașului Loth-wolf „Dume” care îi dezvăluie lui Ezra că Imperiul sapă la Templul Jedi.' },
      { order: 71, code: 'REB-S4E12', title: 'Wolves and a Door', essentialEp: true, noteRo: 'Pictura murală a Zeilor din Mortis (Tatăl, Fiul și Fiica) se mișcă și îi deschide lui Ezra poarta mistică!' },
      { order: 72, code: 'REB-S4E13', title: 'A World Between Worlds', essentialEp: true, noteRo: 'CAPODOPERĂ MISTICĂ: Ezra pășește în afara timpului, o trage pe Ahsoka Tano din duelul cu Vader de pe Malachor și îi rezistă vrăjitoriei Împăratului Palpatine!' },
      { order: 73, code: 'REB-S4E14', title: 'A Fool’s Hope', essentialEp: true, noteRo: 'Rex, Kallus, Hondo, Melch, Gregor și Wolffe vin pe Lothal pentru ultima bătălie a lui Ezra.' },
      { order: 74, code: 'REB-S4E15', title: 'Family Reunion – and Farewell: Part 1', essentialEp: true, noteRo: 'Planul genial al lui Ezra de a ridica domul imperial; Thrawn bombardează capitala și îl duce pe Ezra în fața hologramei lui Palpatine.' },
      { order: 75, code: 'REB-S4E16', title: 'Family Reunion – and Farewell: Part 2', essentialEp: true, noteRo: 'FINALUL LEGENDAR: Balenele Purrgil răspund chemării lui Ezra și îi poartă pe el și pe Thrawn în altă galaxie! Epilog post-Endor: Ahsoka cea Albă vine după Sabine pentru a-l căuta pe Ezra (începutul serialului AHSOKA!).' }
    ]
  }
];

export const ALL_ANDOR_EPISODES = ANDOR_ARCS.flatMap((arc) =>
  arc.episodes.map((ep) => ({
    ...ep,
    arcId: arc.id,
    arcTitleRo: arc.titleRo,
    year: arc.year,
    isEssential: true
  }))
);

export const ALL_REBELS_EPISODES = REBELS_ARCS.flatMap((arc) =>
  arc.episodes.map((ep) => ({
    ...ep,
    arcId: arc.id,
    arcTitleRo: arc.titleRo,
    year: arc.year,
    isEssential: Boolean(ep.essentialEp)
  }))
);

// Ordinea intercalată pe ani (5 BBY -> 0 BBY) pentru maratonul perfect al Nașterii Rebeliunii!
export const REBELLION_INTERLEAVED_STEPS = [
  {
    step: 1,
    year: '5 BBY (Toamna)',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Sezonul 1 complet (Ep. 1–12)',
    whyRo: 'Nașterea clandestină a rețelei lui Luthen Rael, jaful de pe Aldhani (care determină Imperiul să înăsprească controlul în toată galaxia), Narkina 5 și revolta de pe Ferrix.'
  },
  {
    step: 2,
    year: '5 BBY – 4 BBY',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Sezonul 1 complet (Ep. 1–15)',
    whyRo: 'În paralel în Outer Rim, pe Lothal, celula Ghost își începe loviturile vizibile, Bail Organa și Ahsoka Tano („Fulcrum”) conectează primele celule în flota Phoenix.'
  },
  {
    step: 3,
    year: '4 BBY',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Sezonul 2, Episoadele 1–3 (Arcul anului 4 BBY)',
    whyRo: 'Krennic lansează planul secret de extragere a Kalkite-ului de pe Ghorman pentru Steaua Morții; primele facțiuni neorganizate de pe Yavin 4.'
  },
  {
    step: 4,
    year: '4 BBY – 3 BBY',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Sezonul 2 complet (Ep. 1–22)',
    whyRo: 'Vader atacă flota Phoenix, Rex se alătură rebelilor, Leia livrează corvetele Hammerhead, iar pe Malachor are loc duelul sfâșietor Ahsoka vs. Darth Vader.'
  },
  {
    step: 5,
    year: '3 BBY',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Sezonul 2, Episoadele 4–6 (Arcul anului 3 BBY)',
    whyRo: 'ISB pregătește capcana insurgentă de pe Ghorman, în timp ce Saw Gerrera radicalizează lupta asimetrică.'
  },
  {
    step: 6,
    year: '2 BBY (Partea I)',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Sezonul 3, Episoadele 1–17',
    whyRo: 'Intrarea Marelui Amiral Thrawn în scenă, Saw Gerrera pe Geonosis (primul indiciu vizual al Stelei Morții pentru rebeli) și antrenamentul lui Sabine cu Darksaber.'
  },
  {
    step: 7,
    year: '2 BBY (Momentul Istoric Central!)',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Sezonul 2, Episoadele 7–9 („Who Are You?” & „Welcome to the Rebellion”)',
    whyRo: 'Masacrul de pe Ghorman determină discursul exploziv al lui Mon Mothma în Senatul de pe Coruscant și extracția ei de urgență de către Cassian Andor!'
  },
  {
    step: 8,
    year: '2 BBY (Continuare Directă!)',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Sezonul 3, Episoadele 18–22 („Secret Cargo”, „Twin Suns” & „Zero Hour”)',
    whyRo: 'IMEDIAT după Andor S2E09: Echipajul Ghost o preia în spațiu pe Mon Mothma pentru al doilea ei discurs (cel de unificare a flotei deasupra Dantooine)! Urmează duelul Obi-Wan vs. Maul și mutarea supraviețuitorilor de pe Atollon direct pe YAVIN 4!'
  },
  {
    step: 9,
    year: '1 BBY (Partea I)',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Sezonul 4 complet (Ep. 1–16, fără a confunda epilogul post-Endor)',
    whyRo: 'Din baza Yavin 4 (unde îi vedem pe Mon Mothma și ruptura cu Saw Gerrera), echipajul Ghost pleacă să elibereze Lothal — explicând exact de ce Kanan, Ezra și Thrawn NU sunt prezenți în Rogue One și Trilogia Originală (în timp ce Hera și Chopper rămân pe Yavin 4 și apar în Rogue One!).'
  },
  {
    step: 10,
    year: '1 BBY (Ultimele zile)',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Sezonul 2, Episoadele 10–12 („Jedha, Kyber, Erso”)',
    whyRo: 'Sacrificiul lui Luthen Rael pentru a transmite cuvintele „Jedha, Kyber, Galen Erso, Death Star” către Yavin 4; în ultimul cadru, Cassian urcă pe navă spre Kafrene.'
  },
  {
    step: 11,
    year: '1 BBY → 0 BBY',
    series: 'Rogue One',
    badgeColor: '#22d3ee',
    range: 'Filmul Rogue One: A Star Wars Story (urmat la 10 minute distanță de Episode IV: A New Hope!)',
    whyRo: 'Cassian aterizează pe Kafrene, o găsește pe Jyn Erso, pe Yavin 4 se aude la difuzor „General Syndulla” și vedem Chopper + nava Ghost deasupra Scarif, iar planurile ajung în mâinile Prințesei Leia!'
  }
];
