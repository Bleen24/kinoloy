export const CANON_ERAS = [
  {
    id: 'high-republic',
    name: 'The High Republic',
    roSubtitle: 'The Golden Age of the Republic and the Jedi Order',
    years: 'c. 500 BBY – 100 BBY',
    color: '#f59e0b',
    descriptionRo:
      'Centuries before the Skywalker Saga, the Galactic Republic stands at the height of peace and Outer Rim exploration, guarded by the Jedi Knights as keepers of the light — though the first fractures in the shadows are already beginning to show.'
  },
  {
    id: 'fall-of-the-jedi',
    name: 'Fall of the Jedi',
    roSubtitle: 'Twilight of the Republic and the Clone Wars',
    years: 'c. 100 BBY – 19 BBY',
    color: '#38bdf8',
    descriptionRo:
      'Senate corruption and the secret machinations of Darth Sidious plunge the galaxy into the Clone Wars. The Jedi Order is drawn into a military trap culminating in Order 66 and the fall of Anakin Skywalker.'
  },
  {
    id: 'reign-of-the-empire',
    name: 'Reign of the Empire',
    roSubtitle: 'Imperial Tyranny and the Survivors',
    years: '19 BBY – 5 BBY',
    color: '#ef4444',
    descriptionRo:
      'Palpatine reshapes the Republic into the first Galactic Empire. Darth Vader and the Inquisitors hunt down the last surviving Jedi, while decommissioned clones and the earliest insurgent cells fight back from the shadows.'
  },
  {
    id: 'age-of-rebellion',
    name: 'Age of Rebellion',
    roSubtitle: 'The Rebel Alliance and the Galactic Civil War',
    years: '5 BBY – 4 ABY',
    color: '#f97316',
    descriptionRo:
      'From the clandestine espionage of Luthen Rael’s network and Phoenix Cell to the theft of the Death Star plans on Scarif and the decisive victory of Luke Skywalker and the Rebel Alliance at Endor.'
  },
  {
    id: 'new-republic',
    name: 'The New Republic',
    roSubtitle: 'Rebuilding the Galaxy, the Mandalorians & Thrawn’s Return',
    years: '4 ABY – c. 12 ABY',
    color: '#10b981',
    descriptionRo:
      'Following the Empire’s collapse at Endor and Jakku, the New Republic struggles to maintain order. Out in the Outer Rim, Din Djarin and Grogu reunite the Mandalorian legacy, while Ahsoka Tano confronts the return of Grand Admiral Thrawn.'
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
    episodesOrRuntime: '1 season (8 episodes)',
    creator: 'Leslye Headland',
    synopsisRo:
      'A century before the rise of the Empire, a string of Jedi Master assassinations leads Master Sol to investigate a mystery tied to estranged twins Osha and Mae — and a Dark Side wielder lurking in the shadows.',
    chronologicalContextRo:
      'The earliest live-action entry in Canon, set near the end of The High Republic era, 100 years before The Phantom Menace. It reveals the Jedi Council’s early institutional blind spots and the quiet presence of Darth Plagueis.',
    keyEventsRo: [
      'The Brendok incident and the destruction of Mother Aniseya’s coven of Force witches',
      'The brutal confrontation on Khofar against the mysterious Stranger (Qimir)',
      'Osha bleeding a kyber crystal and the Senate’s political cover-up'
    ],
    characterIds: ['yoda'],
    planetIds: ['coruscant']
  },
  {
    id: 'tales-of-the-jedi-dooku',
    title: 'Tales of the Jedi (Count Dooku Arc)',
    eraId: 'fall-of-the-jedi',
    type: 'animation',
    releaseYear: 2022,
    chronologyLabel: 'c. 68 BBY – 32 BBY',
    yearNumeric: -50,
    isEssential: true,
    priorityRank: 4,
    episodesOrRuntime: 'Episodes 2, 3 & 4 (Anthology)',
    creator: 'Dave Filoni',
    synopsisRo:
      'Three essential shorts tracing Jedi Master Dooku’s growing disillusionment with Senate corruption, his bond with his Padawan Qui-Gon Jinn, and his ultimate betrayal alongside Darth Sidious.',
    chronologicalContextRo:
      'Episodes 2 and 3 unfold decades before Episode I, while Episode 4 ("The Sith Lord") runs concurrently with The Phantom Menace (32 BBY), depicting Dooku erasing Kamino from the Jedi Archives and dueling Master Yaddle.',
    keyEventsRo: [
      'Dooku and young Qui-Gon Jinn confronting worlds impoverished by corrupt senators',
      'Erasing the Kamino system from the Jedi Temple Archives using Sifo-Dyas’s clearance code',
      'Dooku’s tragic duel with Master Yaddle on Coruscant following Qui-Gon’s death'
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
      'Jedi Master Qui-Gon Jinn and his young Padawan Obi-Wan Kenobi rescue Queen Padmé Amidala from the Trade Federation’s blockade of Naboo and discover Anakin Skywalker on Tatooine — a slave boy with unprecedented potential in the Force.',
    chronologicalContextRo:
      'The chronological starting point of the Skywalker Saga. It marks the Sith Order’s open return through Darth Maul, Sheev Palpatine’s election as Supreme Chancellor, and Obi-Wan’s fateful vow to train Anakin.',
    keyEventsRo: [
      'The Trade Federation blockade of Naboo, secretly orchestrated by Darth Sidious',
      'Discovering and freeing Anakin Skywalker at the Boonta Eve Classic podrace on Tatooine',
      'The "Duel of the Fates" on Naboo: Qui-Gon Jinn’s death and Maul’s defeat'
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
      'Ten years after the Naboo crisis, thousands of star systems threaten to secede from the Republic under Count Dooku’s leadership. Obi-Wan uncovers a secret clone army on Kamino while Anakin protects Padmé and succumbs to rage on Tatooine.',
    chronologicalContextRo:
      'Officially ignites the Clone Wars (22 BBY). Immediately after the First Battle of Geonosis, the animated film and series Star Wars: The Clone Wars begin.',
    keyEventsRo: [
      'Uncovering the clone army bred from bounty hunter Jango Fett’s DNA on Kamino',
      'Shmi Skywalker’s death on Tatooine — Anakin’s first major descent into darkness',
      'The First Battle of Geonosis and the secret wedding of Anakin and Padmé on Naboo'
    ],
    characterIds: ['anakin-skywalker', 'obi-wan-kenobi', 'padme-amidala', 'dooku', 'yoda', 'mace-windu', 'palpatine', 'boba-fett', 'r2-d2', 'c-3po'],
    planetIds: ['coruscant', 'kamino', 'tatooine', 'naboo', 'geonosis']
  },
  {
    id: 'the-clone-wars',
    title: 'Star Wars: The Clone Wars (Film + Seasons 1–7)',
    eraId: 'fall-of-the-jedi',
    type: 'animation',
    releaseYear: 2008,
    chronologyLabel: '22 BBY – 19 BBY',
    yearNumeric: -21,
    isEssential: true,
    priorityRank: 4,
    episodesOrRuntime: '1 Film + 133 Episodes (7 Seasons)',
    creator: 'George Lucas & Dave Filoni',
    hasDedicatedGuide: true,
    synopsisRo:
      'The monumental tapestry of the Clone Wars: Anakin Skywalker becomes a mentor to young Padawan Ahsoka Tano, Captain Rex and his fellow clones grapple with their humanity and the inhibitor-chip conspiracy, and Darth Maul returns to seize the criminal underworld and Mandalore.',
    chronologicalContextRo:
      'HEADS UP: Episodes were NOT released in chronological order! For example, Season 2 Ep. 16 and Season 1 Ep. 16 take place before the 2008 theatrical film. Use the dedicated "Clone Wars Order" tab for all 134 entries in the official StarWars.com sequence! The final 4 episodes (Season 7, Siege of Mandalore) unfold simultaneously with Revenge of the Sith.',
    keyEventsRo: [
      'Ahsoka Tano becomes Anakin’s Padawan and later walks away from the Jedi Order after a wrongful trial',
      'Maul’s return, his takeover of Death Watch, and the murder of Duchess Satine Kryze on Mandalore',
      'ARC Trooper Fives uncovering the truth behind Order 66 and the bio-inhibitor chips',
      'The Siege of Mandalore and Ahsoka and Rex surviving Order 66 together'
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
      'In the third year of the Clone Wars, Anakin Skywalker is haunted by visions of Padmé dying in childbirth. Manipulated by Chancellor Palpatine (Darth Sidious), Anakin betrays the Jedi Order, becomes Darth Vader, and watches the Republic fall to the Galactic Empire.',
    chronologicalContextRo:
      'The central turning point of galactic history (19 BBY). It unfolds concurrently with the final arc of The Clone Wars (Season 7, Ep. 9–12: The Siege of Mandalore) and the series premiere of The Bad Batch.',
    keyEventsRo: [
      'The Battle over Coruscant and Anakin’s execution of Count Dooku',
      'The execution of Order 66, the fall of the Jedi Temple, and the proclamation of the Galactic Empire',
      'The legendary duel between Obi-Wan Kenobi and Darth Vader over the lava rivers of Mustafar',
      'The birth of twins Luke and Leia on Polis Massa and Obi-Wan and Yoda going into exile'
    ],
    characterIds: ['anakin-skywalker', 'darth-vader', 'obi-wan-kenobi', 'padme-amidala', 'palpatine', 'yoda', 'mace-windu', 'dooku', 'bail-organa', 'tarkin', 'r2-d2', 'c-3po'],
    planetIds: ['coruscant', 'mustafar', 'utapau', 'kashyyyk', 'tatooine']
  },
  {
    id: 'the-bad-batch',
    title: 'Star Wars: The Bad Batch (Seasons 1–3)',
    eraId: 'reign-of-the-empire',
    type: 'animation',
    releaseYear: 2021,
    chronologyLabel: '19 BBY – 18 BBY',
    yearNumeric: -18.5,
    isEssential: false,
    priorityRank: 11,
    episodesOrRuntime: '3 seasons (47 episodes)',
    creator: 'Dave Filoni & Jennifer Corbett',
    synopsisRo:
      'Clone Force 99 — an elite squad of genetically mutated clones initially unaffected by Order 66 — defects from the newborn Galactic Empire to protect Omega, a young unmodified clone, as the Empire phases out clones in favor of conscripted Stormtroopers.',
    chronologicalContextRo:
      'A direct sequel to The Clone Wars, opening at the exact moment Order 66 is issued (featuring young Caleb Dume / Kanan Jarrus on Kaller) and chronicling the destruction of Tipoca City on Kamino.',
    keyEventsRo: [
      'Young Caleb Dume (later Kanan Jarrus in Rebels) escaping Order 66',
      'The orbital bombardment and sinking of Kamino’s cloning facilities under Admiral Rampart and Tarkin',
      'Uncovering the secrets of Project Necromancer inside Mount Tantiss'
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
      'Young Han Solo escapes the shipyards of Corellia, meets Chewbacca and the suave Lando Calrissian, wins the Millennium Falcon in a game of sabacc, and blazes through the legendary Kessel Run in less than 12 parsecs.',
    chronologicalContextRo:
      'Set 9 years into Imperial rule and 10 years before A New Hope. It also delivers a surprise bridge to The Clone Wars and Rebels with Maul’s reveal as the shadowy head of the Crimson Dawn syndicate.',
    keyEventsRo: [
      'Han Solo and Chewbacca’s first meeting in the mud-drenched trenches of Mimban',
      'Flying the Kessel Run aboard the Millennium Falcon and aiding Enfys Nest’s fledgling insurgency',
      'The revelation that Crimson Dawn answers to Maul from the shadows of Dathomir'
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
    episodesOrRuntime: 'Miniseries (6 episodes)',
    creator: 'Deborah Chow',
    synopsisRo:
      'Ten years after the tragedy on Mustafar, a broken-hearted Obi-Wan Kenobi quietly watches over young Luke on Tatooine. When ten-year-old Princess Leia Organa is kidnapped as bait by Inquisitor Reva, Obi-Wan is forced out of exile and into another fateful reckoning with Darth Vader.',
    chronologicalContextRo:
      'Set squarely halfway between Revenge of the Sith (19 BBY) and A New Hope (0 BBY). It explains Leia’s deep personal bond with the name "Ben Kenobi" and shows Obi-Wan finding the inner peace required to commune with Qui-Gon Jinn’s Force spirit.',
    keyEventsRo: [
      'Leia’s abduction from Alderaan and Obi-Wan’s infiltration of Fortress Inquisitorius on Nur',
      'Discovering "The Path," an underground railroad smuggling Force-sensitive survivors to safety',
      'Obi-Wan’s emotional rematch with Darth Vader behind a shattered mask ("Anakin is gone. I am what remains.")'
    ],
    characterIds: ['obi-wan-kenobi', 'darth-vader', 'leia-organa', 'luke-skywalker', 'bail-organa', 'qui-gon-jinn', 'palpatine'],
    planetIds: ['tatooine', 'alderaan', 'mustafar']
  },
  {
    id: 'andor',
    title: 'Andor (Seasons 1–2)',
    eraId: 'age-of-rebellion',
    type: 'live-action',
    releaseYear: 2022,
    chronologyLabel: '5 BBY – 1 BBY',
    yearNumeric: -5,
    isEssential: true,
    priorityRank: 2,
    episodesOrRuntime: '2 seasons (24 episodes)',
    creator: 'Tony Gilroy',
    synopsisRo:
      'Star Wars’ grounded political espionage thriller: charting Cassian Andor’s evolution from cynical survivor into devoted Rebel intelligence operative alongside Luthen Rael’s ruthless covert network, Senator Mon Mothma’s dangerous financial tightrope, and the ISB’s tightening dragnet under Dedra Meero.',
    chronologicalContextRo:
      'Season 1 spans 5 BBY (the Aldhani heist, Narkina 5 prison, and the Ferrix uprising). Season 2 unfolds in four 3-episode blocks (4 BBY, 3 BBY, 2 BBY, 1 BBY), covering the Ghorman Massacre, Mon Mothma’s Senate speech and escape, the consolidation of Yavin 4, and concluding the exact moment Cassian lifts off for Kafrene — his opening scene in Rogue One!',
    keyEventsRo: [
      'The audacious Imperial payroll heist on Aldhani (5 BBY), triggering the P.O.R.D. crackdown',
      'The Narkina 5 prison-factory breakout ("One Way Out!"), where inmates unknowingly built Death Star components',
      'The funeral uprising on Ferrix ignited by Maarva Andor’s holographic eulogy',
      'The Ghorman Massacre (2 BBY), Mon Mothma publicly denouncing Palpatine, and the Rebel Alliance coalescing on Yavin 4'
    ],
    characterIds: ['cassian-andor', 'luthen-rael', 'mon-mothma', 'dedra-meero', 'kino-loy', 'saw-gerrera', 'k-2so', 'bail-organa'],
    planetIds: ['ferrix', 'coruscant', 'aldhani', 'narkina-5', 'ghorman', 'yavin-4']
  },
  {
    id: 'rebels',
    title: 'Star Wars Rebels (Seasons 1–4)',
    eraId: 'age-of-rebellion',
    type: 'animation',
    releaseYear: 2014,
    chronologyLabel: '5 BBY – 1 BBY',
    yearNumeric: -4,
    isEssential: true,
    priorityRank: 5,
    episodesOrRuntime: '4 seasons (75 episodes)',
    creator: 'Dave Filoni, Simon Kinberg & Carrie Beck',
    synopsisRo:
      'On Imperial-occupied Lothal, street orphan Ezra Bridger joins the crew of the starship Ghost: Jedi survivor Kanan Jarrus, ace pilot Hera Syndulla, Mandalorian warrior Sabine Wren, Zeb, and grumpy astromech Chopper. Together they help spark the Rebel Alliance and face Vader, Maul, and the brilliant Grand Admiral Thrawn.',
    chronologicalContextRo:
      'Runs directly parallel to Andor (5 BBY – 1 BBY)! In Season 3 Ep. 18 ("Secret Cargo", 2 BBY), the Ghost crew rendezvous with Mon Mothma right after her Coruscant escape in Andor S2 so she can broadcast the official proclamation forming the Rebel Alliance above Dantooine. The Season 4 finale epilogue jumps past Return of the Jedi and leads straight into Ahsoka.',
    keyEventsRo: [
      'Ahsoka Tano ("Fulcrum") confronting her former master Darth Vader inside the Sith temple on Malachor',
      'Obi-Wan Kenobi and Maul’s final three-stroke desert duel on Tatooine ("Twin Suns", 2 BBY)',
      'Grand Admiral Thrawn entering the conflict and besieging Chopper Base at Atollon',
      'Kanan Jarrus’s sacrifice and Ezra and Thrawn vanishing into hyperspace during the Liberation of Lothal (1 BBY)'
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
      'Jyn Erso — daughter of reluctant Imperial weapons architect Galen Erso, who hid a fatal flaw deep inside the Death Star — joins Captain Cassian Andor, K-2SO, Chirrut Îmwe, and Baze Malbus on a desperate one-way mission to tropical Scarif to steal the superweapon’s schematics.',
    chronologicalContextRo:
      'The seamless bridge between Andor and the Original Trilogy: it picks up immediately after Andor Season 2’s closing shot and ends aboard the Tantive IV corridor literally ten minutes before the opening frame of Episode IV: A New Hope!',
    keyEventsRo: [
      'The Death Star’s devastating single-reactor strike on the Holy City of Jedha',
      'Rogue One’s unauthorized raid and Admiral Raddus’s fleet battle over the Imperial data vault on Scarif',
      'Jyn Erso and Cassian Andor’s ultimate sacrifice on the beaches of Scarif after beaming the plans aloft',
      'Darth Vader’s terrifying hallway rampage and Princess Leia’s escape aboard the Tantive IV'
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
      'The foundational film that started it all: Tatooine farmboy Luke Skywalker stumbles upon Princess Leia’s plea hidden inside R2-D2. Teaming up with aging Jedi Master Obi-Wan Kenobi, smuggler Han Solo, and Chewbacca, Luke rescues Leia and destroys the Death Star at the Battle of Yavin.',
    chronologicalContextRo:
      'Year ZERO of the galactic calendar! The entire Star Wars timeline is anchored to the destruction of the first Death Star in this film: BBY (Before the Battle of Yavin) and ABY (After the Battle of Yavin).',
    keyEventsRo: [
      'Grand Moff Tarkin ordering the destruction of Alderaan',
      'Obi-Wan Kenobi sacrificing himself in his lightsaber duel with Darth Vader aboard the Death Star',
      'The Battle of Yavin (0 BBY/ABY): Luke Skywalker trusts in the Force to destroy the Death Star'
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
      'Three years after Yavin, Darth Vader’s Imperial fleet crushes the Rebel base on icy Hoth. While Han and Leia are hunted through asteroid fields to Bespin’s Cloud City and betrayed under duress, Luke journeys to Dagobah to train under the legendary Jedi Master Yoda.',
    chronologicalContextRo:
      'The crown jewel of the Original Trilogy (3 ABY). It delivers cinema’s most iconic twist, retroactively tying Anakin Skywalker’s entire tragedy directly to the destiny of Luke and Leia.',
    keyEventsRo: [
      'Imperial AT-AT walkers storming Echo Base in the Battle of Hoth',
      'Luke Skywalker’s Jedi training with Master Yoda in the swamps of Dagobah',
      'Han Solo frozen in carbonite and handed over to bounty hunter Boba Fett',
      'The Cloud City lightsaber duel and Darth Vader’s earth-shattering revelation: "No, I am your father."'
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
      'After rescuing Han Solo from Jabba the Hutt’s palace on Tatooine, the Rebel Alliance launches an all-or-nothing strike against the second Death Star above the forest moon of Endor, while Luke Skywalker refuses to strike down his father and redeems Anakin Skywalker before Emperor Palpatine.',
    chronologicalContextRo:
      'The climax of the Galactic Civil War (4 ABY) and the fulfillment of the Chosen One prophecy: Anakin Skywalker destroys Darth Sidious to save his son, restoring balance to the Force.',
    keyEventsRo: [
      'The rescue mission at Jabba’s Palace and the skirmish above the Great Pit of Carkoon on Tatooine',
      'Master Yoda becoming one with the Force on Dagobah at 900 years old',
      'The three-front Battle of Endor: forest moon (Leia, Han, Ewoks), space fleet (Lando, Ackbar), and the Emperor’s throne room',
      'Anakin Skywalker’s redemption, the Emperor’s demise, and galaxy-wide celebrations of freedom'
    ],
    characterIds: ['luke-skywalker', 'darth-vader', 'anakin-skywalker', 'leia-organa', 'han-solo', 'palpatine', 'lando-calrissian', 'chewbacca', 'yoda', 'obi-wan-kenobi', 'mon-mothma', 'boba-fett', 'r2-d2', 'c-3po'],
    planetIds: ['tatooine', 'dagobah', 'endor']
  },
  {
    id: 'the-mandalorian-s1-s2',
    title: 'The Mandalorian (Seasons 1–2)',
    eraId: 'new-republic',
    type: 'live-action',
    releaseYear: 2019,
    chronologyLabel: '9 ABY',
    yearNumeric: 9,
    isEssential: true,
    priorityRank: 6,
    episodesOrRuntime: 'Seasons 1 & 2 (16 episodes)',
    creator: 'Jon Favreau & Dave Filoni',
    synopsisRo:
      'Five years after the Empire’s fall, lone bounty hunter Din Djarin breaks the Guild code to rescue Grogu — a mysterious Force-sensitive child of Yoda’s species hunted by Moff Gideon’s Imperial Remnant. Their quest brings them face to face with Bo-Katan Kryze, Boba Fett, Ahsoka Tano, and Luke Skywalker.',
    chronologicalContextRo:
      'WATCH-ORDER ESSENTIALS: Watch Seasons 1 and 2 of The Mandalorian first, then MUST-WATCH The Book of Boba Fett, and ONLY THEN Season 3 of The Mandalorian! Din Djarin and Grogu’s reunion happens inside The Book of Boba Fett (Episodes 5–7).',
    keyEventsRo: [
      'Din Djarin adopting Grogu as a "clan of two" under the Mudhorn signet on Nevarro',
      'Meeting Ahsoka Tano on Corvus (learning Grogu’s real name and Ahsoka’s quarry: Grand Admiral Thrawn)',
      'Winning the Darksaber in combat from Moff Gideon and Luke Skywalker’s unforgettable arrival to train Grogu'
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
    chronologyLabel: '9 ABY (flashbacks 4–9 ABY)',
    yearNumeric: 9.4,
    isEssential: true,
    priorityRank: 9,
    episodesOrRuntime: 'Miniseries (7 episodes)',
    creator: 'Jon Favreau, Dave Filoni & Robert Rodriguez',
    synopsisRo:
      'Having survived the Sarlacc pit and lived for years among a tribe of Tusken Raiders, Boba Fett reclaims his armor and seizes Jabba’s former criminal throne in Mos Espa alongside Fennec Shand, facing down the Pyke Syndicate and his old mentor-turned-rival Cad Bane.',
    chronologicalContextRo:
      'Effectively serves as "The Mandalorian Season 2.5"! Episodes 5, 6, and 7 pivot directly to Din Djarin, Grogu’s Jedi training with Luke Skywalker and Ahsoka Tano, and Grogu’s emotional choice of beskar chainmail over Yoda’s lightsaber.',
    keyEventsRo: [
      'Boba Fett clawing his way out of the Sarlacc and earning his place among Tatooine’s Tusken Raiders',
      'Grogu training on Ossus with Luke Skywalker and the quiet meeting between Luke and Ahsoka',
      'Din Djarin and Grogu’s reunion and Boba Fett’s final showdown with Cad Bane in the streets of Mos Espa'
    ],
    characterIds: ['boba-fett', 'din-djarin', 'grogu', 'luke-skywalker', 'ahsoka-tano', 'cad-bane'],
    planetIds: ['tatooine']
  },
  {
    id: 'the-mandalorian-s3',
    title: 'The Mandalorian (Season 3)',
    eraId: 'new-republic',
    type: 'live-action',
    releaseYear: 2023,
    chronologyLabel: 'c. 9–10 ABY',
    yearNumeric: 10,
    isEssential: true,
    priorityRank: 6,
    episodesOrRuntime: 'Season 3 (8 episodes)',
    creator: 'Jon Favreau & Dave Filoni',
    synopsisRo:
      'Reunited with Grogu yet branded an apostate for removing his helmet, Din Djarin journeys to the poisoned ruins of Mandalore to bathe in the Living Waters. Alongside Bo-Katan Kryze, he helps unite fractured Mandalorian factions to liberate their homeworld from Moff Gideon’s secret base and the Imperial Shadow Council.',
    chronologicalContextRo:
      'Picks up right after The Book of Boba Fett and sets the stage for Ahsoka by introducing the Imperial Shadow Council awaiting Grand Admiral Thrawn’s return.',
    keyEventsRo: [
      'Bathing in the Living Waters beneath the Mines of Mandalore, where Bo-Katan glimpses a living Mythosaur',
      'Rightfully returning the Darksaber to Bo-Katan Kryze and uniting the rival Mandalorian tribes',
      'The battle to retake Mandalore, destroying Moff Gideon’s Force-clone vats, and Din Djarin formally adopting Din Grogu'
    ],
    characterIds: ['din-djarin', 'grogu', 'bo-katan-kryze', 'moff-gideon'],
    planetIds: ['mandalore', 'nevarro', 'coruscant']
  },
  {
    id: 'ahsoka-series',
    title: 'Ahsoka (Season 1)',
    eraId: 'new-republic',
    type: 'live-action',
    releaseYear: 2023,
    chronologyLabel: 'c. 10–11 ABY',
    yearNumeric: 11,
    isEssential: true,
    priorityRank: 8,
    episodesOrRuntime: 'Season 1 (8 episodes)',
    creator: 'Dave Filoni',
    synopsisRo:
      'Former Jedi Knight Ahsoka Tano reunites with her Mandalorian apprentice Sabine Wren and General Hera Syndulla to stop Morgan Elsbeth and fallen-Jedi mercenaries Baylan Skoll and Shin Hati from retrieving Grand Admiral Thrawn from exile in a distant galaxy (Peridea).',
    chronologicalContextRo:
      'Essentially "Star Wars Rebels Season 5" in live action! It weaves together threads from The Clone Wars (through Ahsoka’s breathtaking encounter with Anakin Skywalker in the World Between Worlds), Rebels, and The Mandalorian era.',
    keyEventsRo: [
      'Anakin Skywalker’s final lesson to Ahsoka ("Live, or die") inside the World Between Worlds',
      'Crossing intergalactic space aboard the Eye of Sion hyperspace ring to the ancient Nightsister homeworld of Peridea',
      'Finding Ezra Bridger and his return alongside Thrawn to the main galaxy (at Dathomir), leaving Ahsoka and Sabine stranded on Peridea'
    ],
    characterIds: ['ahsoka-tano', 'sabine-wren', 'hera-syndulla', 'ezra-bridger', 'thrawn', 'anakin-skywalker', 'mon-mothma', 'c-3po'],
    planetIds: ['lothal', 'peridea', 'dathomir', 'coruscant', 'corellia']
  }
];
