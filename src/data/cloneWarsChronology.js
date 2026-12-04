// Ordinea cronologică oficială StarWars.com pentru Star Wars: The Clone Wars
// 1 Film (2008) + toate cele 133 episoade (Sezoanele 1–7) = 134 intrări grupate pe arcuri narative,
// plus note de intercalare cu Tales of the Jedi.

export const CLONE_WARS_ARCS = [
  {
    id: 'arc-christophsis',
    titleRo: '1. Bătălia de pe Christophsis & Sosirea lui Ahsoka Tano',
    year: '22 BBY',
    essential: true,
    noteRo:
      'Aici este cel mai faimos salt cronologic al serialului! Deși filmul a apărut în 2008, două episoade din Sezoanele 2 și 1 au loc chiar înaintea lui, în timpul asediului de pe Christophsis.',
    bonusTieIn: 'Opțional înainte: Tales of the Jedi S1E01 („Life and Death” — copilăria lui Ahsoka, 35 BBY)',
    episodes: [
      { order: 1, code: 'S2E16', title: 'Cat and Mouse', noteRo: 'Anakin și Amiralul Yularen sparg blocada Amiralului Trench deasupra Christophsis.' },
      { order: 2, code: 'S1E16', title: 'Hidden Enemy', noteRo: 'Anakin, Obi-Wan și Rex descoperă un trădător printre clone chiar înainte de sosirea lui Ahsoka.' },
      { order: 3, code: 'FILM', title: 'Star Wars: The Clone Wars (Film, 2008)', isFilm: true, noteRo: 'Ahsoka Tano devine Padawanul lui Anakin Skywalker; misiunea de salvare a fiului lui Jabba the Hutt.' }
    ]
  },
  {
    id: 'arc-domino-ryloth-early',
    titleRo: '2. Antrenamentul Domino Squad & Primele Campanii',
    year: '22 BBY',
    essential: true,
    noteRo:
      'Episodul S3E01 este esențial: aici îi cunoaștem ca recruți pe Kamino pe Fives, Echo, Hevy, Droidbait și Cutup (Domino Squad), înainte de episodul lor eroic din Sezonul 1 (S1E05)!',
    episodes: [
      { order: 4, code: 'S3E01', title: 'Clone Cadets', essentialEp: true, noteRo: 'Originea Domino Squad (Fives, Echo, Hevy) pe Kamino sub privirea Shaak Ti.' },
      { order: 5, code: 'S3E03', title: 'Supply Lines', noteRo: 'Preludiul campaniei de pe Ryloth: sacrificiul Maestrului Ima-Gun Di și diplomația lui Bail Organa.' },
      { order: 6, code: 'S1E01', title: 'Ambush', noteRo: 'Maestrul Yoda și trei clone țin piept unei întregi divizii a lui Ventress pe Toydaria.' },
      { order: 7, code: 'S1E02', title: 'Rising Malevolence', noteRo: 'Anakin și Ahsoka îl salvează pe Maestrul Plo Koon de super-arma lui Grievous.' },
      { order: 8, code: 'S1E03', title: 'Shadow of Malevolence', noteRo: 'Escadrila Shadow a lui Anakin atacă nava Malevolence.' },
      { order: 9, code: 'S1E04', title: 'Destroy Malevolence', noteRo: 'Distrugerea navei amiral Malevolence și salvarea lui Padmé.' },
      { order: 10, code: 'S1E05', title: 'Rookies', essentialEp: true, noteRo: 'Continuarea directă la S3E01! Rex și Cody apără stația Rishi alături de Hevy, Fives și Echo.' }
    ]
  },
  {
    id: 'arc-s1-campaigns',
    titleRo: '3. Misiuni Jedi, Grievous, Piratul Hondo & Eliberarea Ryloth',
    year: '22 BBY – 21 BBY',
    essential: false,
    noteRo:
      'Arcuri variate din primul an de război; ultimele 3 episoade (Campania de pe Ryloth) sunt esențiale și o introduc pe planeta natală a Herei Syndulla și a tatălui ei, Cham Syndulla!',
    episodes: [
      { order: 11, code: 'S1E06', title: 'Downfall of a Droid', noteRo: 'R2-D2 se pierde în spațiu cu memoria tactică a lui Anakin intactă.' },
      { order: 12, code: 'S1E07', title: 'Duel of the Droids', noteRo: 'Misiune de infiltrare pe stația Skytop pentru recuperarea lui R2-D2.' },
      { order: 13, code: 'S1E08', title: 'Bombad Jedi', noteRo: 'Padmé și C-3PO pe Rodia.' },
      { order: 14, code: 'S1E09', title: 'Cloak of Darkness', essentialEp: true, noteRo: 'Ahsoka și Luminara Unduli o păzesc pe Nute Gunray împotriva lui Ventress și a trădătorului Argyus.' },
      { order: 15, code: 'S1E10', title: 'Lair of Grievous', essentialEp: true, noteRo: 'Kit Fisto și fostul său Padawan Nahdar Vebb pătrund în fortăreața Generalului Grievous.' },
      { order: 16, code: 'S1E11', title: 'Dooku Captured', noteRo: 'Prima apariție a celebrului pirat Hondo Ohnaka, care îl capturează pe Dooku!' },
      { order: 17, code: 'S1E12', title: 'The Gungan General', noteRo: 'Anakin, Obi-Wan și Dooku sunt legați împreună în celula piraților pe Florrum.' },
      { order: 18, code: 'S1E13', title: 'Jedi Crash', noteRo: 'Anakin este grav rănit; Ahsoka și Aayla Secura aterizează forțat pe Maridun.' },
      { order: 19, code: 'S1E14', title: 'Defenders of Peace', noteRo: 'Apărarea satului Lurmen împotriva noii arme defoliatoare separatiste.' },
      { order: 20, code: 'S1E15', title: 'Trespass', essentialEp: true, noteRo: 'Rex, Obi-Wan și Anakin pe planeta înghețată Orto Plutonia — un episod excelent despre ordine abuzive.' },
      { order: 21, code: 'S1E17', title: 'Blue Shadow Virus', noteRo: 'Complot biologic subteran pe Naboo.' },
      { order: 22, code: 'S1E18', title: 'Mystery of a Thousand Moons', noteRo: 'Anakin și Obi-Wan caută antidotul pe Iego.' },
      { order: 23, code: 'S1E19', title: 'Storm over Ryloth', essentialEp: true, noteRo: 'Ahsoka pierde o escadrilă din nesupunere și învață prima lecție dură de comandă.' },
      { order: 24, code: 'S1E20', title: 'Innocents of Ryloth', essentialEp: true, noteRo: 'Clonele Waxer și Boil se împrietenesc cu o fetiță Twi’lek (Numa, care reapare adultă în Rebels!).' },
      { order: 25, code: 'S1E21', title: 'Liberty on Ryloth', essentialEp: true, noteRo: 'Mace Windu și rebelul Cham Syndulla (tatăl Herei!) eliberează capitala Ryloth.' }
    ]
  },
  {
    id: 'arc-holocron-zillo',
    titleRo: '4. Furtul Holocronului (Cad Bane) & Bestia Zillo',
    year: '21 BBY',
    essential: true,
    noteRo:
      'Cad Bane își face debutul cronologic furând lista copiilor sensibili la Forță chiar din Templul Jedi, iar Palpatine ordonă în secret clonarea indestructibilei Bestii Zillo (fir continuat în The Bad Batch!).',
    episodes: [
      { order: 26, code: 'S2E01', title: 'Holocron Heist', essentialEp: true, noteRo: 'Cad Bane se infiltrează în Templul Jedi de pe Coruscant la ordinul lui Darth Sidious.' },
      { order: 27, code: 'S2E02', title: 'Cargo of Doom', essentialEp: true, noteRo: 'Luptă în gravitație zero pentru recuperarea Holocronului și a cristalului de memorie.' },
      { order: 28, code: 'S2E03', title: 'Children of the Force', essentialEp: true, noteRo: 'Anakin și Ahsoka salvează copiii sensibili la Forță din baza vulcanică de pe Mustafar.' },
      { order: 29, code: 'S2E17', title: 'Bounty Hunters', noteRo: 'Omagiu adus lui Akira Kurosawa (Cei Șapte Samurai) pe Felucia, cu Embo și Hondo.' },
      { order: 30, code: 'S2E18', title: 'The Zillo Beast', noteRo: 'O bombă pe Malastare trezește un monstru străvechi cu solzi imuni la săbiile laser.' },
      { order: 31, code: 'S2E19', title: 'The Zillo Beast Strikes Back', noteRo: 'Bestia Zillo evadează pe Coruscant și simte natura malefică a Cancelarului Palpatine.' }
    ]
  },
  {
    id: 'arc-second-geonosis',
    titleRo: '5. A Doua Bătălie de pe Geonosis & Dezeratorul Clonă',
    year: '21 BBY',
    essential: true,
    noteRo:
      'Unul dintre cele mai intense arcuri de război pur („Landing at Point Rain”), urmat de teroarea paraziților Geonosieni (unde Barriss Offee o atacă pe Ahsoka) și de întâlnirea lui Rex cu clona dezertor Cut Lawquane.',
    bonusTieIn: 'Opțional: Tales of the Jedi S1E05 („Practice Makes Perfect” — antrenamentul dur al lui Anakin pentru Ahsoka cu clonele Legiunii 501)',
    episodes: [
      { order: 32, code: 'S2E04', title: 'Senate Spy', noteRo: 'Padmé îl spionează pe Senatorul Rush Clovis și descoperă noua fabrică de droizi de pe Geonosis.' },
      { order: 33, code: 'S2E05', title: 'Landing at Point Rain', essentialEp: true, noteRo: 'Debarcare aeriană infernală pe Geonosis — unul dintre cele mai spectaculoase episoade de acțiune.' },
      { order: 34, code: 'S2E06', title: 'Weapons Factory', essentialEp: true, noteRo: 'Ahsoka și Padawanul Barriss Offee distrug super-tancurile din interiorul fabricii.' },
      { order: 35, code: 'S2E07', title: 'Legacy of Terror', noteRo: 'Luminara este capturată de Regina Karina în catacombele de pe Geonosis.' },
      { order: 36, code: 'S2E08', title: 'Brain Invaders', essentialEp: true, noteRo: 'Viermii paraziți preiau mințile clonelor și a lui Barriss Offee la bordul fregatei medicale.' },
      { order: 37, code: 'S2E09', title: 'Grievous Intrigue', noteRo: 'Obi-Wan și Adi Gallia îl salvează pe Maestrul Eeth Koth din mâinile lui Grievous.' },
      { order: 38, code: 'S2E10', title: 'The Deserter', essentialEp: true, noteRo: 'Rex este rănit pe Saleucami și întâlnește o clonă care și-a întemeiat o familie (reapare în The Bad Batch!).' },
      { order: 39, code: 'S2E11', title: 'Lightsaber Lost', noteRo: 'Ahsoka își pierde sabia în lumea interlopă de pe Coruscant și e îndrumată de bătrânul Maestru Tera Sinube.' }
    ]
  },
  {
    id: 'arc-mandalore-boba-kamino',
    titleRo: '6. Complotul de pe Mandalore, Răzbunarea lui Boba Fett & Apărarea Kamino',
    year: '21 BBY',
    essential: true,
    noteRo:
      'Fundamentul pentru The Mandalorian, Rebels și Ahsoka: aflăm trecutul romantic al lui Obi-Wan cu Ducesa Satine Kryze, vedem Darksaber-ul pentru prima oară în mâinile lui Pre Vizsla, iar Fives și Echo devin soldați ARC pe Kamino!',
    episodes: [
      { order: 40, code: 'S2E12', title: 'The Mandalore Plot', essentialEp: true, noteRo: 'Obi-Wan pe Mandalore: prima apariție din istorie a sabiei negre Darksaber și a grupării Death Watch!' },
      { order: 41, code: 'S2E13', title: 'Voyage of Temptation', essentialEp: true, noteRo: 'Obi-Wan mărturisește că ar fi părăsit Ordinul Jedi dacă Satine i-ar fi cerut-o.' },
      { order: 42, code: 'S2E14', title: 'Duchess of Mandalore', essentialEp: true, noteRo: 'Satine este vânată pe Coruscant în timp ce Palpatine încearcă să justifice ocuparea Mandalore.' },
      { order: 43, code: 'S2E20', title: 'Death Trap', essentialEp: true, noteRo: 'Tânărul Boba Fett se infiltrează printre cadeții clonă pentru a-l asasina pe Mace Windu.' },
      { order: 44, code: 'S2E21', title: 'R2 Come Home', essentialEp: true, noteRo: 'Anakin și Mace Windu sunt prinși sub dărâmături de Boba Fett și Aurra Sing.' },
      { order: 45, code: 'S2E22', title: 'Lethal Trackdown', essentialEp: true, noteRo: 'Plo Koon și Ahsoka îl capturează pe Boba Fett pe Florrum.' },
      { order: 46, code: 'S3E05', title: 'Corruption', noteRo: 'Padmé vizitează Mandalore și descoperă o rețea de contrabandă care otrăvește școlile.' },
      { order: 47, code: 'S3E06', title: 'The Academy', noteRo: 'Ahsoka predă sub acoperire la Academia Regală din Mandalore și demască trădarea prim-ministrului Almec.' },
      { order: 48, code: 'S3E07', title: 'Assassin', noteRo: 'Ahsoka are viziuni în Forță despre tentativa lui Aurra Sing de a o asasina pe Padmé pe Alderaan.' },
      { order: 49, code: 'S3E02', title: 'ARC Troopers', essentialEp: true, noteRo: 'Grievous și Ventress atacă Kamino! Sacrificiul lui 99 și promovarea lui Fives și Echo ca ARC Troopers.' }
    ]
  },
  {
    id: 'arc-politics-ziro',
    titleRo: '7. Intrigi în Senat, Criza Ostaticilor & Pace Sabotată',
    year: '21 BBY',
    essential: false,
    noteRo:
      'Observați cum S1E22 („Hostage Crisis”) stă de fapt tocmai la poziția #52, încadrat perfect între pregătirea lui Cad Bane (S3E08) și urmărirea lui Ziro the Hutt (S3E09), iar S2E15 închide trilogia politică!',
    episodes: [
      { order: 50, code: 'S3E04', title: 'Sphere of Influence', noteRo: 'Ahsoka și Baronul Papanoida îi salvează fiicele răpite de Federația Comerțului.' },
      { order: 51, code: 'S3E08', title: 'Evil Plans', noteRo: 'Cad Bane îi răpește pe C-3PO și R2-D2 pentru a obține planurile clădirii Senatului.' },
      { order: 52, code: 'S1E22', title: 'Hostage Crisis', essentialEp: true, noteRo: 'Cad Bane ia ostatici senatorii (inclusiv Padmé și Anakin fără sabie!) pentru a-l elibera pe Ziro the Hutt.' },
      { order: 53, code: 'S3E09', title: 'Hunt for Ziro', noteRo: 'Obi-Wan și Quinlan Vos îl urmăresc pe Ziro pe Nal Hutta și Teth împotriva lui Cad Bane.' },
      { order: 54, code: 'S3E10', title: 'Heroes on Both Sides', essentialEp: true, noteRo: 'Ahsoka și Padmé călătoresc în secret în capitala Separatistă Raxus și descoperă că există oameni buni în ambele tabere.' },
      { order: 55, code: 'S3E11', title: 'Pursuit of Peace', noteRo: 'Dooku și Palpatine sabotează inițiativa de pace a lui Padmé, Bail Organa și Onaconda Farr.' },
      { order: 56, code: 'S2E15', title: 'Senate Murders', noteRo: 'Investigația asasinării Senatorului Onaconda Farr în Senat.' }
    ]
  },
  {
    id: 'arc-nightsisters-mortis-citadel',
    titleRo: '8. Surorile Nopții, Zeii din Mortis, Citadela (Tarkin!) & Chewbacca',
    year: '20 BBY',
    essential: true,
    noteRo:
      'Aici serialul atinge maturitatea absolută (cu noile modele vizuale pentru Anakin, Obi-Wan și Ahsoka): trădarea lui Ventress, nașterea lui Savage Opress, revelațiile mistice de pe Mortis (esențiale pentru Rebels și Ahsoka!) și prima întâlnire dintre Anakin și Căpitanul Tarkin.',
    episodes: [
      { order: 57, code: 'S3E12', title: 'Nightsisters', essentialEp: true, noteRo: 'Sidious îi ordonă lui Dooku să o elimine pe Ventress; ea caută ajutorul Mamei Talzin pe Dathomir.' },
      { order: 58, code: 'S3E13', title: 'Monster', essentialEp: true, noteRo: 'Nightsisters îl transformă prin magie întunecată pe Savage Opress, fratele lui Darth Maul!' },
      { order: 59, code: 'S3E14', title: 'Witches of the Mist', essentialEp: true, noteRo: 'Duel în trei (Dooku vs. Ventress vs. Savage) și primul indiciu că Darth Maul trăiește în Outer Rim!' },
      { order: 60, code: 'S3E15', title: 'Overlords', essentialEp: true, noteRo: 'Anakin, Obi-Wan și Ahsoka ajung pe tărâmul mistic Mortis — Tatăl îl testează pe Anakin ca Alesul.' },
      { order: 61, code: 'S3E16', title: 'Altar of Mortis', essentialEp: true, noteRo: 'Fiul (Întunericul) o corupe pe Ahsoka; Fiica (Lumina) își sacrifică esența pentru a-i reda viața lui Ahsoka (de aici bufnița Morai!).' },
      { order: 62, code: 'S3E17', title: 'Ghosts of Mortis', essentialEp: true, noteRo: 'Fiul îi arată lui Anakin viitorul său ca Darth Vader înainte ca Tatăl să-i șteargă acea viziune.' },
      { order: 63, code: 'S3E18', title: 'The Citadel', essentialEp: true, noteRo: 'Anakin, Obi-Wan, Ahsoka, Rex, Fives și Echo se infiltrează în închisoarea Citadela pentru a-l salva pe Even Piell și Căpitanul Tarkin!' },
      { order: 64, code: 'S3E19', title: 'Counter Attack', essentialEp: true, noteRo: 'Evadarea din Citadela condusă de Osi Sobeck și aparentul sacrificiu al lui Echo.' },
      { order: 65, code: 'S3E20', title: 'Citadel Rescue', essentialEp: true, noteRo: 'Anakin și Tarkin descoperă că au viziuni surprinzător de asemănătoare despre război — prefigurând relația Vader–Tarkin!' },
      { order: 66, code: 'S3E21', title: 'Padawan Lost', noteRo: 'Ahsoka este răpită și vânată ca trofeu pe o lună a vânătorilor Trandoshani.' },
      { order: 67, code: 'S3E22', title: 'Wookiee Hunt', noteRo: 'Ahsoka face echipă cu Chewbacca pentru a înfrânge vânătorii Trandoshani!' }
    ]
  },
  {
    id: 'arc-umbara-kadavo',
    titleRo: '9. Mon Cala, Coșmarul de pe Umbara & Sclavii Imperiului Zygerrian',
    year: '20 BBY',
    essential: true,
    noteRo:
      'Arcul Umbara (S4E07–S4E10) este considerat unanim unul dintre cele mai bune 3 arcuri din toată istoria Star Wars: un film de război întunecat despre Rex, Fives și Legiunea 501 sub comanda trădătorului General Pong Krell.',
    episodes: [
      { order: 68, code: 'S4E01', title: 'Water War', noteRo: 'Război civil subacvatic pe Mon Cala (cu tânărul Căpitan Ackbar!).' },
      { order: 69, code: 'S4E02', title: 'Gungan Attack', noteRo: 'Armata Gungană sare în ajutorul prințului Lee-Char pe Mon Cala.' },
      { order: 70, code: 'S4E03', title: 'Prisoners', noteRo: 'Unificarea Mon Calamari și Quarren împotriva separatistului Riff Tamson.' },
      { order: 71, code: 'S4E04', title: 'Shadow Warrior', noteRo: 'Schimb dramatic de prizonieri între Gungani și Generalul Grievous pe Naboo.' },
      { order: 72, code: 'S4E05', title: 'Mercy Mission', noteRo: 'Aventura suprarealistă a lui R2-D2 și C-3PO pe Aleen.' },
      { order: 73, code: 'S4E06', title: 'Nomad Droids', noteRo: 'Odiseea comică a lui R2-D2 și C-3PO prin galaxie.' },
      { order: 74, code: 'S4E07', title: 'Darkness on Umbara', essentialEp: true, noteRo: 'CAPODOPERĂ: Anakin e chemat pe Coruscant, iar Legiunea 501 trece sub comanda nemilosului General Jedi Pong Krell.' },
      { order: 75, code: 'S4E08', title: 'The General', essentialEp: true, noteRo: 'Rex este sfâșiat între datoria de soldat și viețile fraților săi trimiși la măcel frontal.' },
      { order: 76, code: 'S4E09', title: 'Plan of Dissent', essentialEp: true, noteRo: 'Fives, Jesse și Hardcase încalcă ordinele lui Krell și sunt condamnați la execuție.' },
      { order: 77, code: 'S4E10', title: 'Carnage of Krell', essentialEp: true, noteRo: 'Tragedie sfâșietoare de foc fratricid între Legiunea 501 și Batalionul 212 și revolta clonelor împotriva lui Krell!' },
      { order: 78, code: 'S4E11', title: 'Kidnapped', essentialEp: true, noteRo: 'Imperiul sclavagist Zygerrian răpește o întreagă colonie Togruta — declanșând furia profundă a fostului sclav Anakin.' },
      { order: 79, code: 'S4E12', title: 'Slaves of the Republic', essentialEp: true, noteRo: 'Anakin, Ahsoka și Obi-Wan sub acoperire pe Zygerria; Obi-Wan este înrobit pe Kadavo.' },
      { order: 80, code: 'S4E13', title: 'Escape from Kadavo', essentialEp: true, noteRo: 'Eliberarea sclavilor de pe Kadavo și confruntarea lui Anakin cu trecutul său.' }
    ]
  },
  {
    id: 'arc-obiwan-undercover-maul-return',
    titleRo: '10. Bo-Katan, Obi-Wan sub Acoperire & Întoarcerea lui Darth Maul',
    year: '20 BBY',
    essential: true,
    noteRo:
      'Prima apariție a lui Bo-Katan Kryze (S4E14), fisura de neîncredere dintre Anakin și Consiliul Jedi când Obi-Wan își înscenează propria moarte, masacrul Surorilor Nopții pe Dathomir și revenirea șocantă a lui Darth Maul!',
    episodes: [
      { order: 81, code: 'S4E14', title: 'A Friend in Need', essentialEp: true, noteRo: 'Lux Bonteri și Ahsoka dau peste Death Watch pe Carlac — prima apariție din Canon a lui Bo-Katan Kryze!' },
      { order: 82, code: 'S4E15', title: 'Deception', essentialEp: true, noteRo: 'Obi-Wan își înscenează moartea (fără ca Anakin să știe adevărul!) și îi ia chipul asasinului Rako Hardeen.' },
      { order: 83, code: 'S4E16', title: 'Friends and Enemies', essentialEp: true, noteRo: 'Anakin, orbit de durere și furie, îi vânează pe Cad Bane și pe Obi-Wan deghizat.' },
      { order: 84, code: 'S4E17', title: 'The Box', essentialEp: true, noteRo: 'Obi-Wan supraviețuiește cubului mortal al lui Moralo Eval alături de cei mai letali vânători din galaxie.' },
      { order: 85, code: 'S4E18', title: 'Crisis on Naboo', essentialEp: true, noteRo: 'Deconspirarea complotului lui Dooku de a-l răpi pe Palpatine — Anakin nu mai are încredere deplină în Consiliu.' },
      { order: 86, code: 'S4E19', title: 'Massacre', essentialEp: true, noteRo: 'Generalul Grievous extermină clanul Nightsisters pe Dathomir (evenimentul care o marchează și pe Morgan Elsbeth din Ahsoka!).' },
      { order: 87, code: 'S4E20', title: 'Bounty', essentialEp: true, noteRo: 'Ventress, rămasă fără clan, lucrează ca vânător de recompense în echipa tânărului Boba Fett și Bossk.' },
      { order: 88, code: 'S4E21', title: 'Brothers', essentialEp: true, noteRo: 'Savage Opress îl găsește pe Lotho Minor pe fratele său înnebunit și mutilat: DARTH MAUL!' },
      { order: 89, code: 'S4E22', title: 'Revenge', essentialEp: true, noteRo: 'Mother Talzin îi restaurează mintea și picioarele cibernetice lui Maul; Obi-Wan și Ventress fac echipă împotriva fraților!' }
    ]
  },
  {
    id: 'arc-onderon-younglings-droids',
    titleRo: '11. Rebelii de pe Onderon (Originea lui Saw Gerrera!), Cristalele Kyber & Gregor',
    year: '20 BBY – 19 BBY',
    essential: true,
    noteRo:
      'Atenție la ordine: S5E01 („Revival”) a fost difuzat primul ca premieră de sezon, dar cronologic are loc abia la poziția #102, chiar înainte ca Maul să fie găsit de Death Watch! Până atunci vedem nașterea lui Saw Gerrera pe Onderon (vital pentru Andor și Rogue One!).',
    episodes: [
      { order: 90, code: 'S5E02', title: 'A War on Two Fronts', essentialEp: true, noteRo: 'Anakin, Obi-Wan, Ahsoka și Rex îi antrenează pe rebelii de pe Onderon conduși de Steela și SAW GERRERA!' },
      { order: 91, code: 'S5E03', title: 'Front Runners', essentialEp: true, noteRo: 'Insurgența urbană din capitala Iziz — tiparul viitoarei Alianțe Rebele.' },
      { order: 92, code: 'S5E04', title: 'The Soft War', essentialEp: true, noteRo: 'Saw Gerrera este capturat încercând să-l salveze singur pe adevăratul rege; apare generalul tactic Kalani.' },
      { order: 93, code: 'S5E05', title: 'Tipping Points', essentialEp: true, noteRo: 'Eliberarea Onderonului și tragedia morții Steelei Gerrera — trauma care îl transformă pe Saw pentru totdeauna.' },
      { order: 94, code: 'S5E06', title: 'The Gathering', essentialEp: true, noteRo: 'Ahsoka și Yoda duc un grup de Younglings pe planeta sacră Ilum pentru a-și găsi cristalele kyber.' },
      { order: 95, code: 'S5E07', title: 'A Test of Strength', noteRo: 'Droidul profesor Huyang (același Huyang din serialul Ahsoka, jucat tot de David Tennant!) îi ajută să-și construiască săbiile.' },
      { order: 96, code: 'S5E08', title: 'Bound for Rescue', noteRo: 'Tinerii Jedi se deghizează la circ pentru a o salva pe Ahsoka de pirații lui Hondo.' },
      { order: 97, code: 'S5E09', title: 'A Necessary Bond', noteRo: 'Grievous atacă baza lui Hondo pe Florrum.' },
      { order: 98, code: 'S5E10', title: 'Secret Weapons', noteRo: 'D-Squad: R2-D2 și colonelul Meebur Gascon într-o misiune de spionaj.' },
      { order: 99, code: 'S5E11', title: 'A Sunny Day in the Void', noteRo: 'Eșuați în deșertul orbitor de pe Abafar.' },
      { order: 100, code: 'S5E12', title: 'Missing in Action', essentialEp: true, noteRo: 'Pe Abafar îl descoperă pe comando-ul clonă amnezic GREGOR (care reapare în The Bad Batch și Star Wars Rebels!).' },
      { order: 101, code: 'S5E13', title: 'Point of No Return', noteRo: 'R2-D2 oprește nava-bombă separatistă deasupra conferinței strategice a Republicii.' }
    ]
  },
  {
    id: 'arc-maul-mandalore-ahsoka-trial',
    titleRo: '12. Imperiul Criminal al lui Maul pe Mandalore & Plecarea lui Ahsoka din Ordin',
    year: '19 BBY',
    essential: true,
    noteRo:
      'Două capodopere consecutive fără cusur: Maul unește Shadow Collective, câștigă Darksaber-ul, cucerește Mandalore și îl înfruntă pe Darth Sidious; imediat după, Templul Jedi este bombardat și Ahsoka Tano este trădată și judecată pe nedrept.',
    episodes: [
      { order: 102, code: 'S5E01', title: 'Revival', essentialEp: true, noteRo: 'Obi-Wan și Adi Gallia îi înfruntă pe Maul și Savage pe Florrum; pirații le doboară nava în spațiu.' },
      { order: 103, code: 'S5E14', title: 'Eminence', essentialEp: true, noteRo: 'Pre Vizsla și Bo-Katan îi salvează pe Maul și Savage; formarea sindicatului Shadow Collective (Black Sun, Pykes, Hutts).' },
      { order: 104, code: 'S5E15', title: 'Shades of Reason', essentialEp: true, noteRo: 'Cucerirea Mandalore și duelul legendar Maul vs. Pre Vizsla pentru Darksaber; Bo-Katan refuză să i se supună lui Maul!' },
      { order: 105, code: 'S5E16', title: 'The Lawless', essentialEp: true, noteRo: 'CAPODOPERĂ: Moartea Ducesei Satine în brațele lui Obi-Wan, război civil în Sundari și duelul colosal Darth Sidious vs. Maul & Savage!' },
      { order: 106, code: 'S5E17', title: 'Sabotage', essentialEp: true, noteRo: 'Un atentat cu bombă zguduie Templul Jedi de pe Coruscant; Anakin și Ahsoka conduc ancheta.' },
      { order: 107, code: 'S5E18', title: 'The Jedi Who Knew Too Much', essentialEp: true, noteRo: 'Ahsoka este înscenată pentru crimă și fuge în nivelurile subterane urmărită de Amiralul Tarkin și Anakin.' },
      { order: 108, code: 'S5E19', title: 'To Catch a Jedi', essentialEp: true, noteRo: 'Ahsoka face o alianță temporară cu Asajj Ventress pe Nivelul 1313 pentru a găsi adevăratul vinovat.' },
      { order: 109, code: 'S5E20', title: 'The Wrong Jedi', essentialEp: true, noteRo: 'CAPODOPERĂ: Excluderea lui Ahsoka din Ordin, demascarea lui Barriss Offee de către Anakin și refuzul sfâșietor al lui Ahsoka de a se întoarce.' }
    ]
  },
  {
    id: 'arc-lost-missions-s6',
    titleRo: '13. Conspirația Ordinului 66 (Fives), Misterul Sifo-Dyas & Călătoria lui Yoda',
    year: '19 BBY',
    essential: true,
    noteRo:
      'Sezonul 6 („The Lost Missions”): ARC Trooperul Fives descoperă cipurile biologice implantate în creierul fiecărei clone, Jedi-ii află prea târziu că Tyranus este Dooku, iar Qui-Gon Jinn îl ghidează pe Yoda spre Dagobah și Moraband.',
    episodes: [
      { order: 110, code: 'S6E01', title: 'The Unknown', essentialEp: true, noteRo: 'Cipul clonelor se activează prematur în soldatul Tup, care ucide o Maestră Jedi în plină luptă pe Ringo Vinda.' },
      { order: 111, code: 'S6E02', title: 'Conspiracy', essentialEp: true, noteRo: 'Fives și droidul AZI-3 investighează în secret laboratorul de pe Kamino.' },
      { order: 112, code: 'S6E03', title: 'Fugitive', essentialEp: true, noteRo: 'Fives își scoate propriul cip inhibitor și descoperă adevărul terifiant despre Ordinul 66!' },
      { order: 113, code: 'S6E04', title: 'Orders', essentialEp: true, noteRo: 'Palpatine îi înscenează lui Fives o tentativă de asasinat; avertismentul disperat al lui Fives către Anakin și Rex îi va salva viața lui Ahsoka!' },
      { order: 114, code: 'S6E05', title: 'An Old Friend', noteRo: 'Padmé descoperă pe Scipio corupția Clanului Bancar Intergalactic.' },
      { order: 115, code: 'S6E06', title: 'The Rise of Clovis', noteRo: 'Gelozia explozivă a lui Anakin față de Rush Clovis.' },
      { order: 116, code: 'S6E07', title: 'Crisis at the Heart', noteRo: 'Palpatine preia controlul absolut asupra băncilor galaxiei.' },
      { order: 117, code: 'S6E08', title: 'The Disappeared, Part I', noteRo: 'Mace Windu și Jar Jar Binks investighează dispariția maeștrilor de pe Bardotta.' },
      { order: 118, code: 'S6E09', title: 'The Disappeared, Part II', noteRo: 'Confruntarea finală a lui Mace Windu cu ritualul Mamei Talzin.' },
      { order: 119, code: 'S6E10', title: 'The Lost One', essentialEp: true, noteRo: 'Obi-Wan și Anakin găsesc sabia lui Sifo-Dyas și află că Dooku este Darth Tyranus — cel care a comandat armata de clone!' },
      { order: 120, code: 'S6E11', title: 'Voices', essentialEp: true, noteRo: 'Vocea lui Qui-Gon Jinn din lumea de dincolo îl cheamă pe Yoda spre planeta Dagobah.' },
      { order: 121, code: 'S6E12', title: 'Destiny', essentialEp: true, noteRo: 'Încercările Preoteselor Forței: Yoda își înfruntă propria umbră și are o viziune a Ordinului 66.' },
      { order: 122, code: 'S6E13', title: 'Sacrifice', essentialEp: true, noteRo: 'Yoda călătorește pe lumea străveche Sith Moraband (Korriban) și rezistă iluziei vrăjitoriei lui Darth Sidious.' }
    ]
  },
  {
    id: 'arc-season-7-finale',
    titleRo: '14. Sezonul Final: Ahsoka în Subteran, Bad Batch & Asediul de pe Mandalore',
    year: '19 BBY (Simultan cu Episode III: Revenge of the Sith!)',
    essential: true,
    noteRo:
      'Observați ordinea oficială din Sezonul 7: arcul surorilor Martez (S7E05–08) are loc ÎNAINTE de arcul Bad Batch (S7E01–04)! Iar ultimele 4 episoade („Siege of Mandalore”, S7E09–12) formează un film de 90 de minute care se petrece în paralel, oră cu oră, cu Revenge of the Sith!',
    bonusTieIn: 'După S7E12 urmează: Tales of the Jedi S1E06 („Resolve” — Ahsoka la înmormântarea lui Padmé Amidala și întâlnirea cu un Inchizitor)',
    episodes: [
      { order: 123, code: 'S7E05', title: 'Gone with a Trace', noteRo: 'Ahsoka, acum civil pe Nivelul 1313 din Coruscant, le întâlnește pe surorile Trace și Rafa Martez.' },
      { order: 124, code: 'S7E06', title: 'Deal No Deal', noteRo: 'Un transport de mirodenie pe Kessel pentru Sindicatul Pyke merge prost.' },
      { order: 125, code: 'S7E07', title: 'Dangerous Debt', noteRo: 'Capturate de Pykes pe Oba Diah, Ahsoka îl zărește pe Maul conducând din umbră Shadow Collective!' },
      { order: 126, code: 'S7E08', title: 'Together Again', essentialEp: true, noteRo: 'Bo-Katan Kryze o recrutează pe Ahsoka pentru a elibera împreună Mandalore de sub Maul.' },
      { order: 127, code: 'S7E01', title: 'The Bad Batch', essentialEp: true, noteRo: 'Rex și Cody apelează la Clone Force 99 (Hunter, Wrecker, Tech, Crosshair), bănuind că Echo încă trăiește!' },
      { order: 128, code: 'S7E02', title: 'A Distant Echo', essentialEp: true, noteRo: 'Anakin (care vorbește în secret prin hologramă cu Padmé însărcinată!) și Rex îl salvează pe Echo de pe Skako Minor.' },
      { order: 129, code: 'S7E03', title: 'On the Wings of Keeradaks', noteRo: 'Evadarea de pe Skako Minor alături de Bad Batch.' },
      { order: 130, code: 'S7E04', title: 'Unfinished Business', essentialEp: true, noteRo: 'Victoria pe Anaxes și decizia lui Echo de a se alătura echipei Clone Force 99.' },
      { order: 131, code: 'S7E09', title: 'Old Friends Not Forgotten', essentialEp: true, noteRo: 'CAPODOPERĂ FINALĂ (Partea I): Ultima revedere dintre Anakin și Ahsoka înainte ca el să plece să-l salveze pe Palpatine (începutul din Episode III!); asaltul aerian pe Mandalore.' },
      { order: 132, code: 'S7E10', title: 'The Phantom Apprentice', essentialEp: true, noteRo: 'CAPODOPERĂ FINALĂ (Partea II): Maul îi dezvăluie lui Ahsoka planul lui Sidious pentru Anakin Skywalker; duelul legendar Ahsoka vs. Maul în sala tronului!' },
      { order: 133, code: 'S7E11', title: 'Shattered', essentialEp: true, noteRo: 'CAPODOPERĂ FINALĂ (Partea III): Ahsoka simte în Forță căderea lui Anakin; Ordinul 66 este declanșat la bordul crucișătorului, Rex plângând încearcă să reziste cipului: „Find him... Fives!”' },
      { order: 134, code: 'S7E12', title: 'Victory and Death', essentialEp: true, noteRo: 'CAPODOPERĂ FINALĂ (Partea IV): Prăbușirea navei Venator, mormintele clonelor Legiunii 501 și scena tăcută finală cu Darth Vader găsind sabia lui Ahsoka în zăpadă.' }
    ]
  }
];

export const ALL_CLONE_WARS_EPISODES = CLONE_WARS_ARCS.flatMap((arc) =>
  arc.episodes.map((ep) => ({
    ...ep,
    arcId: arc.id,
    arcTitleRo: arc.titleRo,
    year: arc.year,
    isEssential: Boolean(arc.essential || ep.essentialEp || ep.isFilm)
  }))
);
