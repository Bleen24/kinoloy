export const CHARACTERS = [
  {
    id: 'luke-skywalker',
    name: 'Luke Skywalker',
    titleRo: 'The Last Jedi Knight & Hero of Yavin',
    faction: 'Rebel Alliance / Jedi Order',
    alignment: 'jedi',
    color: '#10b981',
    species: 'Human',
    homeworld: 'Tatooine',
    weapon: 'Blue lightsaber (Anakin’s), later green-bladed lightsaber built on Tatooine',
    lifespan: '19 BBY – post-New Republic',
    bioRo:
      'Raised as a moisture farmer on Tatooine under Obi-Wan Kenobi’s quiet watch, Luke destroys the first Death Star at Yavin, trains under Yoda on Dagobah, and refuses to strike down his own father before the Emperor — redeeming Anakin Skywalker. During the New Republic era, he briefly trains Grogu.',
    keyQuote: '"I am a Jedi, like my father before me."'
  },
  {
    id: 'darth-vader',
    name: 'Darth Vader',
    titleRo: 'Dark Lord of the Sith & Supreme Commander of the Imperial Fleet',
    faction: 'Galactic Empire / Sith Order',
    alignment: 'sith',
    color: '#ef4444',
    species: 'Human (Cyborg)',
    homeworld: 'Tatooine (Fortress on Mustafar)',
    weapon: 'Red-bladed lightsaber with a bled kyber crystal',
    lifespan: '19 BBY (transformation) – 4 ABY',
    bioRo:
      'The tragic embodiment of Anakin Skywalker’s fall: maimed on Mustafar and encased in black life-support armor, Vader serves as Emperor Palpatine’s iron fist — hunting down surviving Jedi (Obi-Wan, Kanan, Ezra, and Ahsoka on Malachor), cutting through Rebels at Scarif, and leading the assault on Hoth until his love for his son Luke brings him back to the light above Endor.',
    keyQuote: '"No. I am your father."'
  },
  {
    id: 'anakin-skywalker',
    name: 'Anakin Skywalker',
    titleRo: 'The Chosen One & Jedi General of the 501st Legion',
    faction: 'Jedi Order / Galactic Republic',
    alignment: 'jedi',
    color: '#38bdf8',
    species: 'Human',
    homeworld: 'Tatooine',
    weapon: 'Blue lightsaber',
    lifespan: '41 BBY – 4 ABY',
    bioRo:
      'Discovered as an enslaved child on Tatooine by Qui-Gon Jinn, Anakin becomes the boldest, most unconventional Jedi General of the Clone Wars, mentor to Ahsoka Tano, and commanding officer beside Captain Rex. His visceral terror of losing his secret wife, Padmé Amidala, is exploited by Palpatine to turn him into Darth Vader — yet his Force spirit returns years later to complete Ahsoka’s training.',
    keyQuote: '"Live, or die, Snips."'
  },
  {
    id: 'leia-organa',
    name: 'Leia Organa',
    titleRo: 'Princess of Alderaan & Leader of the Rebel Alliance',
    faction: 'Rebel Alliance / New Republic',
    alignment: 'rebel',
    color: '#f97316',
    species: 'Human',
    homeworld: 'Polis Massa / Alderaan',
    weapon: 'Defender sporting blaster & political/military strategy',
    lifespan: '19 BBY – post-New Republic',
    bioRo:
      'Luke’s twin sister, adopted by Senator Bail Organa. Even at age ten she displays fearless resolve when rescued by Obi-Wan Kenobi. She receives the stolen Death Star plans moments after the Battle of Scarif, withstands interrogation by Vader and Tarkin, commands the evacuation of Hoth, and spearheads the strike on Endor.',
    keyQuote: '"Help me, Obi-Wan Kenobi. You’re my only hope."'
  },
  {
    id: 'han-solo',
    name: 'Han Solo',
    titleRo: 'Captain of the Millennium Falcon & Rebel General',
    faction: 'Smuggler / Rebel Alliance',
    alignment: 'rebel',
    color: '#f59e0b',
    species: 'Human',
    homeworld: 'Corellia',
    weapon: 'Modified DL-44 heavy blaster pistol',
    lifespan: '32 BBY – post-New Republic',
    bioRo:
      'A street orphan from industrial Corellia and former Imperial cadet who defects after freeing Chewbacca. Evolving from a cynical smuggler chasing credits into a selfless hero, Han swoops in at the Battle of Yavin to save Luke’s life, endures carbonite freezing on Bespin, and brings down the Death Star’s shield generator on Endor.',
    keyQuote: '"Never tell me the odds!"'
  },
  {
    id: 'cassian-andor',
    name: 'Cassian Andor',
    titleRo: 'Rebel Intelligence Officer & Co-Leader of Rogue One',
    faction: 'Axis Network / Rebel Alliance',
    alignment: 'rebel',
    color: '#f97316',
    species: 'Human',
    homeworld: 'Kenari (raised on Ferrix)',
    weapon: 'Modular MW-20 Bryar blaster pistol',
    lifespan: 'c. 31 BBY – 0 BBY (Scarif)',
    bioRo:
      'The beating heart of the Rebellion’s covert shadow war: recruited by Luthen Rael for the Aldhani heist, forged in the hell of Narkina 5’s Imperial prison complex, and galvanized by the Ferrix uprising into a dedicated Rebel operative. After four years of clandestine missions (4–1 BBY), Cassian joins Jyn Erso on Scarif, giving his life so Luke and Leia might have a fighting chance.',
    keyQuote: '"I’d rather die trying to take them down than die giving them what they want."'
  },
  {
    id: 'luthen-rael',
    name: 'Luthen Rael',
    titleRo: 'Shadow Architect of the Rebellion ("Axis")',
    faction: 'Covert Rebel Network',
    alignment: 'rebel',
    color: '#fb923c',
    species: 'Human',
    homeworld: 'Unknown (Antiquities gallery on Coruscant)',
    weapon: 'Heavily armed Fondor Haulcraft outfitted with lethal countermeasures',
    lifespan: 'Active during Reign of the Empire & Age of Rebellion',
    bioRo:
      'Behind the polished persona of a Coruscant antiquities dealer, Luthen Rael orchestrates and bankrolls the earliest real strikes against the Empire alongside his indispensable lieutenant Kleya Marki and Senator Mon Mothma — clear-eyed in sacrificing his own soul for a sunrise he knows he will never live to see.',
    keyQuote: '"I burn my life to make a sunrise that I know I’ll never see."'
  },
  {
    id: 'mon-mothma',
    name: 'Mon Mothma',
    titleRo: 'Senator of Chandrila, Alliance Leader & New Republic Chancellor',
    faction: 'Imperial Senate / Rebel Alliance / New Republic',
    alignment: 'rebel',
    color: '#38bdf8',
    species: 'Human',
    homeworld: 'Chandrila',
    weapon: 'Statecraft, moral courage, and covert resistance financing',
    lifespan: '46 BBY – post-New Republic',
    bioRo:
      'The unifying political stateswoman of the galaxy: an ally of Padmé and Bail Organa during the Clone Wars, she walks a suffocating double life on Coruscant in Andor while secretly funding Luthen’s network. In 2 BBY, following the Ghorman Massacre, she denounces Palpatine on the Senate floor, escapes with Cassian’s help and the Ghost crew (Rebels), and leads the Alliance at Yavin and Endor before serving as Chancellor of the New Republic (Ahsoka).',
    keyQuote: '"The monster that will come for us all soon enough is Emperor Palpatine!"'
  },
  {
    id: 'dedra-meero',
    name: 'Dedra Meero',
    titleRo: 'ISB Supervisor (Imperial Security Bureau)',
    faction: 'Galactic Empire (ISB)',
    alignment: 'empire',
    color: '#94a3b8',
    species: 'Human',
    homeworld: 'Coruscant (Imperial kinder-block)',
    weapon: 'ISB surveillance, interrogation, and pattern analysis',
    lifespan: 'Imperial Era',
    bioRo:
      'One of Star Wars’ sharpest and most chilling non-Sith antagonists: methodical, relentless, and fiercely ambitious, Dedra Meero is the lone ISB officer to connect scattered Imperial equipment thefts into proof of a coordinated rebel network ("Axis"), obsessively hunting both Cassian Andor and Luthen Rael.',
    keyQuote: '"Systems either change or die."'
  },
  {
    id: 'kino-loy',
    name: 'Kino Loy',
    titleRo: 'Unit Five-Two-D Floor Manager on Narkina 5',
    faction: 'Narkina 5 Prison Uprising',
    alignment: 'rebel',
    color: '#f97316',
    species: 'Human',
    homeworld: 'Unknown',
    weapon: 'His commanding voice over the prison intercom',
    lifespan: 'Active in 5 BBY',
    bioRo:
      'Convinced at first that strict compliance with Imperial prison quotas will earn him freedom, Kino learns the devastating truth that no inmate ever leaves Narkina 5 alive. Alongside Cassian Andor, he rallies 5,000 prisoners into an unforgettable breakout — knowing all along he cannot swim.',
    keyQuote: '"One way out! ... I can’t swim."'
  },
  {
    id: 'jyn-erso',
    name: 'Jyn Erso',
    titleRo: 'Strike Leader of Rogue One ("Stardust")',
    faction: 'Rebel Alliance',
    alignment: 'rebel',
    color: '#f97316',
    species: 'Human',
    homeworld: 'Vallt (raised on Lah’mu and by Saw Gerrera)',
    weapon: 'Collapsible tonfa baton and A180 blaster',
    lifespan: '21 BBY – 0 BBY (Scarif)',
    bioRo:
      'Daughter of scientist Galen Erso and hardened former protégé of extremist Saw Gerrera. Upon hearing her father’s holographic message revealing the hidden reactor flaw inside the Death Star, Jyn rallies wavering Rebels and transmits the schematics from atop the Scarif Citadel tower.',
    keyQuote: '"Rebellions are built on hope."'
  },
  {
    id: 'k-2so',
    name: 'K-2SO',
    titleRo: 'Reprogrammed Imperial Security Droid',
    faction: 'Rebel Alliance',
    alignment: 'rebel',
    color: '#60a5fa',
    species: 'KX-series security droid',
    homeworld: 'Imperial factory (reprogrammed by Cassian Andor)',
    weapon: 'Immense physical strength, Imperial clearance codes, and deadpan sarcasm',
    lifespan: 'Heroically destroyed on Scarif in 0 BBY',
    bioRo:
      'Cassian Andor’s inseparable companion, whose reprogramming stripped away every filter of polite tact. He sacrifices himself holding off Stormtroopers outside the Scarif data vault so Jyn and Cassian can locate the "Stardust" file.',
    keyQuote: '"Congratulations. You are being rescued. Please do not resist."'
  },
  {
    id: 'ahsoka-tano',
    name: 'Ahsoka Tano',
    titleRo: 'Former Padawan to Anakin, "Fulcrum" & Force Wanderer',
    faction: 'Jedi Order (formerly) / Fulcrum Network / New Republic',
    alignment: 'jedi',
    color: '#e2e8f0',
    species: 'Togruta',
    homeworld: 'Shili',
    weapon: 'Dual lightsabers (green in Clone Wars, blue on Mandalore, later purified white blades)',
    lifespan: '36 BBY – active in the New Republic',
    bioRo:
      'The connective thread of Dave Filoni’s Star Wars storytelling: Anakin Skywalker’s spirited Padawan during the Clone Wars, she walks away from the Jedi Order after being framed, captures Maul at the Siege of Mandalore, and survives Order 66 alongside Rex. She later coordinates early Rebel cells as "Fulcrum" in Rebels, duels her fallen master Darth Vader on Malachor, counsels Din Djarin and Grogu, and voyages to distant Peridea to stop Thrawn’s return.',
    keyQuote: '"I am no Jedi."'
  },
  {
    id: 'obi-wan-kenobi',
    name: 'Obi-Wan Kenobi',
    titleRo: 'Jedi High Council Master & Guardian of Luke ("Ben")',
    faction: 'Jedi Order / Rebel Alliance',
    alignment: 'jedi',
    color: '#38bdf8',
    species: 'Human',
    homeworld: 'Stewjon',
    weapon: 'Blue lightsaber (Unmatched master of Form III – Soresu)',
    lifespan: '57 BBY – 0 BBY',
    bioRo:
      'Apprentice to Qui-Gon Jinn, the first Jedi in a millennium to defeat a Sith Lord (Maul on Naboo), and mentor and brother-in-arms to Anakin Skywalker. After the heartbreak of Mustafar, he spends nineteen years in the Tatooine desert watching over Luke, rescues young Leia in 9 BBY, brings Maul’s lifelong vendetta to a quiet close in Rebels (2 BBY), and becomes one with the Force aboard the Death Star.',
    keyQuote: '"Hello there."'
  },
  {
    id: 'captain-rex',
    name: 'Captain Rex (CT-7567)',
    titleRo: 'Clone Captain of the 501st Legion & Rebel Commander',
    faction: 'Grand Army of the Republic / Rebel Alliance',
    alignment: 'jedi',
    color: '#3b82f6',
    species: 'Human (Jango Fett Clone)',
    homeworld: 'Kamino',
    weapon: 'Dual customized DC-17 hand blasters',
    lifespan: '32 BBY – active through the Battle of Endor (4 ABY)',
    bioRo:
      'Anakin Skywalker and Ahsoka Tano’s most loyal comrade-in-arms. Thanks to Fives’s sacrifice, Ahsoka manages to extract Rex’s inhibitor chip mid-Order 66. Rex goes on to aid Clone Force 99 (The Bad Batch), join Phoenix Cell in Rebels, and fight on the forest moon at the Battle of Endor.',
    keyQuote: '"In my book, experience outranks everything."'
  },
  {
    id: 'ezra-bridger',
    name: 'Ezra Bridger',
    titleRo: 'Jedi Knight of Lothal (Spectre-6)',
    faction: 'Phoenix Cell / Rebel Alliance',
    alignment: 'jedi',
    color: '#38bdf8',
    species: 'Human',
    homeworld: 'Lothal',
    weapon: 'Blue blaster-saber hybrid, later green lightsaber (and a new blue saber in Ahsoka)',
    lifespan: '19 BBY (born on Empire Day itself) – active in the New Republic',
    bioRo:
      'A street-smart Lothal orphan trained by Kanan Jarrus, gifted with an extraordinary Force bond with living creatures — including hyperspace-traveling Purrgil. In 1 BBY, Ezra sacrifices his homecoming to hurl Thrawn’s fleet into deep hyperspace and liberate Lothal, before being found ten years later on Peridea by Sabine and Ahsoka.',
    keyQuote: '"How we choose to fight is just as important as what we fight for."'
  },
  {
    id: 'kanan-jarrus',
    name: 'Kanan Jarrus (Caleb Dume)',
    titleRo: 'Order 66 Jedi Survivor (Spectre-1)',
    faction: 'Jedi Order / Phoenix Cell',
    alignment: 'jedi',
    color: '#38bdf8',
    species: 'Human',
    homeworld: 'Coruscant',
    weapon: 'Two-piece modular blue lightsaber',
    lifespan: '33 BBY – 1 BBY (Lothal)',
    bioRo:
      'Former Padawan to Master Depa Billaba, saved by her sacrifice during Order 66 (depicted in The Bad Batch). After years hiding what he was, Kanan takes Ezra Bridger as his Padawan and — even after being blinded by Maul on Malachor — attains profound harmony with the Force prior to his heroic sacrifice on Lothal.',
    keyQuote: '"In the absence of sight, my vision has become clearer."'
  },
  {
    id: 'hera-syndulla',
    name: 'Hera Syndulla',
    titleRo: 'Captain of the Ghost & Rebel / New Republic General',
    faction: 'Phoenix Cell / Rebel Alliance / New Republic',
    alignment: 'rebel',
    color: '#10b981',
    species: 'Twi’lek',
    homeworld: 'Ryloth',
    weapon: 'Peerless piloting aboard the Ghost & Blurrg-1120 holdout blaster',
    lifespan: '29 BBY – active in the New Republic',
    bioRo:
      'Daughter of Ryloth resistance leader Cham Syndulla, Hera is the warm, resolute heart of the Ghost crew and one of the finest pilots in the galaxy. She flies in the Battle of Scarif (where the Ghost fights in orbit and "General Syndulla" is paged over the Yavin 4 intercom in Rogue One!), fights at Endor, and stands squarely behind Ahsoka against Thrawn’s return.',
    keyQuote: '"If all you do is fight for your own life, then your life is worth nothing!"'
  },
  {
    id: 'sabine-wren',
    name: 'Sabine Wren',
    titleRo: 'Mandalorian Warrior of Clan Wren & Apprentice to Ahsoka',
    faction: 'Clan Wren / Phoenix Cell / New Republic',
    alignment: 'mandalorian',
    color: '#a855f7',
    species: 'Human (Mandalorian)',
    homeworld: 'Mandalore (Krownest)',
    weapon: 'Custom-painted beskar armor, dual WESTAR-35 blasters, the Darksaber (formerly), and Ezra’s green lightsaber',
    lifespan: '21 BBY – active in the New Republic',
    bioRo:
      'Weapons prodigy, graffiti artist, and former Imperial cadet haunted by the superweapon she designed that was turned on her own people. In Rebels she wields the Darksaber before entrusting it to Bo-Katan Kryze to unite Mandalore; in Ahsoka she awakens her connection to the Force and tracks down Ezra on Peridea.',
    keyQuote: '"My armor wasn’t made to conform. It reflects who I am."'
  },
  {
    id: 'thrawn',
    name: 'Grand Admiral Thrawn',
    titleRo: 'Imperial Grand Admiral & Heir to the Empire',
    faction: 'Chiss Ascendancy / Galactic Empire',
    alignment: 'empire',
    color: '#3b82f6',
    species: 'Chiss (Mitth’raw’nuruodo)',
    homeworld: 'Csilla',
    weapon: 'Cold strategic genius, study of enemy art, and the Star Destroyer Chimaera',
    lifespan: 'Active across Reign of the Empire, Age of Rebellion & New Republic',
    bioRo:
      'The Empire’s deadliest military mind: unlike Tarkin or Vader, Thrawn never wastes lives out of impulsive cruelty, instead dissecting his adversaries’ art, culture, and psychology to anticipate every move. He nearly annihilates Phoenix Squadron in Rebels before Ezra exiles him to Peridea — from where he makes his triumphant return at the close of Ahsoka Season 1.',
    keyQuote: '"To defeat an enemy, you must know them. Not simply their battle tactics, but their history, philosophy, art."'
  },
  {
    id: 'din-djarin',
    name: 'Din Djarin (The Mandalorian)',
    titleRo: 'Bounty Hunter & Adoptive Father to Din Grogu',
    faction: 'Children of the Watch / United Mandalore',
    alignment: 'mandalorian',
    color: '#10b981',
    species: 'Human (Mandalorian Foundling)',
    homeworld: 'Aq Vetina (raised on Concordia)',
    weapon: 'Pure beskar armor, Amban phase-pulse blaster rifle, Darksaber (formerly), custom N-1 Starfighter',
    lifespan: 'c. 30 BBY – active in the New Republic',
    bioRo:
      'Rescued as a child by Mandalorian warriors during a Separatist droid raid, Din Djarin lives by the strict orthodox Creed: "This is the Way." Crossing paths with tiny Grogu reshapes his destiny completely: he sets aside dogma out of love for his child, wins the Darksaber from Moff Gideon, and helps Bo-Katan reclaim Mandalore.',
    keyQuote: '"Wherever I go, he goes. This is the Way."'
  },
  {
    id: 'grogu',
    name: 'Din Grogu',
    titleRo: 'Force-Sensitive Mandalorian Apprentice',
    faction: 'Clan Mudhorn (Din Djarin) / Former Jedi Temple Youngling',
    alignment: 'mandalorian',
    color: '#34d399',
    species: 'Yoda’s species',
    homeworld: 'Unknown (raised in the Jedi Temple on Coruscant)',
    weapon: 'Immense innate Force power and beskar chainmail rondel armor',
    lifespan: '41 BBY (born the exact same year as Anakin!) – active in the New Republic',
    bioRo:
      'Spirited out of the Jedi Temple on the night of Order 66 by Master Kelleran Beq, Grogu suppresses his memories for decades until Din Djarin finds him in 9 ABY. Though trained briefly by Luke Skywalker himself on Ossus (The Book of Boba Fett), Grogu chooses family with Din Djarin over the solitary path of a Jedi.',
    keyQuote: '"Patu!"'
  },
  {
    id: 'bo-katan-kryze',
    name: 'Bo-Katan Kryze',
    titleRo: 'Ruler of Mandalore & Wielder of the Darksaber',
    faction: 'House Kryze / Nite Owls / Mandalore',
    alignment: 'mandalorian',
    color: '#60a5fa',
    species: 'Human (Mandalorian)',
    homeworld: 'Mandalore',
    weapon: 'Dual WESTAR-35 blasters, wrist energy shield, and the Darksaber',
    lifespan: 'Active from the Clone Wars into the New Republic',
    bioRo:
      'Sister to pacifist Duchess Satine Kryze: once a lieutenant in the extremist Death Watch, she breaks ranks with Pre Vizsla when Maul seizes the throne and fights beside Ahsoka Tano in the Siege of Mandalore. After the Empire’s devastating Night of a Thousand Tears, Bo-Katan unites rival Mandalorian factions alongside Din Djarin in The Mandalorian Season 3.',
    keyQuote: '"Mandalore is strong when we are together!"'
  },
  {
    id: 'boba-fett',
    name: 'Boba Fett',
    titleRo: 'Legendary Bounty Hunter & Daimyo of Mos Espa',
    faction: 'Bounty Hunters / Boba Fett’s Gotra',
    alignment: 'mandalorian',
    color: '#10b981',
    species: 'Human (Unmodified clone of Jango Fett)',
    homeworld: 'Kamino',
    weapon: 'EE-3 carbine rifle, Jango’s inherited Mandalorian armor, jetpack missile, and Tusken gaffi stick',
    lifespan: '32 BBY – active in the New Republic',
    bioRo:
      'Having watched Mace Windu behead his father Jango Fett on Geonosis as a boy (Attack of the Clones), young Boba seeks vengeance during The Clone Wars under Aurra Sing and Cad Bane. He becomes Darth Vader’s premier bounty hunter (delivering Han Solo in Empire Strikes Back), survives the Sarlacc pit, and chooses a code of honor as Daimyo of Mos Espa.',
    keyQuote: '"Jabba ruled with fear. I intend to rule with respect."'
  },
  {
    id: 'maul',
    name: 'Maul (formerly Darth Maul)',
    titleRo: 'Former Sith Apprentice, Ruler of Mandalore & Head of Crimson Dawn',
    faction: 'Sith Order (formerly) / Shadow Collective / Crimson Dawn',
    alignment: 'sith',
    color: '#ef4444',
    species: 'Dathomirian Zabrak',
    homeworld: 'Dathomir',
    weapon: 'Double-bladed red lightsaber',
    lifespan: '54 BBY – 2 BBY (Tatooine)',
    bioRo:
      'One of Canon’s richest tragic arcs: bisected by Obi-Wan on Naboo moments after slaying Qui-Gon Jinn, Maul survives on pure hatred, is rescued by his brother Savage Opress in The Clone Wars, conquers the criminal underworld and Mandalore, murders Obi-Wan’s beloved Satine, and rules Crimson Dawn (Solo). He dies in Obi-Wan’s arms on Tatooine in Rebels, asking whether the boy Obi-Wan guards is the Chosen One who will avenge them both.',
    keyQuote: '"Tell me... is it the Chosen One? ... He will avenge us."'
  },
  {
    id: 'palpatine',
    name: 'Sheev Palpatine / Darth Sidious',
    titleRo: 'Supreme Chancellor of the Republic & Galactic Emperor',
    faction: 'Sith Order / Galactic Republic / Galactic Empire',
    alignment: 'sith',
    color: '#dc2626',
    species: 'Human',
    homeworld: 'Naboo',
    weapon: 'Force lightning, supreme political manipulation, and dual red lightsabers',
    lifespan: '84 BBY – 4 ABY (Endor)',
    bioRo:
      'The grand puppeteer of galactic history: engineering the Clone Wars from both sides at once (as wartime head of the Republic and secret Sith Master to Separatist leader Dooku), corrupting Anakin Skywalker, wiping out the Jedi via Order 66, and ruling the Galactic Empire through terror until Anakin hurls him into the second Death Star’s reactor shaft at Endor.',
    keyQuote: '"Unlimited power!"'
  },
  {
    id: 'yoda',
    name: 'Grand Master Yoda',
    titleRo: 'Grand Master of the Jedi Order Across Eight Centuries',
    faction: 'Jedi Order',
    alignment: 'jedi',
    color: '#22c55e',
    species: 'Unknown species',
    homeworld: 'Unknown (Exiled on Dagobah)',
    weapon: 'Green shoto lightsaber and transcendent mastery of the Force',
    lifespan: '896 BBY – 4 ABY',
    bioRo:
      'For more than eight hundred years — from The High Republic through the Republic’s fall — Yoda trains generations of Jedi. After his Senate duel with Darth Sidious and learning the secret of immortality from Qui-Gon Jinn’s spirit in The Clone Wars Season 6, Yoda retreats to Dagobah, guiding Ezra Bridger (through the Lothal Temple) and later training Luke Skywalker.',
    keyQuote: '"Luminous beings are we, not this crude matter."'
  },
  {
    id: 'padme-amidala',
    name: 'Padmé Amidala',
    titleRo: 'Queen and Senator of Naboo, Voice of Peace in the Senate',
    faction: 'Galactic Republic (Loyalist Peace Faction)',
    alignment: 'rebel',
    color: '#f472b6',
    species: 'Human',
    homeworld: 'Naboo',
    weapon: 'Chrome ELG-3A blaster pistol and unshakeable diplomatic courage',
    lifespan: '46 BBY – 19 BBY',
    bioRo:
      'Elected Queen of Naboo at just fourteen, Padmé fights tirelessly in the Senate alongside Bail Organa and Mon Mothma against runaway militarization and Palpatine’s creeping authoritarianism. Secretly married to Anakin Skywalker, she gives birth to twins Luke and Leia, insisting with her dying breath that there is still good in him.',
    keyQuote: '"So this is how liberty dies... with thunderous applause."'
  },
  {
    id: 'dooku',
    name: 'Count Dooku / Darth Tyranus',
    titleRo: 'Former Jedi Master, Count of Serenno & Separatist Head of State',
    faction: 'Jedi Order (formerly) / Confederacy of Independent Systems',
    alignment: 'sith',
    color: '#ef4444',
    species: 'Human',
    homeworld: 'Serenno',
    weapon: 'Curved-hilt red lightsaber (Grand practitioner of Form II – Makashi)',
    lifespan: '102 BBY – 19 BBY',
    bioRo:
      'Former Padawan to Yoda and Master to Qui-Gon Jinn. As Tales of the Jedi poignantly reveals, Dooku leaves the Order out of genuine disgust with Senate rot, only to become ensnared by Darth Sidious — commanding Separatist droid armies until his own Master betrays him to Anakin’s blade.',
    keyQuote: '"Twice the pride, double the fall."'
  },
  {
    id: 'qui-gon-jinn',
    name: 'Qui-Gon Jinn',
    titleRo: 'Maverick Jedi Master & Discoverer of Force Immortality',
    faction: 'Jedi Order',
    alignment: 'jedi',
    color: '#22c55e',
    species: 'Human',
    homeworld: 'Coruscant',
    weapon: 'Green lightsaber',
    lifespan: '80 BBY – 32 BBY (Naboo)',
    bioRo:
      'Apprentice to Count Dooku and Master to Obi-Wan Kenobi. Following the will of the Living Force over the Jedi Council’s rigid orthodoxy, Qui-Gon discovers Anakin Skywalker and becomes the first Jedi to preserve his consciousness beyond death, teaching both Yoda and Obi-Wan the path to becoming Force spirits.',
    keyQuote: '"Your focus determines your reality."'
  },
  {
    id: 'tarkin',
    name: 'Grand Moff Wilhuff Tarkin',
    titleRo: 'Governor of the Outer Rim & Commander of the Death Star',
    faction: 'Galactic Republic / Galactic Empire',
    alignment: 'empire',
    color: '#94a3b8',
    species: 'Human',
    homeworld: 'Eriadu',
    weapon: 'The Tarkin Doctrine (rule through fear of overwhelming force) and the Death Star',
    lifespan: '64 BBY – 0 BBY (Yavin)',
    bioRo:
      'Even during the Clone Wars — where he ruthlessly prosecutes Ahsoka Tano at her military tribunal — Tarkin scorns Jedi restraint and gravitates toward Palpatine and Anakin. Under the Empire he shutters the clone program (The Bad Batch), commandeers the Death Star from Director Krennic (Rogue One), and destroys Alderaan before perishing at the Battle of Yavin.',
    keyQuote: '"Fear will keep the local systems in line. Fear of this battle station."'
  },
  {
    id: 'saw-gerrera',
    name: 'Saw Gerrera',
    titleRo: 'Onderon Freedom Fighter & Leader of the Extremist Partisans',
    faction: 'Onderon Rebels / The Partisans',
    alignment: 'rebel',
    color: '#f59e0b',
    species: 'Human',
    homeworld: 'Onderon',
    weapon: 'Asymmetric guerrilla warfare, sabotage, and zero-compromise tactics',
    lifespan: 'Active from 20 BBY – 0 BBY (Jedha)',
    bioRo:
      'Trained in The Clone Wars by Anakin, Obi-Wan, Ahsoka, and Rex to liberate his homeworld of Onderon — a campaign that costs the life of his sister, Steela. Scarred by grief, Saw wages relentless war on the Empire across The Bad Batch, Andor, Rebels, and Rogue One with increasingly paranoid, brutal methods that alienate Mon Mothma’s Alliance, meeting his end in Jedha’s destruction.',
    keyQuote: '"Save the Rebellion! Save the dream!"'
  },
  {
    id: 'bail-organa',
    name: 'Bail Organa',
    titleRo: 'Viceroy of Alderaan & Co-Founder of the Rebel Alliance',
    faction: 'Galactic Republic / Rebel Alliance',
    alignment: 'rebel',
    color: '#60a5fa',
    species: 'Human',
    homeworld: 'Alderaan',
    weapon: 'Diplomatic statecraft and Alderaan’s consular fleet',
    lifespan: '67 BBY – 0 BBY (Alderaan)',
    bioRo:
      'Rescues Yoda and Obi-Wan amid Order 66, adopts and raises Princess Leia with wisdom and grace, bankrolls the earliest rebel cells (including Ahsoka’s Fulcrum network and Phoenix Squadron), and perishes on Alderaan when Tarkin unleashes the Death Star.',
    keyQuote: '"I would trust her with my life." (speaking of Leia in Rogue One)'
  },
  {
    id: 'lando-calrissian',
    name: 'Lando Calrissian',
    titleRo: 'Baron Administrator of Cloud City & Rebel General at Endor',
    faction: 'Cloud City / Rebel Alliance',
    alignment: 'rebel',
    color: '#fbbf24',
    species: 'Human',
    homeworld: 'Socorro',
    weapon: 'Effortless charm, sabacc mastery, and ace piloting at the helm of the Millennium Falcon',
    lifespan: 'Active from Solo into the New Republic',
    bioRo:
      'Original captain of the sleek Millennium Falcon (Solo). Forced by Darth Vader into betraying Han Solo on Cloud City to shield his citizens, Lando redeems himself by helping Leia and Chewbacca escape, infiltrating Jabba’s Palace, and piloting the Falcon into the second Death Star’s core to destroy it at Endor.',
    keyQuote: '"Here goes nothing!"'
  },
  {
    id: 'chewbacca',
    name: 'Chewbacca',
    titleRo: 'Wookiee Warrior & Co-Pilot of the Millennium Falcon',
    faction: 'Galactic Republic (Kashyyyk) / Rebel Alliance',
    alignment: 'rebel',
    color: '#d97706',
    species: 'Wookiee',
    homeworld: 'Kashyyyk',
    weapon: 'Wookiee bowcaster',
    lifespan: '200 BBY – post-New Republic',
    bioRo:
      'Fights alongside Grand Master Yoda in the Clone Wars (surviving Trandoshan captivity alongside Ahsoka in The Clone Wars and defending Kashyyyk in Revenge of the Sith). Freed from Imperial bondage by Han Solo (Solo), Chewbacca stands beside him as a lifelong brother through every battle of the Original Trilogy.',
    keyQuote: '"Rrrruuuurrrgh!"'
  },
  {
    id: 'mace-windu',
    name: 'Mace Windu',
    titleRo: 'Champion of the Jedi High Council',
    faction: 'Jedi Order',
    alignment: 'jedi',
    color: '#a855f7',
    species: 'Human',
    homeworld: 'Haruun Kal',
    weapon: 'Amethyst-bladed lightsaber (Creator of Form VII – Vaapad)',
    lifespan: '72 BBY – 19 BBY (Coruscant)',
    bioRo:
      'Second only to Yoda on the Jedi Council: he slays Jango Fett on Geonosis, though his stern mistrust of both Anakin and Ahsoka inadvertently deepens their alienation from the Order. He defeats Darth Sidious in lightsaber combat in Revenge of the Sith, only to be betrayed by Anakin at the decisive instant.',
    keyQuote: '"This party’s over."'
  },
  {
    id: 'cad-bane',
    name: 'Cad Bane',
    titleRo: 'Most Ruthless Bounty Hunter of the Clone Wars',
    faction: 'Hutt Clan / Separatists / Pyke Syndicate',
    alignment: 'empire',
    color: '#60a5fa',
    species: 'Duros',
    homeworld: 'Duro',
    weapon: 'Dual LL-30 blaster pistols, rocket boots, and wrist flamethrower',
    lifespan: '62 BBY – 9 ABY (Tatooine)',
    bioRo:
      'After Jango Fett’s death, Cad Bane reigns as the galaxy’s premier gun-for-hire: breaking into both the Jedi Temple and the Senate Building in The Clone Wars, hunting Omega in The Bad Batch, and mentoring young Boba Fett — who eventually guns him down in a classic frontier standoff in The Book of Boba Fett.',
    keyQuote: '"I’ll take on any job... for the right price."'
  },
  {
    id: 'moff-gideon',
    name: 'Moff Gideon',
    titleRo: 'Former ISB Officer & Architect of the Great Purge of Mandalore',
    faction: 'Imperial Remnant (Shadow Council)',
    alignment: 'empire',
    color: '#ef4444',
    species: 'Human',
    homeworld: 'Unknown',
    weapon: 'The Darksaber (seized during the Purge) and beskar-alloy Dark Trooper armor',
    lifespan: 'Active until c. 10 ABY (Mandalore)',
    bioRo:
      'The Imperial warlord behind the "Night of a Thousand Tears" that laid waste to Mandalore. He relentlessly hunts Grogu to harvest high-M-count blood for his secret Force-sensitive clone army before meeting his fiery defeat against Bo-Katan, Din Djarin, and Grogu on Mandalore.',
    keyQuote: '"You have something I want."'
  },
  {
    id: 'r2-d2',
    name: 'R2-D2',
    titleRo: 'Legendary Astromech Droid Who Saved the Galaxy Countless Times',
    faction: 'Naboo / Galactic Republic / Rebel Alliance / Luke Skywalker',
    alignment: 'jedi',
    color: '#3b82f6',
    species: 'R2-series astromech droid',
    homeworld: 'Naboo (Industrial Automaton)',
    weapon: 'Scomp-link hacking tools, booster rockets, electro-shock prod, and an unwiped memory!',
    lifespan: 'Present from 32 BBY into the New Republic',
    bioRo:
      'Living witness to the entire sweep of galactic history whose memory banks were never wiped: he saves Queen Amidala’s starship, flies beside Anakin throughout the Clone Wars, carries the Death Star plans from Princess Leia to Obi-Wan, and remains at Luke Skywalker’s side into The Mandalorian era.',
    keyQuote: '[Fearless beep-boop-whistle!]'
  },
  {
    id: 'c-3po',
    name: 'C-3PO',
    titleRo: 'Protocol Droid Fluent in Over Six Million Forms of Communication',
    faction: 'House Amidala / House Organa / Rebel Alliance / New Republic',
    alignment: 'rebel',
    color: '#fbbf24',
    species: '3PO-series protocol droid',
    homeworld: 'Tatooine (hand-built by young Anakin Skywalker)',
    weapon: 'Diplomatic translation (and accidental Ewok deity status)',
    lifespan: 'Built prior to 32 BBY – active in the New Republic (Ahsoka)',
    bioRo:
      'Assembled from scrap parts by young Anakin Skywalker to help his mother Shmi on Tatooine, C-3PO stays paired with R2-D2 across the Clone Wars, the Galactic Civil War, and into the New Republic Senate — where he represents Senator Leia Organa to back Hera Syndulla politically in Ahsoka.',
    keyQuote: '"We’re doomed!"'
  }
];

