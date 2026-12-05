// Official StarWars.com chronological order for Star Wars: The Clone Wars
// 1 Theatrical Film (2008) + all 133 episodes (Seasons 1–7) = 134 entries grouped into narrative arcs,
// plus optional crossover notes for Tales of the Jedi.

export const CLONE_WARS_ARCS = [
  {
    id: 'arc-christophsis',
    titleRo: '1. The Battle of Christophsis & Arrival of Ahsoka Tano',
    year: '22 BBY',
    essential: true,
    noteRo:
      'Here is the series’ most famous chronological jump! Even though the theatrical film premiered in 2008, two episodes from Seasons 2 and 1 take place right before it during the siege of Christophsis.',
    bonusTieIn: 'Optional beforehand: Tales of the Jedi S1E01 ("Life and Death" — Ahsoka’s infancy, 35 BBY)',
    episodes: [
      { order: 1, code: 'S2E16', title: 'Cat and Mouse', noteRo: 'Anakin and Admiral Yularen break Admiral Trench’s blockade above Christophsis.' },
      { order: 2, code: 'S1E16', title: 'Hidden Enemy', noteRo: 'Anakin, Obi-Wan, and Rex uncover a clone traitor right before Ahsoka arrives.' },
      { order: 3, code: 'FILM', title: 'Star Wars: The Clone Wars (Film, 2008)', isFilm: true, noteRo: 'Ahsoka Tano becomes Anakin Skywalker’s Padawan during the mission to rescue Jabba the Hutt’s son.' }
    ]
  },
  {
    id: 'arc-domino-ryloth-early',
    titleRo: '2. Domino Squad Training & Early Campaigns',
    year: '22 BBY',
    essential: true,
    noteRo:
      'Episode S3E01 is essential: it introduces Fives, Echo, Hevy, Droidbait, and Cutup as cadets on Kamino (Domino Squad) right before their heroic Season 1 showcase (S1E05)!',
    episodes: [
      { order: 4, code: 'S3E01', title: 'Clone Cadets', essentialEp: true, noteRo: 'The origin of Domino Squad (Fives, Echo, Hevy) training on Kamino under Shaak Ti’s watch.' },
      { order: 5, code: 'S3E03', title: 'Supply Lines', noteRo: 'Prelude to the Ryloth campaign: Master Ima-Gun Di’s last stand and Bail Organa’s diplomacy.' },
      { order: 6, code: 'S1E01', title: 'Ambush', noteRo: 'Master Yoda and three clone troopers hold off an entire droid division led by Ventress on Toydaria.' },
      { order: 7, code: 'S1E02', title: 'Rising Malevolence', noteRo: 'Anakin and Ahsoka rescue Master Plo Koon from General Grievous’s ion superweapon.' },
      { order: 8, code: 'S1E03', title: 'Shadow of Malevolence', noteRo: 'Anakin’s Shadow Squadron launches a torpedo run on the warship Malevolence.' },
      { order: 9, code: 'S1E04', title: 'Destroy Malevolence', noteRo: 'Destroying the flagship Malevolence and rescuing Padmé from aboard it.' },
      { order: 10, code: 'S1E05', title: 'Rookies', essentialEp: true, noteRo: 'Direct sequel to S3E01! Rex and Cody defend Rishi Station alongside Hevy, Fives, and Echo.' }
    ]
  },
  {
    id: 'arc-s1-campaigns',
    titleRo: '3. Jedi Missions, Grievous, Hondo the Pirate & Liberation of Ryloth',
    year: '22 BBY – 21 BBY',
    essential: false,
    noteRo:
      'Varied campaigns from the war’s first year; the final 3 episodes (the Ryloth trilogy) are essential and introduce the homeworld of Hera Syndulla and her rebel father, Cham Syndulla!',
    episodes: [
      { order: 11, code: 'S1E06', title: 'Downfall of a Droid', noteRo: 'R2-D2 goes missing in space with Anakin’s unwiped tactical memory banks.' },
      { order: 12, code: 'S1E07', title: 'Duel of the Droids', noteRo: 'Infiltrating Separatist listening post Skytop Station to recover R2-D2.' },
      { order: 13, code: 'S1E08', title: 'Bombad Jedi', noteRo: 'Padmé and C-3PO run into Separatist trouble on Rodia.' },
      { order: 14, code: 'S1E09', title: 'Cloak of Darkness', essentialEp: true, noteRo: 'Ahsoka and Luminara Unduli guard captured Viceroy Nute Gunray against Ventress and traitor Captain Argyus.' },
      { order: 15, code: 'S1E10', title: 'Lair of Grievous', essentialEp: true, noteRo: 'Kit Fisto and his former Padawan Nahdar Vebb infiltrate General Grievous’s hidden fortress.' },
      { order: 16, code: 'S1E11', title: 'Dooku Captured', noteRo: 'First appearance of fan-favorite pirate boss Hondo Ohnaka — who manages to capture Count Dooku!' },
      { order: 17, code: 'S1E12', title: 'The Gungan General', noteRo: 'Anakin, Obi-Wan, and Dooku are shackled together inside Hondo’s pirate brig on Florrum.' },
      { order: 18, code: 'S1E13', title: 'Jedi Crash', noteRo: 'With Anakin critically wounded, Ahsoka and Aayla Secura crash-land on remote Maridun.' },
      { order: 19, code: 'S1E14', title: 'Defenders of Peace', noteRo: 'Defending a pacifist Lurmen village from a Separatist defoliator superweapon.' },
      { order: 20, code: 'S1E15', title: 'Trespass', essentialEp: true, noteRo: 'Rex, Obi-Wan, and Anakin on icy Orto Plutonia — a standout early episode about refusing unjust orders.' },
      { order: 21, code: 'S1E17', title: 'Blue Shadow Virus', noteRo: 'Uncovering an underground Separatist bioweapon lab on Naboo.' },
      { order: 22, code: 'S1E18', title: 'Mystery of a Thousand Moons', noteRo: 'Anakin and Obi-Wan race to Iego to find an antidote for the virus.' },
      { order: 23, code: 'S1E19', title: 'Storm over Ryloth', essentialEp: true, noteRo: 'Ahsoka loses most of her squadron after disobeying orders and learns her first hard lesson in command.' },
      { order: 24, code: 'S1E20', title: 'Innocents of Ryloth', essentialEp: true, noteRo: 'Clone troopers Waxer and Boil befriend a young Twi’lek girl (Numa, who returns grown-up in Rebels!).' },
      { order: 25, code: 'S1E21', title: 'Liberty on Ryloth', essentialEp: true, noteRo: 'Mace Windu and freedom fighter Cham Syndulla (Hera’s father!) liberate the capital of Ryloth.' }
    ]
  },
  {
    id: 'arc-holocron-zillo',
    titleRo: '4. The Holocron Heist (Cad Bane) & The Zillo Beast',
    year: '21 BBY',
    essential: true,
    noteRo:
      'Cad Bane makes his chronological debut stealing the list of Force-sensitive infants straight out of the Jedi Temple, while Palpatine secretly orders the cloning of the lightsaber-proof Zillo Beast (a plot thread picked back up in The Bad Batch!).',
    episodes: [
      { order: 26, code: 'S2E01', title: 'Holocron Heist', essentialEp: true, noteRo: 'Cad Bane infiltrates the Jedi Temple on Coruscant under orders from Darth Sidious.' },
      { order: 27, code: 'S2E02', title: 'Cargo of Doom', essentialEp: true, noteRo: 'A zero-gravity boarding battle to recover the stolen Holocron and kyber memory crystal.' },
      { order: 28, code: 'S2E03', title: 'Children of the Force', essentialEp: true, noteRo: 'Anakin and Ahsoka rescue kidnapped Force-sensitive infants from Sidious’s volcanic facility on Mustafar.' },
      { order: 29, code: 'S2E17', title: 'Bounty Hunters', noteRo: 'A tribute to Akira Kurosawa’s Seven Samurai on Felucia featuring Embo and Hondo.' },
      { order: 30, code: 'S2E18', title: 'The Zillo Beast', noteRo: 'An electro-proton bomb on Malastare awakens an ancient kaiju whose armor plating deflects lightsabers.' },
      { order: 31, code: 'S2E19', title: 'The Zillo Beast Strikes Back', noteRo: 'The Zillo Beast breaks loose on Coruscant and senses the dark nature of Chancellor Palpatine.' }
    ]
  },
  {
    id: 'arc-second-geonosis',
    titleRo: '5. The Second Battle of Geonosis & The Clone Deserter',
    year: '21 BBY',
    essential: true,
    noteRo:
      'One of the show’s grittiest pure-warfare arcs ("Landing at Point Rain"), followed by Geonosian hive-mind horror (where Barriss Offee attacks Ahsoka) and Rex’s moving encounter with clone deserter Cut Lawquane.',
    bonusTieIn: 'Optional: Tales of the Jedi S1E05 ("Practice Makes Perfect" — Anakin putting Ahsoka through grueling live-stun drills with the 501st)',
    episodes: [
      { order: 32, code: 'S2E04', title: 'Senate Spy', noteRo: 'Padmé spies on Senator Rush Clovis and uncovers plans for a massive new droid foundry on Geonosis.' },
      { order: 33, code: 'S2E05', title: 'Landing at Point Rain', essentialEp: true, noteRo: 'A harrowing D-Day-style aerial assault on Geonosis — one of the series’ finest pure-action episodes.' },
      { order: 34, code: 'S2E06', title: 'Weapons Factory', essentialEp: true, noteRo: 'Ahsoka and Padawan Barriss Offee infiltrate and blow up the foundry’s super-tanks from within.' },
      { order: 35, code: 'S2E07', title: 'Legacy of Terror', noteRo: 'Luminara is captured by Queen Karina the Great in the undead-haunted catacombs beneath Geonosis.' },
      { order: 36, code: 'S2E08', title: 'Brain Invaders', essentialEp: true, noteRo: 'Parasitic brain worms hijack the clones and Barriss Offee aboard a Republic medical frigate.' },
      { order: 37, code: 'S2E09', title: 'Grievous Intrigue', noteRo: 'Obi-Wan and Adi Gallia mount a rescue for Jedi Council Master Eeth Koth from Grievous’s clutches.' },
      { order: 38, code: 'S2E10', title: 'The Deserter', essentialEp: true, noteRo: 'Wounded on Saleucami, Rex shelters with a clone deserter raising a family (who returns in The Bad Batch!).' },
      { order: 39, code: 'S2E11', title: 'Lightsaber Lost', noteRo: 'Pickpocketed in Coruscant’s underworld, Ahsoka learns patience from elder Jedi Master Tera Sinube.' }
    ]
  },
  {
    id: 'arc-mandalore-boba-kamino',
    titleRo: '6. The Mandalore Plot, Boba Fett’s Revenge & Defense of Kamino',
    year: '21 BBY',
    essential: true,
    noteRo:
      'Foundational viewing for The Mandalorian, Rebels, and Ahsoka: we learn Obi-Wan’s romantic past with Duchess Satine Kryze, witness the Darksaber for the very first time in Pre Vizsla’s hands, and watch Fives and Echo earn ARC Trooper status defending Kamino!',
    episodes: [
      { order: 40, code: 'S2E12', title: 'The Mandalore Plot', essentialEp: true, noteRo: 'Obi-Wan visits Mandalore: the historic first screen appearance of both the Darksaber and Death Watch!' },
      { order: 41, code: 'S2E13', title: 'Voyage of Temptation', essentialEp: true, noteRo: 'Obi-Wan confesses to Satine that had she said the word, he would have left the Jedi Order for her.' },
      { order: 42, code: 'S2E14', title: 'Duchess of Mandalore', essentialEp: true, noteRo: 'Satine is hunted on Coruscant while Palpatine manipulates intelligence to justify occupying Mandalore.' },
      { order: 43, code: 'S2E20', title: 'Death Trap', essentialEp: true, noteRo: 'Young Boba Fett infiltrates a clone cadet brigade in a plot to assassinate Mace Windu.' },
      { order: 44, code: 'S2E21', title: 'R2 Come Home', essentialEp: true, noteRo: 'Anakin and Mace Windu are pinned beneath wreckage by Boba Fett and Aurra Sing.' },
      { order: 45, code: 'S2E22', title: 'Lethal Trackdown', essentialEp: true, noteRo: 'Plo Koon and Ahsoka track down and apprehend Boba Fett on Florrum.' },
      { order: 46, code: 'S3E05', title: 'Corruption', noteRo: 'Padmé visits Mandalore and uncovers a black-market smuggling ring poisoning schoolkids.' },
      { order: 47, code: 'S3E06', title: 'The Academy', noteRo: 'Ahsoka goes undercover teaching at Mandalore’s Royal Academy and exposes Prime Minister Almec’s treason.' },
      { order: 48, code: 'S3E07', title: 'Assassin', noteRo: 'Plagued by Force visions, Ahsoka foils Aurra Sing’s assassination attempt on Padmé on Alderaan.' },
      { order: 49, code: 'S3E02', title: 'ARC Troopers', essentialEp: true, noteRo: 'Grievous and Ventress invade Kamino! Clone 99’s heroic sacrifice and Fives and Echo’s promotion to ARC Troopers.' }
    ]
  },
  {
    id: 'arc-politics-ziro',
    titleRo: '7. Senate Intrigue, Hostage Crisis & Sabotaged Peace',
    year: '21 BBY',
    essential: false,
    noteRo:
      'Notice how Season 1’s finale S1E22 ("Hostage Crisis") actually sits all the way at #52 — sandwiched seamlessly between Cad Bane’s prep work (S3E08) and the manhunt for Ziro the Hutt (S3E09), while S2E15 caps the political trilogy!',
    episodes: [
      { order: 50, code: 'S3E04', title: 'Sphere of Influence', noteRo: 'Ahsoka teams up with Chairman Papanoida to rescue his kidnapped daughters from the Trade Federation.' },
      { order: 51, code: 'S3E08', title: 'Evil Plans', noteRo: 'Cad Bane abducts C-3PO and R2-D2 to extract blueprints of the Senate Building.' },
      { order: 52, code: 'S1E22', title: 'Hostage Crisis', essentialEp: true, noteRo: 'Cad Bane seizes the Senate (with Padmé and an unarmed Anakin inside!) to spring Ziro the Hutt from prison.' },
      { order: 53, code: 'S3E09', title: 'Hunt for Ziro', noteRo: 'Obi-Wan and Quinlan Vos race Cad Bane across Nal Hutta and Teth in pursuit of Ziro.' },
      { order: 54, code: 'S3E10', title: 'Heroes on Both Sides', essentialEp: true, noteRo: 'Ahsoka and Padmé secretly visit the Separatist capital of Raxus and discover decent idealists on the other side.' },
      { order: 55, code: 'S3E11', title: 'Pursuit of Peace', noteRo: 'Dooku and Palpatine covertly sabotage Padmé, Bail Organa, and Onaconda Farr’s Senate peace initiative.' },
      { order: 56, code: 'S2E15', title: 'Senate Murders', noteRo: 'Padmé investigates the poisoning of Senator Onaconda Farr inside the Senate.' }
    ]
  },
  {
    id: 'arc-nightsisters-mortis-citadel',
    titleRo: '8. Nightsisters, The Mortis Gods, The Citadel (Tarkin!) & Chewbacca',
    year: '20 BBY',
    essential: true,
    noteRo:
      'Here the show hits full creative stride (complete with updated character models for Anakin, Obi-Wan, and Ahsoka): Ventress’s betrayal, the creation of Savage Opress, the mythic Mortis trilogy (crucial for Rebels and Ahsoka!), and Anakin’s first meeting with Captain Tarkin.',
    episodes: [
      { order: 57, code: 'S3E12', title: 'Nightsisters', essentialEp: true, noteRo: 'Sidious orders Dooku to eliminate Ventress; she turns to Mother Talzin and her coven on Dathomir.' },
      { order: 58, code: 'S3E13', title: 'Monster', essentialEp: true, noteRo: 'Nightsister dark magick transforms Darth Maul’s brother, Savage Opress, into a hulking warrior!' },
      { order: 59, code: 'S3E14', title: 'Witches of the Mist', essentialEp: true, noteRo: 'A three-way lightsaber clash (Dooku vs. Ventress vs. Savage) and the first bombshell reveal that Darth Maul is alive!' },
      { order: 60, code: 'S3E15', title: 'Overlords', essentialEp: true, noteRo: 'Anakin, Obi-Wan, and Ahsoka are drawn into the mythic realm of Mortis, where the Father tests Anakin as the Chosen One.' },
      { order: 61, code: 'S3E16', title: 'Altar of Mortis', essentialEp: true, noteRo: 'The Son (Dark Side) corrupts Ahsoka; the Daughter (Light Side) gives her remaining life force to revive Ahsoka (explaining the convor Morai!).' },
      { order: 62, code: 'S3E17', title: 'Ghosts of Mortis', essentialEp: true, noteRo: 'The Son shows Anakin visions of his future as Darth Vader before the Father wipes the memory from his mind.' },
      { order: 63, code: 'S3E18', title: 'The Citadel', essentialEp: true, noteRo: 'Anakin, Obi-Wan, Ahsoka, Rex, Fives, and Echo break into the inescapable Citadel prison to rescue Even Piell and Captain Tarkin!' },
      { order: 64, code: 'S3E19', title: 'Counter Attack', essentialEp: true, noteRo: 'Fighting past warden Osi Sobeck’s traps and Echo’s apparent sacrifice during the prison break.' },
      { order: 65, code: 'S3E20', title: 'Citadel Rescue', essentialEp: true, noteRo: 'Anakin and Tarkin realize they share strikingly ruthless views on warfare — foreshadowing the Vader–Tarkin partnership!' },
      { order: 66, code: 'S3E21', title: 'Padawan Lost', noteRo: 'Abducted in battle, Ahsoka is hunted for sport on a jungle moon by Trandoshan game hunters.' },
      { order: 67, code: 'S3E22', title: 'Wookiee Hunt', noteRo: 'Ahsoka teams up with fellow captive Chewbacca to turn the tables on the Trandoshan slavers!' }
    ]
  },
  {
    id: 'arc-umbara-kadavo',
    titleRo: '9. Mon Cala, Nightmare on Umbara & Slaves of the Zygerrian Empire',
    year: '20 BBY',
    essential: true,
    noteRo:
      'The Umbara arc (S4E07–S4E10) is widely hailed as one of the top three story arcs in all of Star Wars: a harrowing war-film quartet putting Rex, Fives, and the 501st Legion under the command of treacherous Jedi General Pong Krell.',
    episodes: [
      { order: 68, code: 'S4E01', title: 'Water War', noteRo: 'Underwater civil war erupts on Mon Cala alongside a young Captain Ackbar!' },
      { order: 69, code: 'S4E02', title: 'Gungan Attack', noteRo: 'The Gungan Grand Army dives in to reinforce Prince Lee-Char on Mon Cala.' },
      { order: 70, code: 'S4E03', title: 'Prisoners', noteRo: 'Mon Calamari and Quarren unite against Separatist enforcer Riff Tamson.' },
      { order: 71, code: 'S4E04', title: 'Shadow Warrior', noteRo: 'A tense prisoner exchange on Naboo pits Gungan warriors against General Grievous.' },
      { order: 72, code: 'S4E05', title: 'Mercy Mission', noteRo: 'R2-D2 and C-3PO descend into a surreal subterranean world beneath quake-stricken Aleen.' },
      { order: 73, code: 'S4E06', title: 'Nomad Droids', noteRo: 'A whimsical Gulliver-inspired odyssey starring R2-D2 and C-3PO.' },
      { order: 74, code: 'S4E07', title: 'Darkness on Umbara', essentialEp: true, noteRo: 'MASTERPIECE: Anakin is recalled to Coruscant, leaving the 501st Legion under the callous Jedi General Pong Krell.' },
      { order: 75, code: 'S4E08', title: 'The General', essentialEp: true, noteRo: 'Rex is torn between soldierly duty and saving his brothers from Krell’s suicidal frontal assaults.' },
      { order: 76, code: 'S4E09', title: 'Plan of Dissent', essentialEp: true, noteRo: 'Fives, Jesse, and Hardcase defy Krell’s orders to destroy a supply ship and face court-martial execution.' },
      { order: 77, code: 'S4E10', title: 'Carnage of Krell', essentialEp: true, noteRo: 'Gut-wrenching friendly fire between the 501st and 212th and the clones’ mutiny against the fallen Krell!' },
      { order: 78, code: 'S4E11', title: 'Kidnapped', essentialEp: true, noteRo: 'Zygerrian slavers abduct an entire Togruta colony — striking deep at Anakin’s own childhood trauma.' },
      { order: 79, code: 'S4E12', title: 'Slaves of the Republic', essentialEp: true, noteRo: 'Anakin, Ahsoka, and Obi-Wan go undercover on Zygerria before Obi-Wan is enslaved on Kadavo.' },
      { order: 80, code: 'S4E13', title: 'Escape from Kadavo', essentialEp: true, noteRo: 'Freeing the Togruta captives from Kadavo as Anakin confronts the ghosts of his past.' }
    ]
  },
  {
    id: 'arc-obiwan-undercover-maul-return',
    titleRo: '10. Bo-Katan, Undercover Obi-Wan & The Return of Darth Maul',
    year: '20 BBY',
    essential: true,
    noteRo:
      'Bo-Katan Kryze’s debut (S4E14), the deepening rift between Anakin and the Jedi Council after Obi-Wan fakes his own death, Grievous’s slaughter of the Nightsisters on Dathomir, and Darth Maul’s jaw-dropping return!',
    episodes: [
      { order: 81, code: 'S4E14', title: 'A Friend in Need', essentialEp: true, noteRo: 'Lux Bonteri and Ahsoka cross paths with Death Watch on Carlac — marking Bo-Katan Kryze’s first Canon appearance!' },
      { order: 82, code: 'S4E15', title: 'Deception', essentialEp: true, noteRo: 'Obi-Wan fakes his own assassination (keeping Anakin in the dark!) and assumes bounty hunter Rako Hardeen’s face.' },
      { order: 83, code: 'S4E16', title: 'Friends and Enemies', essentialEp: true, noteRo: 'Blinded by grief and fury, Anakin hunts down Cad Bane and the disguised Obi-Wan.' },
      { order: 84, code: 'S4E17', title: 'The Box', essentialEp: true, noteRo: 'Obi-Wan competes inside Moralo Eval’s lethal murder-cube alongside the galaxy’s deadliest bounty hunters.' },
      { order: 85, code: 'S4E18', title: 'Crisis on Naboo', essentialEp: true, noteRo: 'Foiling Dooku’s plot to abduct Palpatine — leaving Anakin’s trust in the Jedi Council permanently fractured.' },
      { order: 86, code: 'S4E19', title: 'Massacre', essentialEp: true, noteRo: 'General Grievous wipes out Mother Talzin’s Nightsister clan on Dathomir (the massacre that shapes Morgan Elsbeth in Ahsoka!).' },
      { order: 87, code: 'S4E20', title: 'Bounty', essentialEp: true, noteRo: 'Left clanless, Asajj Ventress takes a mercenary job alongside young Boba Fett’s crew and Bossk.' },
      { order: 88, code: 'S4E21', title: 'Brothers', essentialEp: true, noteRo: 'Deep beneath junk-world Lotho Minor, Savage Opress finds his broken, half-mad brother: DARTH MAUL!' },
      { order: 89, code: 'S4E22', title: 'Revenge', essentialEp: true, noteRo: 'Mother Talzin restores Maul’s sanity and cybernetic legs, forcing Obi-Wan and Ventress into an uneasy alliance!' }
    ]
  },
  {
    id: 'arc-onderon-younglings-droids',
    titleRo: '11. Onderon Rebels (Saw Gerrera’s Origin!), Kyber Crystals & Gregor',
    year: '20 BBY – 19 BBY',
    essential: true,
    noteRo:
      'Watch the episode numbering here: S5E01 ("Revival") aired as the Season 5 premiere, but chronologically belongs at #102 right before Death Watch rescues Maul! First comes the origin of Saw Gerrera on Onderon (essential context for Andor and Rogue One!).',
    episodes: [
      { order: 90, code: 'S5E02', title: 'A War on Two Fronts', essentialEp: true, noteRo: 'Anakin, Obi-Wan, Ahsoka, and Rex train Onderon insurgents led by Steela and SAW GERRERA!' },
      { order: 91, code: 'S5E03', title: 'Front Runners', noteRo: 'Urban guerrilla warfare inside the capital of Iziz — laying the tactical blueprint for the future Rebel Alliance.' },
      { order: 92, code: 'S5E04', title: 'The Soft War', noteRo: 'Saw Gerrera is captured attempting a solo rescue of Onderon’s deposed king; tactical droid General Kalani arrives.' },
      { order: 93, code: 'S5E05', title: 'Tipping Points', essentialEp: true, noteRo: 'Onderon is freed, but Steela Gerrera’s tragic death hardens Saw into a ruthless extremist forever.' },
      { order: 94, code: 'S5E06', title: 'The Gathering', essentialEp: true, noteRo: 'Ahsoka and Yoda guide Jedi Younglings through the sacred crystal caves of Ilum to bond with their kyber crystals.' },
      { order: 95, code: 'S5E07', title: 'A Test of Strength', noteRo: 'Ancient droid architect Professor Huyang (the very same Huyang voiced by David Tennant in Ahsoka!) helps the Younglings build their lightsabers.' },
      { order: 96, code: 'S5E08', title: 'Bound for Rescue', noteRo: 'The Younglings go undercover with a traveling circus to rescue Ahsoka from Hondo’s pirates.' },
      { order: 97, code: 'S5E09', title: 'A Necessary Bond', noteRo: 'General Grievous storms Hondo’s stronghold on Florrum, forcing pirates and Jedi to team up.' },
      { order: 98, code: 'S5E10', title: 'Secret Weapons', noteRo: 'D-Squad: R2-D2 and diminutive Colonel Meebur Gascon embark on a droid espionage mission.' },
      { order: 99, code: 'S5E11', title: 'A Sunny Day in the Void', noteRo: 'D-Squad is stranded across the blinding emptiness of Abafar.' },
      { order: 100, code: 'S5E12', title: 'Missing in Action', essentialEp: true, noteRo: 'On Abafar, the droids discover amnesiac clone commando GREGOR (who returns in The Bad Batch and Star Wars Rebels!).' },
      { order: 101, code: 'S5E13', title: 'Point of No Return', noteRo: 'R2-D2 sacrifices himself to detonate a Separatist rhydonium bomb-ship before it reaches a Republic strategy summit.' }
    ]
  },
  {
    id: 'arc-maul-mandalore-ahsoka-trial',
    titleRo: '12. Maul’s Criminal Empire on Mandalore & Ahsoka Leaves the Order',
    year: '19 BBY',
    essential: true,
    noteRo:
      'Back-to-back all-time masterpieces: Maul forges the Shadow Collective, wins the Darksaber, conquers Mandalore, and duels Darth Sidious; immediately afterward, the Jedi Temple is bombed and Ahsoka Tano is framed and put on trial.',
    episodes: [
      { order: 102, code: 'S5E01', title: 'Revival', essentialEp: true, noteRo: 'Obi-Wan and Adi Gallia confront Maul and Savage on Florrum before pirates cripple the brothers’ escape ship.' },
      { order: 103, code: 'S5E14', title: 'Eminence', essentialEp: true, noteRo: 'Pre Vizsla and Bo-Katan rescue Maul and Savage, forging the Shadow Collective (Black Sun, Pykes, and Hutts).' },
      { order: 104, code: 'S5E15', title: 'Shades of Reason', essentialEp: true, noteRo: 'Maul topples Mandalore and defeats Pre Vizsla in single combat for the Darksaber — prompting Bo-Katan to break away!' },
      { order: 105, code: 'S5E16', title: 'The Lawless', essentialEp: true, noteRo: 'MASTERPIECE: Duchess Satine dies in Obi-Wan’s arms, Sundari erupts in civil war, and Darth Sidious personally duels Maul and Savage!' },
      { order: 106, code: 'S5E17', title: 'Sabotage', essentialEp: true, noteRo: 'A deadly bombing rocks the Jedi Temple on Coruscant; Anakin and Ahsoka are called back from the front to investigate.' },
      { order: 107, code: 'S5E18', title: 'The Jedi Who Knew Too Much', essentialEp: true, noteRo: 'Framed for murder, Ahsoka flees into Coruscant’s lower levels pursued by Admiral Tarkin and Anakin.' },
      { order: 108, code: 'S5E19', title: 'To Catch a Jedi', essentialEp: true, noteRo: 'Ahsoka strikes a wary alliance with Asajj Ventress down on Level 1313 to unmask the real bomber.' },
      { order: 109, code: 'S5E20', title: 'The Wrong Jedi', essentialEp: true, noteRo: 'MASTERPIECE: Expelled from the Jedi Order, Ahsoka is cleared at the eleventh hour when Anakin exposes Barriss Offee — yet heartbreakingly chooses to walk away.' }
    ]
  },
  {
    id: 'arc-lost-missions-s6',
    titleRo: '13. The Order 66 Conspiracy (Fives), Mystery of Sifo-Dyas & Yoda’s Journey',
    year: '19 BBY',
    essential: true,
    noteRo:
      'Season 6 ("The Lost Missions"): ARC Trooper Fives uncovers the organic inhibitor chips implanted in every clone’s brain, the Jedi learn too late that Count Dooku is Tyranus, and Qui-Gon Jinn guides Yoda to Dagobah and Moraband.',
    episodes: [
      { order: 110, code: 'S6E01', title: 'The Unknown', essentialEp: true, noteRo: 'Clone trooper Tup’s bio-chip malfunctions mid-battle on Ringo Vinda, driving him to execute a Jedi Master.' },
      { order: 111, code: 'S6E02', title: 'Conspiracy', essentialEp: true, noteRo: 'Fives and medical droid AZI-3 conduct a covert investigation inside Kamino’s cloning labs.' },
      { order: 112, code: 'S6E03', title: 'Fugitive', essentialEp: true, noteRo: 'Fives removes his own inhibitor chip and uncovers the horrifying truth behind Order 66!' },
      { order: 113, code: 'S6E04', title: 'Orders', essentialEp: true, noteRo: 'Palpatine frames Fives for an assassination attempt; Fives’s dying warning to Anakin and Rex ultimately saves Ahsoka’s life!' },
      { order: 114, code: 'S6E05', title: 'An Old Friend', noteRo: 'Padmé uncovers deep corruption inside the InterGalactic Banking Clan on Scipio.' },
      { order: 115, code: 'S6E06', title: 'The Rise of Clovis', noteRo: 'Anakin’s explosive jealousy flares up over Rush Clovis and Padmé.' },
      { order: 116, code: 'S6E07', title: 'Crisis at the Heart', noteRo: 'Palpatine engineers the crisis to seize supreme wartime control over the galaxy’s banks.' },
      { order: 117, code: 'S6E08', title: 'The Disappeared, Part I', noteRo: 'Mace Windu and Jar Jar Binks investigate vanishing Dagoyan Masters on Bardotta.' },
      { order: 118, code: 'S6E09', title: 'The Disappeared, Part II', noteRo: 'Mace Windu disrupts Mother Talzin’s dark ritual on Zardossa Stix.' },
      { order: 119, code: 'S6E10', title: 'The Lost One', essentialEp: true, noteRo: 'Obi-Wan and Anakin find Sifo-Dyas’s lightsaber and realize Count Dooku is Darth Tyranus — the man who commissioned the clone army!' },
      { order: 120, code: 'S6E11', title: 'Voices', essentialEp: true, noteRo: 'Qui-Gon Jinn’s disembodied voice reaches out through the Force, summoning Yoda to Dagobah.' },
      { order: 121, code: 'S6E12', title: 'Destiny', essentialEp: true, noteRo: 'Tested by the Force Priestesses, Yoda confronts his own dark shadow and witnesses a vision of Order 66.' },
      { order: 122, code: 'S6E13', title: 'Sacrifice', essentialEp: true, noteRo: 'Yoda journeys to the ancient Sith homeworld of Moraband (Korriban) and withstands Darth Sidious’s Sith sorcery.' }
    ]
  },
  {
    id: 'arc-season-7-finale',
    titleRo: '14. The Final Season: Ahsoka Underground, The Bad Batch & The Siege of Mandalore',
    year: '19 BBY (Concurrent with Episode III: Revenge of the Sith!)',
    essential: true,
    noteRo:
      'Note the official Season 7 order: the Martez sisters arc (S7E05–08) takes place BEFORE the Bad Batch arc (S7E01–04)! Then the final 4 episodes ("Siege of Mandalore", S7E09–12) form a breathtaking 90-minute feature running hour-by-hour alongside Revenge of the Sith!',
    bonusTieIn: 'Immediately after S7E12: Tales of the Jedi S1E06 ("Resolve" — Ahsoka at Padmé Amidala’s funeral and her duel with an Inquisitor)',
    episodes: [
      { order: 123, code: 'S7E05', title: 'Gone with a Trace', noteRo: 'Now living as a civilian mechanic on Coruscant’s Level 1313, Ahsoka meets sisters Trace and Rafa Martez.' },
      { order: 124, code: 'S7E06', title: 'Deal No Deal', noteRo: 'A spice run to Kessel for the Pyke Syndicate goes sideways.' },
      { order: 125, code: 'S7E07', title: 'Dangerous Debt', noteRo: 'Imprisoned by the Pykes on Oba Diah, Ahsoka spots Maul pulling the Shadow Collective’s strings!' },
      { order: 126, code: 'S7E08', title: 'Together Again', essentialEp: true, noteRo: 'Bo-Katan Kryze recruits Ahsoka to help liberate Mandalore from Maul’s grip.' },
      { order: 127, code: 'S7E01', title: 'The Bad Batch', essentialEp: true, noteRo: 'Rex and Cody call in Clone Force 99 (Hunter, Wrecker, Tech, Crosshair), suspecting Echo is still alive!' },
      { order: 128, code: 'S7E02', title: 'A Distant Echo', essentialEp: true, noteRo: 'Anakin (sharing a tender secret holocall with a pregnant Padmé!) and Rex rescue Echo from the Techno Union on Skako Minor.' },
      { order: 129, code: 'S7E03', title: 'On the Wings of Keeradaks', noteRo: 'Fighting their way off Skako Minor alongside the Bad Batch.' },
      { order: 130, code: 'S7E04', title: 'Unfinished Business', essentialEp: true, noteRo: 'Victory at Anaxes and Echo’s decision to join Clone Force 99.' },
      { order: 131, code: 'S7E09', title: 'Old Friends Not Forgotten', essentialEp: true, noteRo: 'GRAND FINALE (Part I): Anakin and Ahsoka’s bittersweet final farewell right before he races to rescue Palpatine (the opening of Episode III!), followed by the aerial drop onto Mandalore.' },
      { order: 132, code: 'S7E10', title: 'The Phantom Apprentice', essentialEp: true, noteRo: 'GRAND FINALE (Part II): Maul reveals Sidious’s true design for Anakin Skywalker, culminating in the motion-captured throne-room duel between Ahsoka and Maul!' },
      { order: 133, code: 'S7E11', title: 'Shattered', essentialEp: true, noteRo: 'GRAND FINALE (Part III): Ahsoka feels Anakin’s fall through the Force just as Order 66 triggers aboard the cruiser; a tearful Rex fights his chip long enough to whisper, "Find him... Fives!"' },
      { order: 134, code: 'S7E12', title: 'Victory and Death', essentialEp: true, noteRo: 'GRAND FINALE (Part IV): Escaping the doomed Venator cruiser, burying the fallen 501st troopers, and a haunting silent coda as Darth Vader finds Ahsoka’s lightsaber in the snow.' }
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
