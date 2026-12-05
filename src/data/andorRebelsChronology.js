// Detailed arc-by-arc and episode-by-episode chronology for:
// 1. ANDOR (Seasons 1 & 2, 24 episodes — structured in 3-episode blocks from 5 BBY down to 1 BBY + Rogue One)
// 2. STAR WARS REBELS (Seasons 1–4, all 75 episodes from 5 BBY to 1 BBY / post-Endor Epilogue)
// 3. BIRTH OF THE REBELLION SYNC (How Andor + Rebels + Rogue One interleave year by year from 5 BBY to 0 BBY!)

export const ANDOR_ARCS = [
  {
    id: 'andor-s1-ferrix',
    year: '5 BBY (Early)',
    yearSort: -5.4,
    titleRo: 'Season 1, Arc 1: Sparks on Morlana One & Ferrix',
    essential: true,
    noteRo: 'A deadly run-in inside Preox-Morlana corporate territory puts Cassian Andor in Syril Karn’s crosshairs and brings him face to face with mysterious buyer Luthen Rael.',
    episodes: [
      { order: 1, code: 'AND-S1E01', title: 'Kassa', noteRo: 'Searching for his lost sister on Morlana One, Cassian kills two corrupt corporate security officers.' },
      { order: 2, code: 'AND-S1E02', title: 'That Would Be Me', noteRo: 'Bix Caleen contacts "the Buyer" (Luthen Rael) to offload Cassian’s stolen Imperial Starpath unit.' },
      { order: 3, code: 'AND-S1E03', title: 'Reckoning', essentialEp: true, noteRo: 'Luthen Rael recruits Cassian amid a fiery ambush sprung against Syril Karn’s corporate tactical team on Ferrix.' }
    ]
  },
  {
    id: 'andor-s1-aldhani',
    year: '5 BBY',
    yearSort: -5.3,
    titleRo: 'Season 1, Arc 2: The Aldhani Heist ("The Eye")',
    essential: true,
    noteRo: 'The first massive financial blow struck against the Empire (80 million credits), triggering an immediate ISB crackdown and the punitive P.O.R.D. decree.',
    episodes: [
      { order: 4, code: 'AND-S1E04', title: 'Aldhani', noteRo: 'Cassian ("Clem") joins Vel Sartha’s highland rebel cell; on Coruscant we meet Senator Mon Mothma and ISB officer Dedra Meero.' },
      { order: 5, code: 'AND-S1E05', title: 'The Axe Forgets', noteRo: 'Distrust simmers inside the heist team as young idealist Nemik shares his rebel manifesto.' },
      { order: 6, code: 'AND-S1E06', title: 'The Eye', essentialEp: true, noteRo: 'MASTERPIECE: Stealing an entire Imperial sector payroll beneath the dazzling meteor storm of the Eye of Aldhani.' }
    ]
  },
  {
    id: 'andor-s1-narkina',
    year: '5 BBY',
    yearSort: -5.2,
    titleRo: 'Season 1, Arc 3: Imperial Gulag Narkina 5 ("One Way Out!")',
    essential: true,
    noteRo: 'Swept up on trumped-up charges on Niamos under an alias, Cassian experiences the Empire’s carceral machine firsthand and sparks a mass breakout beside Kino Loy.',
    episodes: [
      { order: 7, code: 'AND-S1E07', title: 'Announcement', noteRo: 'Imperial retaliation tightens across the galaxy; Cassian is handed a six-year prison sentence as "Keef Girgo" on Niamos.' },
      { order: 8, code: 'AND-S1E08', title: 'Narkina 5', essentialEp: true, noteRo: 'Cassian arrives on Kino Loy’s Unit Five-Two-D floor; meanwhile Luthen spars verbally with extremist Saw Gerrera.' },
      { order: 9, code: 'AND-S1E09', title: 'Nobody’s Listening!', essentialEp: true, noteRo: 'Dr. Gorst subjects Bix to sonic torture on Ferrix while a lethal cover-up on Level 2 exposes the prison’s horrifying secret.' },
      { order: 10, code: 'AND-S1E10', title: 'One Way Out', essentialEp: true, noteRo: 'ALL-TIME MASTERPIECE: Kino Loy rallies the Narkina 5 prison break, followed by Luthen Rael’s searing monologue to ISB mole Lonni Jung!' }
    ]
  },
  {
    id: 'andor-s1-rix-road',
    year: '5 BBY (Late)',
    yearSort: -5.1,
    titleRo: 'Season 1, Arc 4: Uprising on Rix Road (Ferrix)',
    essential: true,
    noteRo: 'Maarva Andor’s funeral draws every Season 1 player back to Ferrix at once: Cassian, Luthen, Dedra Meero, Syril, Vel, and Cinta.',
    episodes: [
      { order: 11, code: 'AND-S1E11', title: 'Daughter of Ferrix', noteRo: 'Cassian and Melshi escape Narkina 5; Luthen shreds an Imperial Arrestor Cruiser with his tricked-out Fondor Haulcraft.' },
      { order: 12, code: 'AND-S1E12', title: 'Rix Road', essentialEp: true, noteRo: 'MASTERPIECE: Maarva’s holographic rallying cry ("Fight the Empire!"), rescuing Bix, and Cassian offering his life to Luthen’s cause — plus the Death Star post-credits reveal!' }
    ]
  },
  {
    id: 'andor-s2-4bby',
    year: '4 BBY',
    yearSort: -4.2,
    titleRo: 'Season 2, Arc 5 (4 BBY): Wedding on Chandrila & Designs on Ghorman',
    essential: true,
    noteRo: 'Every three-episode chapter in Season 2 jumps forward one full year toward Rogue One! In 4 BBY, Director Krennic convenes a top-secret summit targeting the planet Ghorman.',
    episodes: [
      { order: 13, code: 'AND-S2E01', title: 'One Year Later', essentialEp: true, noteRo: 'Cassian steals an experimental TIE Avenger prototype; Krennic convenes a secret conclave on strip-mining Ghorman’s deep-substrate foliated kalkite.' },
      { order: 14, code: 'AND-S2E02', title: 'Sagrona Teema', noteRo: 'Cassian is held captive by a fractured, paranoid rebel band on Yavin 4 as Mon Mothma hosts her daughter’s wedding on Chandrila.' },
      { order: 15, code: 'AND-S2E03', title: 'Harvest', essentialEp: true, noteRo: 'An Imperial sweep closes in on agricultural Mina-Rau while Mon Mothma dances through quiet anguish as Luthen silences Tay Kolma.' }
    ]
  },
  {
    id: 'andor-s2-3bby',
    year: '3 BBY',
    yearSort: -3.2,
    titleRo: 'Season 2, Arc 6 (3 BBY): The Ghorman Trap & Shadow Networks',
    essential: true,
    noteRo: 'Dedra Meero and Syril Karn are deployed to deliberately stoke insurgency on Ghorman and manufacture a pretext for Imperial martial law.',
    episodes: [
      { order: 16, code: 'AND-S2E04', title: 'Ever Been to Ghorman?', noteRo: 'Cassian assesses the inexperienced Ghorman Front firsthand and warns Luthen they are walking into an Imperial trap.' },
      { order: 17, code: 'AND-S2E05', title: 'I Have Friends Everywhere', noteRo: 'Saw Gerrera and Wilmon Paak siphon volatile rhydonium while Vel and Cinta run the Ghorman weapons raid.' },
      { order: 18, code: 'AND-S2E06', title: 'What a Festive Evening', essentialEp: true, noteRo: 'Luthen, Mon Mothma, and Director Krennic trade razor-sharp barbs at Davo Sculdun’s Coruscant party while Bix exacts fiery payback on Dr. Gorst.' }
    ]
  },
  {
    id: 'andor-s2-2bby',
    year: '2 BBY',
    yearSort: -2.1,
    titleRo: 'Season 2, Arc 7 (2 BBY): The Ghorman Massacre & Mon Mothma’s Speech',
    essential: true,
    noteRo: 'DIRECT CROSSOVER BRIDGE TO STAR WARS REBELS! Right after S2E09 ("Welcome to the Rebellion"), Mon Mothma is picked up in deep space by the Ghost crew in Rebels S3E18 ("Secret Cargo") to broadcast her Dantooine proclamation!',
    episodes: [
      { order: 19, code: 'AND-S2E07', title: 'Messenger', noteRo: 'An organized Rebel base takes shape on Yavin 4; Cassian slips back onto besieged Ghorman for one final mission.' },
      { order: 20, code: 'AND-S2E08', title: 'Who Are You?', essentialEp: true, noteRo: 'LANDMARK TELEVISION: The harrowing Palmo Plaza Massacre on Ghorman and the recovery of the KX droid who becomes K-2SO!' },
      { order: 21, code: 'AND-S2E09', title: 'Welcome to the Rebellion', essentialEp: true, noteRo: 'MASTERPIECE: Mon Mothma names Emperor Palpatine as the true monster before the Galactic Senate, and Cassian fights her out of Coruscant!' }
    ]
  },
  {
    id: 'andor-s2-1bby',
    year: '1 BBY (Days Before Rogue One!)',
    yearSort: -1.05,
    titleRo: 'Season 2, Arc 8 (1 BBY): Luthen’s Sacrifice & The Road to Rogue One',
    essential: true,
    noteRo: 'The final days leading directly into Rogue One: ISB mole Lonni Jung uncovers the words "Death Star" and Galen Erso’s name inside Dedra Meero’s private files!',
    episodes: [
      { order: 22, code: 'AND-S2E10', title: 'Make It Stop', essentialEp: true, noteRo: 'Dedra Meero finally confronts Luthen Rael inside his antiquities shop, interwoven with flashbacks to Luthen and young Kleya’s origin.' },
      { order: 23, code: 'AND-S2E11', title: 'Who Else Knows?', essentialEp: true, noteRo: 'Kleya’s pulse-pounding solo infiltration of an Imperial hospital as Cassian, Melshi, and K-2SO race back to Coruscant.' },
      { order: 24, code: 'AND-S2E12', title: 'Jedha, Kyber, Erso', essentialEp: true, noteRo: 'SEAMLESS HANDOFF TO ROGUE ONE: Kleya reaches Yavin 4 with Luthen’s dying intelligence on Galen Erso, and Cassian boards his ship for the Ring of Kafrene!' }
    ]
  }
];