export const CHARACTER_LINKS = [
  // Jedi & Force Master -> Apprentice Lineage
  { source: 'yoda', target: 'dooku', type: 'master-apprentice', labelRo: 'Master → Padawan' },
  { source: 'dooku', target: 'qui-gon-jinn', type: 'master-apprentice', labelRo: 'Master → Padawan' },
  { source: 'qui-gon-jinn', target: 'obi-wan-kenobi', type: 'master-apprentice', labelRo: 'Master → Padawan' },
  { source: 'obi-wan-kenobi', target: 'anakin-skywalker', type: 'master-apprentice', labelRo: 'Master → Padawan' },
  { source: 'anakin-skywalker', target: 'ahsoka-tano', type: 'master-apprentice', labelRo: 'Master → Padawan' },
  { source: 'ahsoka-tano', target: 'sabine-wren', type: 'master-apprentice', labelRo: 'Master → Apprentice' },
  { source: 'obi-wan-kenobi', target: 'luke-skywalker', type: 'master-apprentice', labelRo: 'First Jedi Mentor' },
  { source: 'yoda', target: 'luke-skywalker', type: 'master-apprentice', labelRo: 'Jedi Master on Dagobah' },
  { source: 'luke-skywalker', target: 'grogu', type: 'master-apprentice', labelRo: 'Jedi Training (Ossus)' },
  { source: 'kanan-jarrus', target: 'ezra-bridger', type: 'master-apprentice', labelRo: 'Master → Padawan' },

  // Sith Lineage
  { source: 'palpatine', target: 'maul', type: 'master-apprentice', labelRo: 'Sith Master → Apprentice' },
  { source: 'palpatine', target: 'dooku', type: 'master-apprentice', labelRo: 'Sith Master → Darth Tyranus' },
  { source: 'palpatine', target: 'darth-vader', type: 'master-apprentice', labelRo: 'Emperor → Darth Vader' },

  // Family & Identity
  { source: 'anakin-skywalker', target: 'darth-vader', type: 'family', labelRo: 'Fall to the Dark Side (19 BBY)' },
  { source: 'anakin-skywalker', target: 'padme-amidala', type: 'family', labelRo: 'Secret Marriage (22 BBY)' },
  { source: 'anakin-skywalker', target: 'luke-skywalker', type: 'family', labelRo: 'Father → Son' },
  { source: 'anakin-skywalker', target: 'leia-organa', type: 'family', labelRo: 'Father → Daughter' },
  { source: 'padme-amidala', target: 'luke-skywalker', type: 'family', labelRo: 'Mother → Son' },
  { source: 'padme-amidala', target: 'leia-organa', type: 'family', labelRo: 'Mother → Daughter' },
  { source: 'bail-organa', target: 'leia-organa', type: 'family', labelRo: 'Adoptive Father on Alderaan' },
  { source: 'luke-skywalker', target: 'leia-organa', type: 'family', labelRo: 'Twins in the Force' },
  { source: 'han-solo', target: 'leia-organa', type: 'family', labelRo: 'Romance & Rebel Partners' },
  { source: 'din-djarin', target: 'grogu', type: 'family', labelRo: 'Clan Mudhorn (Father & Foundling Son)' },

  // Key Alliances (Rebellion, Clones, Mandalorians)
  { source: 'anakin-skywalker', target: 'captain-rex', type: 'alliance', labelRo: 'Brothers-in-Arms (501st Legion)' },
  { source: 'ahsoka-tano', target: 'captain-rex', type: 'alliance', labelRo: 'Order 66 Survivors' },
  { source: 'luthen-rael', target: 'cassian-andor', type: 'alliance', labelRo: 'Axis Network Recruitment' },
  { source: 'luthen-rael', target: 'mon-mothma', type: 'alliance', labelRo: 'Covert Coruscant Conspiracy' },
  { source: 'cassian-andor', target: 'jyn-erso', type: 'alliance', labelRo: 'Heroes of Scarif (Rogue One)' },
  { source: 'cassian-andor', target: 'k-2so', type: 'alliance', labelRo: 'Inseparable Partners' },
  { source: 'cassian-andor', target: 'kino-loy', type: 'alliance', labelRo: 'Narkina 5 Breakout' },
  { source: 'mon-mothma', target: 'bail-organa', type: 'alliance', labelRo: 'Co-Founders of the Rebel Alliance' },
  { source: 'hera-syndulla', target: 'kanan-jarrus', type: 'alliance', labelRo: 'Leaders of the Ghost' },
  { source: 'hera-syndulla', target: 'sabine-wren', type: 'alliance', labelRo: 'Ghost Crew / Phoenix Squadron' },
  { source: 'ezra-bridger', target: 'sabine-wren', type: 'alliance', labelRo: 'Found Family on Lothal & Peridea' },
  { source: 'ahsoka-tano', target: 'hera-syndulla', type: 'alliance', labelRo: 'Fulcrum & General Syndulla' },
  { source: 'din-djarin', target: 'bo-katan-kryze', type: 'alliance', labelRo: 'Reclaiming Mandalore' },
  { source: 'din-djarin', target: 'boba-fett', type: 'alliance', labelRo: 'Bond of Honor (Tatooine)' },
  { source: 'han-solo', target: 'chewbacca', type: 'alliance', labelRo: 'Millennium Falcon Co-Pilots' },
  { source: 'han-solo', target: 'lando-calrissian', type: 'alliance', labelRo: 'Old Rivals & Lifelong Friends' },
  { source: 'r2-d2', target: 'c-3po', type: 'alliance', labelRo: 'Inseparable Duo Across Every Era' },

  // Defining Rivalries
  { source: 'obi-wan-kenobi', target: 'darth-vader', type: 'rivalry', labelRo: 'Mustafar, 9 BBY & the Death Star' },
  { source: 'obi-wan-kenobi', target: 'maul', type: 'rivalry', labelRo: 'Lifelong Nemeses (Naboo → Tatooine)' },
  { source: 'ahsoka-tano', target: 'darth-vader', type: 'rivalry', labelRo: 'Duel on Malachor' },
  { source: 'ahsoka-tano', target: 'thrawn', type: 'rivalry', labelRo: 'Clash Over Return from Peridea' },
  { source: 'ezra-bridger', target: 'thrawn', type: 'rivalry', labelRo: 'Battle for Lothal' },
  { source: 'dedra-meero', target: 'luthen-rael', type: 'rivalry', labelRo: 'ISB Hunt for "Axis"' },
  { source: 'din-djarin', target: 'moff-gideon', type: 'rivalry', labelRo: 'Struggle for Grogu & Mandalore' },
  { source: 'boba-fett', target: 'cad-bane', type: 'rivalry', labelRo: 'Mentor Turned Deadly Rival' }
];