export const REBELS_ARCS = [
  {
    id: 'rebels-s1',
    year: '5 BBY – 4 BBY',
    yearSort: -4.8,
    titleRo: 'Season 1: Spark of Rebellion on Lothal & The "Fulcrum" Reveal (Ep. 1–15)',
    essential: true,
    noteRo: 'Street-rat Ezra Bridger joins the Ghost crew on Lothal; the Grand Inquisitor and Governor Tarkin step in, culminating in the reveal of Ahsoka Tano as "Fulcrum" and the arrival of Darth Vader!',
    episodes: [
      { order: 1, code: 'REB-S1E01', title: 'Spark of Rebellion: Part 1', essentialEp: true, noteRo: 'Ezra crosses paths with the crew of the Ghost (Kanan, Hera, Sabine, Zeb, and Chopper).' },
      { order: 2, code: 'REB-S1E02', title: 'Spark of Rebellion: Part 2', essentialEp: true, noteRo: 'Freeing Wookiee prisoners from Spice Mines of Kessel — where Kanan openly ignites his Jedi lightsaber!' },
      { order: 3, code: 'REB-S1E03', title: 'Droids in Distress', noteRo: 'C-3PO, R2-D2, and Senator Bail Organa learn of Lothal’s scrappy rebel cell.' },
      { order: 4, code: 'REB-S1E04', title: 'Fighter Flight', noteRo: 'Ezra and Zeb hijack an Imperial TIE Fighter (which plays a surprise role in the season finale!).' },
      { order: 5, code: 'REB-S1E05', title: 'Rise of the Old Masters', essentialEp: true, noteRo: 'The Grand Inquisitor baits a deadly trap at the Spire prison using Master Luminara Unduli’s remains.' },
      { order: 6, code: 'REB-S1E06', title: 'Breaking Ranks', noteRo: 'Ezra goes undercover as a cadet inside Lothal’s Imperial Academy.' },
      { order: 7, code: 'REB-S1E07', title: 'Out of Darkness', noteRo: 'Hera and Sabine run a perilous supply pickup arranged by mysterious informant "Fulcrum."' },
      { order: 8, code: 'REB-S1E08', title: 'Empire Day', essentialEp: true, noteRo: 'Empire Day celebrations on Lothal — coinciding with Ezra’s fifteenth birthday, born the day the Empire rose!' },
      { order: 9, code: 'REB-S1E09', title: 'Gathering Forces', essentialEp: true, noteRo: 'Cornered by the Grand Inquisitor, Ezra briefly taps into the Dark Side to protect Kanan.' },
      { order: 10, code: 'REB-S1E10', title: 'Path of the Jedi', essentialEp: true, noteRo: 'Inside Lothal’s hidden Jedi Temple, Master Yoda’s voice guides Kanan and Ezra, who builds his first lightsaber!' },
      { order: 11, code: 'REB-S1E11', title: 'Idiot’s Array', noteRo: 'Smooth-talking Lando Calrissian ropes the Ghost crew into a chaotic smuggling run.' },
      { order: 12, code: 'REB-S1E12', title: 'Vision of Hope', noteRo: 'Exiled dissident Senator Gall Trayvis springs an Imperial ambush.' },
      { order: 13, code: 'REB-S1E13', title: 'Call to Action', essentialEp: true, noteRo: 'Grand Moff Tarkin arrives on Lothal to take personal charge — capturing Kanan Jarrus!' },
      { order: 14, code: 'REB-S1E14', title: 'Rebel Resolve', essentialEp: true, noteRo: 'Defying Fulcrum’s caution, the crew learns Kanan is being held aboard Tarkin’s Star Destroyer over Mustafar.' },
      { order: 15, code: 'REB-S1E15', title: 'Fire Across the Galaxy', essentialEp: true, noteRo: 'Kanan duels the Grand Inquisitor above Mustafar, Phoenix Squadron arrives, AHSOKA TANO reveals herself as Fulcrum, and Tarkin brings in DARTH VADER!' }
    ]
  },
  {
    id: 'rebels-s2',
    year: '4 BBY – 3 BBY',
    yearSort: -3.5,
    titleRo: 'Season 2: Siege of Lothal, Captain Rex & Twilight of the Apprentice on Malachor (Ep. 16–37)',
    essential: true,
    noteRo: 'Darth Vader single-handedly shreds Phoenix Squadron and realizes his former Padawan Ahsoka Tano is alive; Captain Rex rejoins the fight, building to the legendary Malachor finale (Ahsoka vs. Vader, plus Maul)!',
    episodes: [
      { order: 16, code: 'REB-S2E01', title: 'The Siege of Lothal: Part 1', essentialEp: true, noteRo: 'Darth Vader tightens a ruthless noose around Lothal to draw out the Ghost crew.' },
      { order: 17, code: 'REB-S2E02', title: 'The Siege of Lothal: Part 2', essentialEp: true, noteRo: 'Vader and Ahsoka sense each other across space in the heat of dogfight combat!' },
      { order: 18, code: 'REB-S2E03', title: 'The Lost Commanders', essentialEp: true, noteRo: 'Ahsoka sends Kanan, Ezra, and Sabine to Seelos to recruit retired clone legend CAPTAIN REX (alongside Wolffe and Gregor)!' },
      { order: 19, code: 'REB-S2E04', title: 'Relics of the Old Republic', essentialEp: true, noteRo: 'The clones pit their battered Clone Wars AT-TE walker against Agent Kallus’s Imperial AT-ATs.' },
      { order: 20, code: 'REB-S2E05', title: 'Always Two There Are', noteRo: 'Two new Inquisitors — the Fifth Brother and Seventh Sister — corner Ezra, Sabine, and Zeb.' },
      { order: 21, code: 'REB-S2E06', title: 'Brothers of the Broken Horn', noteRo: 'Ezra crosses paths with charming Clone Wars pirate scoundrel Hondo Ohnaka.' },
      { order: 22, code: 'REB-S2E07', title: 'Wings of the Master', noteRo: 'Hera test-flies Quarrie’s heavy-hitting B-wing starfighter prototype.' },
      { order: 23, code: 'REB-S2E08', title: 'Blood Sisters', noteRo: 'Sabine Wren’s past at Mandalore’s Imperial Academy catches up with her through estranged friend Ketsu Onyo.' },
      { order: 24, code: 'REB-S2E09', title: 'Stealth Strike', noteRo: 'Rex and Kanan don Stormtrooper armor aboard a gravity-well Interdictor cruiser.' },
      { order: 25, code: 'REB-S2E10', title: 'The Future of the Force', essentialEp: true, noteRo: 'Ahsoka effortlessly outclasses both Inquisitors at once to save Force-sensitive infants.' },
      { order: 26, code: 'REB-S2E11', title: 'Legacy', noteRo: 'Ezra uncovers the bittersweet truth of his parents’ fate inside Imperial prisons.' },
      { order: 27, code: 'REB-S2E12', title: 'A Princess on Lothal', essentialEp: true, noteRo: 'Teenage Princess Leia Organa covertly delivers three Hammerhead corvettes to Phoenix Cell (the very design seen at Scarif in Rogue One!).' },
      { order: 28, code: 'REB-S2E13', title: 'The Protector of Concord Dawn', essentialEp: true, noteRo: 'Sabine and Hera square off with honorable Mandalorian squadron leader Fenn Rau.' },
      { order: 29, code: 'REB-S2E14', title: 'Legends of the Lasat', noteRo: 'Zeb guides surviving Lasat refugees through an imploding star cluster to ancestral world Lira San.' },
      { order: 30, code: 'REB-S2E15', title: 'The Call', essentialEp: true, noteRo: 'First appearance of the hyperspace-traveling star whales, the PURRGIL — pivotal to both the Rebels finale and Ahsoka!' },
      { order: 31, code: 'REB-S2E16', title: 'Homecoming', noteRo: 'Hera reunites with her father Cham Syndulla to hijack an Imperial carrier over Ryloth.' },
      { order: 32, code: 'REB-S2E17', title: 'The Honorable Ones', essentialEp: true, noteRo: 'Marooned together on an icy moon of Geonosis, Zeb and Agent Kallus forge mutual respect — planting the seeds of Kallus’s defection!' },
      { order: 33, code: 'REB-S2E18', title: 'Shroud of Darkness', essentialEp: true, noteRo: 'Inside the Lothal Temple, Kanan is knighted, Ezra communes with Yoda, and Ahsoka confronts the shattering truth that Anakin became Darth Vader!' },
      { order: 34, code: 'REB-S2E19', title: 'The Forgotten Droid', noteRo: 'Chopper and dry-witted Imperial inventory droid AP-5 secure coordinates for a safe rebel base on Atollon.' },
      { order: 35, code: 'REB-S2E20', title: 'The Mystery of Chopper Base', noteRo: 'Phoenix Squadron establishes Chopper Base on Atollon, unaware of the ancient Force entity Bendu watching nearby.' },
      { order: 36, code: 'REB-S2E21', title: 'Twilight of the Apprentice: Part 1', essentialEp: true, noteRo: 'MASTERPIECE: Ahsoka, Kanan, and Ezra descend into the Sith ruins of Malachor, where Ezra meets an aging MAUL!' },
      { order: 37, code: 'REB-S2E22', title: 'Twilight of the Apprentice: Part 2', essentialEp: true, noteRo: 'ALL-TIME MASTERPIECE: Maul blinds Kanan, and Ahsoka duels her former master Darth Vader atop the Sith temple ("I won’t leave you! Not this time.")!' }
    ]
  },
  {
    id: 'rebels-s3',
    year: '2 BBY',
    yearSort: -2.0,
    titleRo: 'Season 3: Grand Admiral Thrawn, The Darksaber, Mon Mothma & Twin Suns (Ep. 38–59)',
    essential: true,
    noteRo: 'Thrawn assumes command against the insurgency, Sabine trains with the Darksaber, Mon Mothma formally founds the Rebel Alliance (right after Andor S2E09!), and Obi-Wan and Maul settle their lifelong feud under Tatooine’s twin suns.',
    episodes: [
      { order: 38, code: 'REB-S3E01', title: 'Steps Into Shadow: Part 1', essentialEp: true, noteRo: 'A hardened Ezra consults the Sith Holocron, blinded Kanan meets the Bendu ("the one in the middle"), and GRAND ADMIRAL THRAWN enters the chessboard!' },
      { order: 39, code: 'REB-S3E02', title: 'Steps Into Shadow: Part 2', essentialEp: true, noteRo: 'Kanan and Ezra mend their bond and reclaim the Sith Holocron.' },
      { order: 40, code: 'REB-S3E03', title: 'The Holocrons of Fate', essentialEp: true, noteRo: 'Maul merges the Jedi and Sith Holocrons — discovering to his shock that OBI-WAN KENOBI still lives on a world with twin suns!' },
      { order: 41, code: 'REB-S3E04', title: 'The Antilles Extraction', noteRo: 'Sabine infiltrates Skystrike Academy to extract defecting TIE cadet Wedge Antilles (future Original Trilogy ace!).' },
      { order: 42, code: 'REB-S3E05', title: 'Hera’s Heroes', essentialEp: true, noteRo: 'Thrawn occupies Hera’s ancestral Ryloth estate and studies her family Kalikori heirloom to read her mind.' },
      { order: 43, code: 'REB-S3E06', title: 'The Last Battle', noteRo: 'Rex, Kanan, and Ezra fight "the final battle of the Clone Wars" against holdout tactical droid General Kalani on Agamar.' },
      { order: 44, code: 'REB-S3E07', title: 'Imperial Super Commandos', noteRo: 'Fenn Rau and Sabine clash with Imperial Mandalorian Viceroy Gar Saxon.' },
      { order: 45, code: 'REB-S3E08', title: 'Iron Squadron', noteRo: 'Commander Sato’s headstrong nephew tangles with Thrawn’s blockade.' },
      { order: 46, code: 'REB-S3E09', title: 'The Wynkahthu Job', noteRo: 'Hondo and Azmorigan team up with the crew aboard a doomed Imperial cargo ship.' },
      { order: 47, code: 'REB-S3E10', title: 'An Inside Man', essentialEp: true, noteRo: 'Thrawn inspects Lothal’s sabotaged factory lines as Agent Kallus reveals himself to Ezra and Kanan as the new "Fulcrum"!' },
      { order: 48, code: 'REB-S3E11', title: 'Visions and Voices', essentialEp: true, noteRo: 'After a Nightsister ritual with Maul on Dathomir, Sabine claims the legendary DARKSABER!' },
      { order: 49, code: 'REB-S3E12', title: 'Ghosts of Geonosis: Part 1', essentialEp: true, noteRo: 'The Ghost crew links up with SAW GERRERA on lifeless Geonosis to investigate what wiped out its population.' },
      { order: 50, code: 'REB-S3E13', title: 'Ghosts of Geonosis: Part 2', essentialEp: true, noteRo: 'Last surviving Geonosian "Klik-Klak" sketches the Death Star’s outline in the dirt as Saw clashes with the Ghost crew!' },
      { order: 51, code: 'REB-S3E14', title: 'Warhead', noteRo: 'Zeb, Chopper, and AP-5 reprogram one of Thrawn’s deadly recon infiltrator droids.' },
      { order: 52, code: 'REB-S3E15', title: 'Trials of the Darksaber', essentialEp: true, noteRo: 'MASTERPIECE: Kanan trains Sabine Wren with the Darksaber, pushing her to confront the guilt that drove her from Mandalore.' },
      { order: 53, code: 'REB-S3E16', title: 'Legacy of Mandalore', essentialEp: true, noteRo: 'Sabine returns home to Krownest and defeats Imperial Viceroy Gar Saxon in single combat.' },
      { order: 54, code: 'REB-S3E17', title: 'Through Imperial Eyes', essentialEp: true, noteRo: 'A taut cat-and-mouse spy thriller aboard Thrawn’s flagship Chimaera starring Kallus and ISB Colonel Yularen!' },
      { order: 55, code: 'REB-S3E18', title: 'Secret Cargo', essentialEp: true, noteRo: 'DIRECT SYNC WITH ANDOR S2E09: The Ghost crew refuels MON MOTHMA’s escape ship from Coruscant and broadcasts the founding declaration of the Rebel Alliance above Dantooine!' },
      { order: 56, code: 'REB-S3E19', title: 'Double Agent Droid', noteRo: 'Chopper and AP-5 foil an Imperial intelligence slicer ship.' },
      { order: 57, code: 'REB-S3E20', title: 'Twin Suns', essentialEp: true, noteRo: 'ALL-TIME MASTERPIECE: Beneath Tatooine’s desert stars, OBI-WAN KENOBI and MAUL settle everything in three razor-clean strokes by campfire light!' },
      { order: 58, code: 'REB-S3E21', title: 'Zero Hour: Part 1', essentialEp: true, noteRo: 'Thrawn deduces Chopper Base’s location on Atollon and springs a full Imperial fleet blockade!' },
      { order: 59, code: 'REB-S3E22', title: 'Zero Hour: Part 2', essentialEp: true, noteRo: 'Commander Sato’s heroic sacrifice, Bendu’s Force storm, and the surviving Phoenix ships retreating straight to Yavin 4!' }
    ]
  },
  {
    id: 'rebels-s4',
    year: '1 BBY (plus post-4 ABY Epilogue)',
    yearSort: -1.3,
    titleRo: 'Season 4: Bo-Katan Takes the Darksaber, World Between Worlds & Liberation of Lothal (Ep. 60–75)',
    essential: true,
    noteRo: 'The final season unfolds as one continuous 1 BBY saga: Kanan’s sacrifice, pulling Ahsoka into the World Between Worlds, and Ezra vanishing into deep space with Thrawn — capped by a post-Endor epilogue leading straight into Ahsoka!',
    episodes: [
      { order: 60, code: 'REB-S4E01', title: 'Heroes of Mandalore: Part 1', essentialEp: true, noteRo: 'Sabine, Ezra, Kanan, and Bo-Katan Kryze fight on Mandalore to destroy Sabine’s own arc-pulse superweapon ("The Duchess").' },
      { order: 61, code: 'REB-S4E02', title: 'Heroes of Mandalore: Part 2', essentialEp: true, noteRo: 'Sabine destroys the superweapon and entrusts the Darksaber to BO-KATAN KRYZE to unite the Mandalorian clans!' },
      { order: 62, code: 'REB-S4E03', title: 'In the Name of the Rebellion: Part 1', essentialEp: true, noteRo: 'At Base One on Yavin 4, Mon Mothma and Saw Gerrera clash fiercely via holoprojector over Rebel ethics!' },
      { order: 63, code: 'REB-S4E04', title: 'In the Name of the Rebellion: Part 2', essentialEp: true, noteRo: 'Saw, Ezra, and Sabine board a secret Imperial freighter hauling a colossal kyber crystal destined for the Death Star!' },
      { order: 64, code: 'REB-S4E05', title: 'The Occupation', essentialEp: true, noteRo: 'The Ghost crew slips back onto a Lothal choked with smoke and strip-mined by Imperial factories.' },
      { order: 65, code: 'REB-S4E06', title: 'Flight of the Defender', essentialEp: true, noteRo: 'Ezra and Sabine steal flight-recorder data from Thrawn’s TIE Defender Elite — encountering a mysterious Loth-wolf.' },
      { order: 66, code: 'REB-S4E07', title: 'Kindred', essentialEp: true, noteRo: 'Mystic Loth-wolves spirit the rebels across the hemisphere through Force-woven hyperspace pathways.' },
      { order: 67, code: 'REB-S4E08', title: 'Crawler Commandeers', noteRo: 'Hijacking an ore crawler to transmit TIE Defender schematics to Alliance Command on Yavin 4.' },
      { order: 68, code: 'REB-S4E09', title: 'Rebel Assault', essentialEp: true, noteRo: 'Hera’s X-wing strike over Lothal is ambushed by Thrawn’s fleet, leaving Hera captured by Governor Pryce and Noghri assassin Rukh!' },
      { order: 69, code: 'REB-S4E10', title: 'Jedi Night', essentialEp: true, noteRo: 'HEARTBREAKING MASTERPIECE: Kanan Jarrus regains his sight for one final instant to look upon Hera as he holds back a fuel-depot inferno to save his family.' },
      { order: 70, code: 'REB-S4E11', title: 'DUME', essentialEp: true, noteRo: 'Grieving Kanan’s loss, Ezra meets giant Loth-wolf "Dume" and learns the Emperor is excavating Lothal’s Jedi Temple.' },
      { order: 71, code: 'REB-S4E12', title: 'Wolves and a Door', essentialEp: true, noteRo: 'Ezra deciphers the moving mural of the Mortis Gods (Father, Daughter, and Son) to unlock a mystical portal!' },
      { order: 72, code: 'REB-S4E13', title: 'A World Between Worlds', essentialEp: true, noteRo: 'MYTHIC MASTERPIECE: Stepping outside time, Ezra pulls Ahsoka Tano from her duel with Vader on Malachor and resists Emperor Palpatine’s Sith fire!' },
      { order: 73, code: 'REB-S4E14', title: 'A Fool’s Hope', essentialEp: true, noteRo: 'Rex, Kallus, Hondo, Melch, Gregor, and Wolffe rally to Lothal to stand beside Ezra in one desperate gambit.' },
      { order: 74, code: 'REB-S4E15', title: 'Family Reunion – and Farewell: Part 1', essentialEp: true, noteRo: 'Ezra’s bold plan lures the Imperial garrison inside the Capitol dome before Thrawn bombards Capital City and brings Ezra before Palpatine’s hologram.' },
      { order: 75, code: 'REB-S4E16', title: 'Family Reunion – and Farewell: Part 2', essentialEp: true, noteRo: 'LEGENDARY FINALE: Answering Ezra’s call, a pod of Purrgil wraps Thrawn’s flagship and leaps with Ezra and Thrawn into another galaxy! Post-Endor epilogue: Ahsoka the White arrives for Sabine to go find Ezra (launching AHSOKA!).' }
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

// Year-by-year interleaved viewing guide (5 BBY -> 0 BBY) for the ultimate Birth of the Rebellion marathon!
export const REBELLION_INTERLEAVED_STEPS = [
  {
    step: 1,
    year: '5 BBY (Autumn)',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Complete Season 1 (Ep. 1–12)',
    whyRo: 'The clandestine rise of Luthen Rael’s Axis network, the Aldhani payroll heist (triggering galaxy-wide Imperial crackdowns), Narkina 5, and the Rix Road uprising on Ferrix.'
  },
  {
    step: 2,
    year: '5 BBY – 4 BBY',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Complete Season 1 (Ep. 1–15)',
    whyRo: 'Simultaneously out on Lothal in the Outer Rim, the Ghost crew begins open strikes against the Empire while Bail Organa and Ahsoka Tano ("Fulcrum") link isolated rebel cells into Phoenix Squadron.'
  },
  {
    step: 3,
    year: '4 BBY',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Season 2, Episodes 1–3 (The 4 BBY Arc)',
    whyRo: 'Director Krennic launches his covert campaign to strip-mine Ghorman’s kalkite for the Death Star, while disorganized insurgents bicker in the jungles of Yavin 4.'
  },
  {
    step: 4,
    year: '4 BBY – 3 BBY',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Complete Season 2 (Ep. 1–22)',
    whyRo: 'Darth Vader ravages Phoenix Squadron, Captain Rex joins the Rebellion, young Leia delivers Hammerhead corvettes, and Ahsoka faces Darth Vader inside the Sith temple on Malachor.'
  },
  {
    step: 5,
    year: '3 BBY',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Season 2, Episodes 4–6 (The 3 BBY Arc)',
    whyRo: 'The ISB baits the Ghorman resistance into an insurgent trap while Saw Gerrera escalates radical asymmetric warfare.'
  },
  {
    step: 6,
    year: '2 BBY (Part I)',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Season 3, Episodes 1–17',
    whyRo: 'Grand Admiral Thrawn enters the fray, Saw Gerrera investigates desolate Geonosis (giving the Rebels their first visual hint of the Death Star), and Sabine trains with the Darksaber.'
  },
  {
    step: 7,
    year: '2 BBY (The Historic Turning Point!)',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Season 2, Episodes 7–9 ("Who Are You?" & "Welcome to the Rebellion")',
    whyRo: 'The Palmo Plaza Massacre on Ghorman compels Mon Mothma to denounce Emperor Palpatine on the Senate floor — followed immediately by Cassian Andor’s high-stakes extraction from Coruscant!'
  },
  {
    step: 8,
    year: '2 BBY (Immediate Handoff!)',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Season 3, Episodes 18–22 ("Secret Cargo", "Twin Suns" & "Zero Hour")',
    whyRo: 'HOURS AFTER Andor S2E09: The Ghost crew rendezvous with Mon Mothma in deep space so she can broadcast her second speech above Dantooine formally uniting the Rebel fleet! Followed by Obi-Wan vs. Maul and Phoenix survivors relocating from Atollon straight to YAVIN 4!'
  },
  {
    step: 9,
    year: '1 BBY (Part I)',
    series: 'Rebels',
    badgeColor: '#a855f7',
    range: 'Star Wars Rebels — Complete Season 4 (Ep. 1–16, keeping the post-Endor epilogue in mind)',
    whyRo: 'Launching from Yavin 4 (after Mon Mothma’s heated break with Saw Gerrera), the Ghost crew departs to liberate Lothal — explaining cleanly why Kanan, Ezra, and Thrawn are absent from Rogue One and the Original Trilogy, while Hera and Chopper return to Yavin 4 for Rogue One!'
  },
  {
    step: 10,
    year: '1 BBY (Final Days)',
    series: 'Andor',
    badgeColor: '#f97316',
    range: 'Andor — Season 2, Episodes 10–12 ("Jedha, Kyber, Erso")',
    whyRo: 'Luthen Rael gives his life so Kleya can get the words "Jedha, Kyber, Galen Erso, Death Star" to Yavin 4; in the closing shot, Cassian walks out to board his U-wing bound for Kafrene.'
  },
  {
    step: 11,
    year: '1 BBY → 0 BBY',
    series: 'Rogue One',
    badgeColor: '#22d3ee',
    range: 'Rogue One: A Star Wars Story (leading 10 minutes later into Episode IV: A New Hope!)',
    whyRo: 'Cassian touches down on Kafrene, recruits Jyn Erso, Yavin 4 pages "General Syndulla" as Chopper rolls past and the Ghost fights over Scarif, and the stolen Death Star plans reach Princess Leia’s hands!'
  }
];