export const PLANETS = [
  {
    id: 'tatooine',
    name: 'Tatooine',
    region: 'Outer Rim',
    climate: 'Arid desert baked by twin suns (Tatoo I & II)',
    coords: { x: 74, y: 68 },
    color: '#f59e0b',
    descriptionRo:
      'Though seemingly a remote backwater ruled by the Hutt Clan, Tatooine is the fulcrum of the Skywalker saga: where Anakin grows up, where Obi-Wan watches over Luke for 19 years (and puts an end to Maul), where Han is rescued from Jabba, and where Boba Fett rules Mos Espa as Daimyo.',
    notablePlaces: ['Mos Eisley Cantina', 'Mos Espa', 'Lars Moisture Farm', 'Jabba’s / Boba Fett’s Palace', 'Dune Sea & Great Pit of Carkoon (Sarlacc)']
  },
  {
    id: 'coruscant',
    name: 'Coruscant',
    region: 'Core Worlds',
    climate: 'Ecumenopolis (City-covered planet spanning 5,127 levels)',
    coords: { x: 46, y: 44 },
    color: '#38bdf8',
    descriptionRo:
      'Political capital of the galaxy for millennia: home to the Jedi Temple and Galactic Senate during the Republic, transformed into the oppressive seat of Imperial bureaucracy and ISB headquarters in Andor (alongside Luthen Rael’s antiquities gallery), and later host to the New Republic.',
    notablePlaces: ['Jedi Temple', 'Galactic Senate Rotunda', 'ISB Central Office', 'Luthen Rael’s Gallery', 'Level 1313']
  },
  {
    id: 'yavin-4',
    name: 'Yavin 4',
    region: 'Outer Rim',
    climate: 'Humid jungle moon dotted with ancient Massassi temples',
    coords: { x: 69, y: 27 },
    color: '#10b981',
    descriptionRo:
      'Secret headquarters of the unified Rebel Alliance established across Andor Season 2 and Star Wars Rebels, from where the fleet scrambles to Scarif in Rogue One and Luke Skywalker’s X-wing squadron launches during the Battle of Yavin (0 BBY/ABY).',
    notablePlaces: ['Great Temple of Massassi (Base One)', 'Rebel Alliance War Room']
  },
  {
    id: 'scarif',
    name: 'Scarif',
    region: 'Outer Rim',
    climate: 'Tropical archipelago encased inside a planetary deflector shield',
    coords: { x: 80, y: 63 },
    color: '#06b6d4',
    descriptionRo:
      'Top-secret Imperial military vault complex housing structural schematics for high-security engineering projects, including "Stardust" (the Death Star). Site of the Rebel Alliance’s first major fleet victory and the sacrifice of Rogue One.',
    notablePlaces: ['Citadel Tower Data Vault', 'Planetary Shield Gate']
  },
  {
    id: 'ferrix',
    name: 'Ferrix',
    region: 'Outer Rim (Morlana Sector)',
    climate: 'Dry temperate salvager hub and heavy shipbreaking yard',
    coords: { x: 78, y: 34 },
    color: '#ea580c',
    descriptionRo:
      'The tight-knit working-class world where Cassian Andor grew up alongside Maarva and droid B2EMO, famed for the Time Grappler’s anvil bell and its tradition of funerary stone bricks. The citizens’ uprising down Rix Road against the Imperial garrison (5 BBY) stands among Star Wars’ finest hours.',
    notablePlaces: ['Rix Road', 'Time Grappler’s Bell Tower', 'Ferrix Salvage Yards']
  },
  {
    id: 'narkina-5',
    name: 'Narkina 5',
    region: 'Outer Rim',
    climate: 'Isolated ocean moon dotted with hydroelectric prison complexes',
    coords: { x: 84, y: 42 },
    color: '#e2e8f0',
    descriptionRo:
      'A moon turned by the Empire into a sterile factory gulag lined with electrified Tunqstoid steel floors, where thousands of inmates like Keef Girgo (Cassian) and Kino Loy unknowingly assembled precision components for the Death Star’s superlaser dish.',
    notablePlaces: ['Imperial Prison Facility 5-2-D', 'Level 5 — Kino Loy’s Shift Floor']
  },
  {
    id: 'aldhani',
    name: 'Aldhani',
    region: 'Inner Rim / Expansion',
    climate: 'Emerald alpine highlands and sacred valleys beneath "The Eye"',
    coords: { x: 56, y: 31 },
    color: '#22c55e',
    descriptionRo:
      'Sacred ancestral homeland of the Dhani people, desecrated by an Imperial dam and airbase. Here Vel Sartha and Cassian Andor’s team pull off an audacious 80-million-credit Imperial sector payroll heist beneath the blazing celestial meteor curtain known as the Eye of Aldhani.',
    notablePlaces: ['Aldhani Dam & Imperial Vault', 'Sacred Dhani Pilgrimage Valley']
  },
  {
    id: 'ghorman',
    name: 'Ghorman',
    region: 'Colonies',
    climate: 'Temperate world renowned for refined architecture and Ghorman twill silk',
    coords: { x: 52, y: 53 },
    color: '#f43f5e',
    descriptionRo:
      'A proud, prosperous planet brutally crushed twice by the Empire — first when Tarkin landed his cruiser atop peaceful protesters in 18 BBY, and finally in the engineered Palmo Plaza Massacre of 2 BBY (Andor Season 2), the atrocity that drives Mon Mothma to break openly with the Senate and rally the Rebel Alliance.',
    notablePlaces: ['Palmo Plaza', 'Memorial to the Fallen']
  },
  {
    id: 'lothal',
    name: 'Lothal',
    region: 'Outer Rim',
    climate: 'Rolling golden prairies, monolithic stone spires, and mystic Loth-wolves',
    coords: { x: 82, y: 24 },
    color: '#f59e0b',
    descriptionRo:
      'Ezra Bridger’s homeworld and the central stage of Star Wars Rebels (as well as the opening of Ahsoka): strip-mined by the Empire for Thrawn’s TIE Defender program, yet steeped in the Force through an ancient Jedi Temple housing a gateway to the World Between Worlds.',
    notablePlaces: ['Capital City', 'Ezra’s Communications Tower', 'Lothal Jedi Temple (World Between Worlds)']
  },
  {
    id: 'mandalore',
    name: 'Mandalore',
    region: 'Outer Rim',
    climate: 'White wasteland during the Clone Wars, fused into green glass after the Imperial Purge',
    coords: { x: 64, y: 23 },
    color: '#38bdf8',
    descriptionRo:
      'Ancestral homeworld of the Mandalorian warriors: from Duchess Satine’s pacifist domed city of Sundari to Maul’s criminal takeover and Ahsoka and Bo-Katan’s Siege of Mandalore (19 BBY), the Empire’s fusion-bomb Purge, and at last the heroic reconquest and relighting of the Great Forge in The Mandalorian Season 3.',
    notablePlaces: ['Domed City of Sundari', 'Mines of Mandalore & the Living Waters (lair of the Mythosaur)', 'The Great Forge']
  },
  {
    id: 'hoth',
    name: 'Hoth',
    region: 'Outer Rim',
    climate: 'Frozen ice world swept by relentless blizzards',
    coords: { x: 35, y: 74 },
    color: '#bae6fd',
    descriptionRo:
      'Sixth planet of the remote Hoth system, where the Rebel Alliance carves Echo Base into the ice in 3 ABY (The Empire Strikes Back) until Darth Vader’s probe droids locate it and Imperial AT-AT walkers storm across the snowfields.',
    notablePlaces: ['Echo Base', 'Wampa Ice Cavern', 'North Ridge']
  },
  {
    id: 'dagobah',
    name: 'Dagobah',
    region: 'Outer Rim',
    climate: 'Mist-shrouded swamps and primeval jungle teeming with the Living Force',
    coords: { x: 48, y: 80 },
    color: '#22c55e',
    descriptionRo:
      'An unspoiled bog world extraordinarily strong in the Force: first visited by Yoda in The Clone Wars Season 6 on his quest for spiritual immortality, it serves as his refuge for 23 years of exile and the training ground of Luke Skywalker.',
    notablePlaces: ['Master Yoda’s Hut', 'Cave of Evil (Dark Side Verge)']
  },
  {
    id: 'bespin',
    name: 'Bespin (Cloud City)',
    region: 'Outer Rim',
    climate: 'Gas giant featuring a breathable high-altitude atmospheric band',
    coords: { x: 38, y: 70 },
    color: '#fb923c',
    descriptionRo:
      'Floating Tibanna gas mining colony overseen by Baron Administrator Lando Calrissian. In 3 ABY it becomes Darth Vader’s trap: Han Solo is encased in carbonite, and Luke learns the truth of his parentage out on the central weather-vane gantry.',
    notablePlaces: ['Cloud City', 'Carbon-Freezing Chamber', 'Central Air Shaft']
  },
  {
    id: 'endor',
    name: 'Endor (Forest Moon)',
    region: 'Outer Rim',
    climate: 'Towering ancient redwood forests inhabited by Ewok tribes',
    coords: { x: 26, y: 66 },
    color: '#16a34a',
    descriptionRo:
      'Sanctuary Moon orbited by the Empire’s second Death Star. In 4 ABY (Return of the Jedi), an improbable alliance between the Rebel strike team (Han, Leia, Chewbacca, and Rex) and indigenous Ewok warriors destroys the shield bunker, sealing the Empire’s downfall.',
    notablePlaces: ['Bright Tree Village', 'Imperial Shield Generator Bunker']
  },
  {
    id: 'naboo',
    name: 'Naboo',
    region: 'Mid Rim',
    climate: 'Lush rolling plains, mountain lakes, and underwater oceans home to the Gungans',
    coords: { x: 58, y: 65 },
    color: '#34d399',
    descriptionRo:
      'Homeworld to both Queen Padmé Amidala and Sheev Palpatine. Here the Skywalker Saga opens with the Trade Federation blockade and the duel against Darth Maul (32 BBY), and here at Lake Country’s Varykino villa Anakin and Padmé wed in secret (22 BBY).',
    notablePlaces: ['Theed Royal Palace', 'Underwater City of Otoh Gunga', 'Varykino Villa (Lake Country)']
  },
  {
    id: 'mustafar',
    name: 'Mustafar',
    region: 'Outer Rim',
    climate: 'Volcanic hellscape crisscrossed by rivers of molten lava',
    coords: { x: 43, y: 78 },
    color: '#ef4444',
    descriptionRo:
      'The fiery crucible where Anakin Skywalker slaughters the Separatist Council and falls to Obi-Wan Kenobi’s blade (19 BBY). Darth Vader later erects his towering obsidian fortress here directly atop an ancient Dark Side locus (featured in Rogue One and Obi-Wan Kenobi).',
    notablePlaces: ['Klegger Corp Mining Facility', 'Fortress Vader']
  },
  {
    id: 'kamino',
    name: 'Kamino',
    region: 'Extragalactic (Beyond the Rishi Maze)',
    climate: 'Storm-lashed ocean world of endless torrential rain',
    coords: { x: 90, y: 58 },
    color: '#60a5fa',
    descriptionRo:
      'Deleted from the Jedi Archives by Count Dooku: atop Tipoca City’s stilts, Kaminoan cloners breed the Grand Army of the Republic from Jango Fett’s genetic template (Rex, Cody, Fives, Boba Fett, and Omega). Attacked by Separatists in The Clone Wars and mercilessly bombarded into the sea by the Empire in The Bad Batch.',
    notablePlaces: ['Tipoca City', 'Nala Se’s Private Research Lab']
  },
  {
    id: 'geonosis',
    name: 'Geonosis',
    region: 'Outer Rim',
    climate: 'Red rocky desert honeycombed with subterranean hives and droid foundries',
    coords: { x: 72, y: 70 },
    color: '#d97706',
    descriptionRo:
      'Birthplace of both the Clone Wars (22 BBY) and the original Death Star blueprints! Retaken in the brutal invasion of The Clone Wars Season 2, its native Geonosian population is later nearly wiped out by the Empire to conceal construction of the superweapon (Rebels).',
    notablePlaces: ['Petranaki Execution Arena', 'Stalgasin Hive Spires']
  },
  {
    id: 'jedha',
    name: 'Jedha',
    region: 'Mid Rim',
    climate: 'Frosted desert moon rich in natural kyber crystal deposits',
    coords: { x: 40, y: 49 },
    color: '#fbbf24',
    descriptionRo:
      'Ancient pilgrimage site sacred to Force believers (including the Guardians of the Whills — Chirrut Îmwe and Baze Malbus) and stronghold of Saw Gerrera’s Partisans. The Empire strips kyber from its temples before obliterating Jedha City in the Death Star’s first operational test in Rogue One.',
    notablePlaces: ['Jedha City (NiJedha)', 'Temple of the Kyber', 'Catacombs of Cadera (Saw Gerrera’s Base)']
  },
  {
    id: 'alderaan',
    name: 'Alderaan',
    region: 'Core Worlds',
    climate: 'Snow-capped alpine peaks, serene forests, and gleaming white cities',
    coords: { x: 50, y: 40 },
    color: '#93c5fd',
    descriptionRo:
      'Shining beacon of peace, learning, and quiet diplomatic resistance under House Organa (seen onscreen in full splendor in Obi-Wan Kenobi). Its instantaneous destruction in 0 BBY on Grand Moff Tarkin’s order horrifies billions of star systems and drives waves of recruits into the Rebel Alliance.',
    notablePlaces: ['Aldera (Royal Palace of House Organa)']
  },
  {
    id: 'malachor',
    name: 'Malachor',
    region: 'Outer Rim',
    climate: 'Petrified ash wasteland concealing an ancient subterranean Sith superweapon temple',
    coords: { x: 75, y: 18 },
    color: '#dc2626',
    descriptionRo:
      'Haunted site of an ancient scourge between Jedi and Sith whose combatants were turned to stone mid-strike. In the Star Wars Rebels Season 2 finale (3 BBY), Ezra, Kanan, Maul, Ahsoka, and Darth Vader converge here in one of Canon’s most unforgettable showdowns.',
    notablePlaces: ['Sith Temple & Obelisk Holocron Chamber']
  },
  {
    id: 'dathomir',
    name: 'Dathomir',
    region: 'Outer Rim',
    climate: 'Blood-red mists, twisted thorn forests, and crags steeped in Nightsister magick',
    coords: { x: 66, y: 20 },
    color: '#e11d48',
    descriptionRo:
      'Homeworld of the Nightsister witches (Mother Talzin, Asajj Ventress, Merrin, Morgan Elsbeth) and Nightbrother warriors (Maul, Savage Opress). Devastated by General Grievous in The Clone Wars, it serves in Ahsoka as the destination where Thrawn unloads his mysterious cargo from Peridea.',
    notablePlaces: ['Nightsister Fortress Coven', 'Nightbrother Village']
  },
  {
    id: 'nevarro',
    name: 'Nevarro',
    region: 'Outer Rim',
    climate: 'Black volcanic flats revitalized into a bustling trade hub',
    coords: { x: 70, y: 74 },
    color: '#10b981',
    descriptionRo:
      'At the start of The Mandalorian (9 ABY), a gritty Bounty Hunters’ Guild outpost harboring Imperial Remnant operatives; under High Magistrate Greef Karga and with Din Djarin’s help, it blossoms into a prosperous free port and home to Din Djarin and Grogu’s homestead.',
    notablePlaces: ['Nevarro City', 'The Armorer’s Underground Covert', 'Din Djarin & Grogu’s Cabin']
  },
  {
    id: 'peridea',
    name: 'Peridea',
    region: 'Far Galaxy (Extragalactic)',
    climate: 'Windswept rocky plains ringed by an orbital graveyard of colossal Purrgil bones',
    coords: { x: 93, y: 15 },
    color: '#c084fc',
    descriptionRo:
      'Ancient extragalactic ancestral world of the Dathomiri people at the far end of the Purrgil migration route. Site of Ezra Bridger and Grand Admiral Thrawn’s decade-long exile, crowned with towering stone monuments to the Mortis Gods (the Father, the Son, and the Daughter).',
    notablePlaces: ['Great Mothers’ Fortress Tower', 'Noti Nomad Encampment', 'Monuments of the Mortis Gods']
  }
];
