import { ALL_CLONE_WARS_EPISODES } from './cloneWarsChronology.js';
import { ALL_REBELS_EPISODES } from './andorRebelsChronology.js';

// Builds broadcast-order seasons from the chronological viewing guides, so the
// episode notes stay in one place. Codes become S01E01 like the other shows.
function seasonsFromGuide(episodes, seasonMeta) {
  const bySeason = {};
  for (const e of episodes) {
    const m = e.code.match(/S(\d+)E(\d+)$/);
    if (!m) continue;
    const s = Number(m[1]);
    const n = Number(m[2]);
    (bySeason[s] = bySeason[s] || []).push({
      ep: n,
      code: `S${String(s).padStart(2, '0')}E${String(n).padStart(2, '0')}`,
      title: e.title,
      synopsis: `${e.noteRo} (Chronological watch order #${e.order}.)`
    });
  }
  return seasonMeta.map((meta) => ({
    ...meta,
    episodes: (bySeason[meta.season] || []).sort((a, b) => a.ep - b.ep)
  }));
}

export const CLONE_WARS_TV_DATA = {
  id: 'clone-wars-tv',
  title: 'Star Wars: The Clone Wars',
  years: '2008–2020',
  network: 'Cartoon Network / Netflix / Disney+',
  creator: 'George Lucas & Dave Filoni',
  seasonsCount: 7,
  episodesCount: 133,
  accent: '#38bdf8',
  secondaryAccent: '#f59e0b',
  tagline: 'Three years of galactic war, seen through the Jedi, the clones, and the Padawan who outgrew the Order.',
  overview:
    'Bridging Attack of the Clones and Revenge of the Sith, Dave Filoni\'s animated epic turns a war that the films only glimpsed into a sprawling anthology of arcs: frontline clone combat, Senate intrigue, Mandalorian politics, Sith conspiracies and the moral education of Ahsoka Tano. What began as a kids\' show matures season by season into one of the richest pieces of Star Wars storytelling, ending with the Siege of Mandalore running in parallel with Order 66.',
  characters: [
    {
      name: 'Anakin Skywalker',
      actor: 'Matt Lanter',
      role: 'Jedi Knight & General of the 501st Legion',
      bio: 'Brilliant, reckless and fiercely loyal to the people he loves, Anakin wins battle after battle while his anger and distrust of the Jedi Council grow, step by step, toward his fall.'
    },
    {
      name: 'Ahsoka Tano',
      actor: 'Ashley Eckstein',
      role: 'Anakin\'s Padawan',
      bio: 'Arriving as a brash fourteen-year-old Togruta, Ahsoka becomes a seasoned commander, is framed for a bombing at the Jedi Temple, and walks away from the Order, only to return for the Siege of Mandalore.'
    },
    {
      name: 'Obi-Wan Kenobi',
      actor: 'James Arnold Taylor',
      role: 'Jedi Master & Council Member',
      bio: 'The calm negotiator of the Jedi Council, Obi-Wan balances Anakin\'s impulsiveness, his own feelings for Duchess Satine of Mandalore, and a long duel with the returned Darth Maul.'
    },
    {
      name: 'Captain Rex',
      actor: 'Dee Bradley Baker',
      role: 'Clone Captain, 501st Legion',
      bio: 'The steady heart of the clone army, Rex grows from a by-the-book soldier into a man who questions orders, a journey that makes the clones feel like individuals rather than copies.'
    },
    {
      name: 'Asajj Ventress',
      actor: 'Nika Futterman',
      role: 'Dooku\'s Assassin turned Bounty Hunter',
      bio: 'Betrayed by Count Dooku and the Nightsisters\' massacre on Dathomir, Ventress drifts from Sith apprentice to bounty hunter to reluctant ally of the Jedi.'
    },
    {
      name: 'Darth Maul',
      actor: 'Sam Witwer',
      role: 'Former Sith Apprentice',
      bio: 'Rebuilt on spider-like legs after Naboo, Maul returns with his brother Savage Opress, seizes Mandalore through the Shadow Collective, and becomes the final enemy of the war.'
    }
  ],
  seasons: seasonsFromGuide(ALL_CLONE_WARS_EPISODES, [
    { season: 1, title: 'Season 1', year: '2008–2009', summary: 'The early war: Ahsoka finds her footing, Grievous hunts Jedi, and the Malevolence and Ryloth campaigns test the new clone army.' },
    { season: 2, title: 'Season 2: Rise of the Bounty Hunters', year: '2009–2010', summary: 'Cad Bane\'s Holocron heist, the Geonosis brain-worm arc, Mandalore\'s pacifist government under Duchess Satine, and the arrival of Boba Fett.' },
    { season: 3, title: 'Season 3: Secrets Revealed', year: '2010–2011', summary: 'Domino Squad\'s origin on Kamino, the Nightsisters of Dathomir, the Mortis trilogy with the Father, the Son and the Daughter, and Ahsoka\'s capture by Trandoshan hunters.' },
    { season: 4, title: 'Season 4: Battle Lines', year: '2011–2012', summary: 'The Battle of Mon Cala, the harrowing Umbara arc with Pong Krell, Obi-Wan\'s faked death, and the return of Darth Maul.' },
    { season: 5, title: 'Season 5', year: '2012–2013', summary: 'Onderon\'s rebels, Jedi younglings on Ilum, Maul\'s Shadow Collective taking Mandalore, and the bombing of the Jedi Temple that drives Ahsoka from the Order.' },
    { season: 6, title: 'Season 6: The Lost Missions', year: '2014', summary: 'Fives uncovers the inhibitor chips, Yoda journeys to discover the secret of eternal life, and Sifo-Dyas\'s role in creating the clone army comes to light.' },
    { season: 7, title: 'Season 7: The Final Season', year: '2020', summary: 'The Bad Batch rescue Echo, Ahsoka lives among ordinary people in Coruscant\'s underworld, and the Siege of Mandalore collides with Order 66.' }
  ])
};

export const REBELS_TV_DATA = {
  id: 'rebels-tv',
  title: 'Star Wars Rebels',
  years: '2014–2018',
  network: 'Disney XD',
  creator: 'Dave Filoni, Simon Kinberg & Carrie Beck',
  seasonsCount: 4,
  episodesCount: 75,
  accent: '#c084fc',
  secondaryAccent: '#f97316',
  tagline: 'A found family on a freighter called the Ghost helps light the spark of the Rebel Alliance.',
  overview:
    'Set in the years before A New Hope, Rebels follows the crew of the Ghost: Jedi survivor Kanan Jarrus, pilot Hera Syndulla, Mandalorian artist Sabine Wren, Lasat warrior Zeb, the cranky droid Chopper and the street kid Ezra Bridger, who turns out to be strong in the Force. Their small cell on Lothal grows into Phoenix Squadron and the Rebel Alliance while they face Inquisitors, Darth Vader, Maul and Grand Admiral Thrawn.',
  characters: [
    {
      name: 'Ezra Bridger',
      actor: 'Taylor Gray',
      role: 'Lothal Orphan & Jedi Padawan',
      bio: 'Born on the day the Empire rose, Ezra goes from pickpocket to Kanan\'s apprentice, flirts with the dark side through a Sith holocron, and finally gives up everything to free Lothal.'
    },
    {
      name: 'Kanan Jarrus',
      actor: 'Freddie Prinze Jr.',
      role: 'Jedi Survivor (Caleb Dume)',
      bio: 'A Padawan who escaped Order 66 and buried his past, Kanan relearns the Jedi path by teaching Ezra, even after Maul blinds him on Malachor.'
    },
    {
      name: 'Hera Syndulla',
      actor: 'Vanessa Marshall',
      role: 'Captain of the Ghost & Phoenix Leader',
      bio: 'The Twi\'lek pilot who holds the crew together, Hera becomes one of the Rebellion\'s best commanders and the emotional center of the family.'
    },
    {
      name: 'Sabine Wren',
      actor: 'Tiya Sircar',
      role: 'Mandalorian Explosives Expert & Artist',
      bio: 'A graffiti artist with a rebellious streak and a guilty past at the Imperial Academy, Sabine wields the Darksaber and reunites her clan against the Empire.'
    },
    {
      name: 'Grand Admiral Thrawn',
      actor: 'Lars Mikkelsen',
      role: 'Imperial Strategist',
      bio: 'The Chiss tactician who studies his enemies through their art, Thrawn arrives in Season 3 and nearly destroys the Rebellion before his fight at Lothal ends in mystery.'
    },
    {
      name: 'Ahsoka Tano',
      actor: 'Ashley Eckstein',
      role: 'Fulcrum, Rebel Intelligence',
      bio: 'Anakin\'s former Padawan, now working in the shadows as the agent Fulcrum, faces her old master as Darth Vader in a duel on Malachor.'
    }
  ],
  seasons: seasonsFromGuide(ALL_REBELS_EPISODES, [
    { season: 1, title: 'Season 1: Spark of Rebellion', year: '2014–2015', summary: 'Ezra joins the Ghost crew on Lothal, Kanan resumes his Jedi path against the Grand Inquisitor, and Fulcrum is revealed to be Ahsoka Tano.' },
    { season: 2, title: 'Season 2: Siege of Lothal', year: '2015–2016', summary: 'Darth Vader hunts Phoenix Squadron, Captain Rex returns, and the season closes on Malachor with Maul, the Sith temple and Ahsoka\'s duel with her old master.' },
    { season: 3, title: 'Season 3', year: '2016–2017', summary: 'Grand Admiral Thrawn takes command, Sabine reclaims the Darksaber, and Obi-Wan Kenobi and Maul settle their rivalry on Tatooine.' },
    { season: 4, title: 'Season 4: The Final Season', year: '2017–2018', summary: 'Mandalore\'s civil war, Kanan\'s sacrifice, the World Between Worlds, and the liberation of Lothal.' }
  ])
};

export const MANDALORIAN_DATA = {
  id: 'the-mandalorian',
  title: 'The Mandalorian',
  years: '2019–2023',
  network: 'Disney+ / Lucasfilm',
  creator: 'Jon Favreau',
  seasonsCount: 3,
  episodesCount: 24,
  accent: '#94a3b8',
  secondaryAccent: '#10b981',
  tagline: 'A lone bounty hunter, a mysterious child, and the long road to becoming a family.',
  overview:
    'Five years after Return of the Jedi, a Mandalorian bounty hunter named Din Djarin takes a job from Imperial remnants and finds that the target is a small green child strong in the Force. Breaking his guild\'s rules to protect him, Din sets off across the Outer Rim in a western-style quest that pulls in old Clone Wars and Rebels characters, the return of Luke Skywalker, and the fight to reclaim Mandalore.',
  characters: [
    {
      name: 'Din Djarin',
      actor: 'Pedro Pascal',
      role: 'Mandalorian Bounty Hunter',
      bio: 'A foundling raised by a strict Mandalorian covert who never removes his helmet, Din learns that his creed, his clan and his heart all point toward the child he was hired to deliver.'
    },
    {
      name: 'Grogu',
      actor: 'Puppetry & visual effects',
      role: 'Force-Sensitive Foundling',
      bio: 'Rescued from Order 66 and hidden for decades, the fifty-year-old child chooses between Luke Skywalker\'s training and life as Din Djarin\'s apprentice.'
    },
    {
      name: 'Bo-Katan Kryze',
      actor: 'Katee Sackhoff',
      role: 'Former Ruler of Mandalore',
      bio: 'Sister of Duchess Satine and veteran of the Clone Wars, Bo-Katan hunts for the Darksaber and must earn her people\'s trust again.'
    },
    {
      name: 'Moff Gideon',
      actor: 'Giancarlo Esposito',
      role: 'Imperial Warlord',
      bio: 'A former ISB officer who survived the Empire\'s fall, Gideon wants Grogu\'s blood for a secret cloning project and keeps the Darksaber as a trophy.'
    },
    {
      name: 'Greef Karga',
      actor: 'Carl Weathers',
      role: 'Bounty Guild Agent & Magistrate of Nevarro',
      bio: 'The guild agent who first hands Din the job turns from enemy to ally and later rebuilds Nevarro as its high magistrate.'
    },
    {
      name: 'Cara Dune',
      actor: 'Gina Carano',
      role: 'Former Rebel Shock Trooper',
      bio: 'A battle-hardened veteran from Alderaan who helps defend Sorgan and Nevarro and becomes a New Republic marshal.'
    }
  ],
  seasons: [
    {
      season: 1,
      title: 'Season 1: The Bounty',
      year: '2019',
      summary: 'Din Djarin finds the child he was hired to capture, breaks the guild code to save him, and goes on the run from Moff Gideon.',
      episodes: [
        { ep: 1, code: 'S01E01', title: 'Chapter 1: The Mandalorian', synopsis: 'After bringing in a bounty on an icy world, the Mandalorian accepts a secret job from a shadowy Imperial client and, with the help of the moisture farmer Kuiil and the droid IG-11, finds that the target is a small child.' },
        { ep: 2, code: 'S01E02', title: 'Chapter 2: The Child', synopsis: 'Jawas strip the Razor Crest for parts, and the Mandalorian must fight a mudhorn to get them back. The child stuns everyone by lifting the beast with the Force.' },
        { ep: 3, code: 'S01E03', title: 'Chapter 3: The Sin', synopsis: 'The Mandalorian hands over the child on Nevarro and is paid in beskar steel, but his conscience sends him back to rescue the boy, turning the whole guild against him until his covert comes to his aid.' },
        { ep: 4, code: 'S01E04', title: 'Chapter 4: Sanctuary', synopsis: 'Hiding on the forest planet Sorgan, the Mandalorian and former shock trooper Cara Dune train villagers to fight off raiders and an AT-ST.' },
        { ep: 5, code: 'S01E05', title: 'Chapter 5: The Gunslinger', synopsis: 'On Tatooine, the Mandalorian helps a young would-be bounty hunter capture the assassin Fennec Shand, and learns the hard way that the rookie wants the child for himself.' },
        { ep: 6, code: 'S01E06', title: 'Chapter 6: The Prisoner', synopsis: 'An old crew hires the Mandalorian to break a prisoner out of a New Republic prison ship, then tries to double-cross him.' },
        { ep: 7, code: 'S01E07', title: 'Chapter 7: The Reckoning', synopsis: 'Greef Karga offers peace if the Mandalorian helps kill his old Imperial client on Nevarro, and the reunion with Cara, Kuiil and a reprogrammed IG-11 goes wrong.' },
        { ep: 8, code: 'S01E08', title: 'Chapter 8: Redemption', synopsis: 'Surrounded by stormtroopers, the allies fight their way out while Moff Gideon reveals himself, IG-11 makes a sacrifice, and the Armorer names the child as the Mandalorian\'s foundling.' }
      ]
    },
    {
      season: 2,
      title: 'Season 2: The Jedi',
      year: '2020',
      summary: 'Searching for the child\'s people, Din meets Bo-Katan, Ahsoka Tano and Boba Fett, before Luke Skywalker answers Grogu\'s call.',
      episodes: [
        { ep: 1, code: 'S02E01', title: 'Chapter 9: The Marshal', synopsis: 'On Tatooine, Din helps Marshal Cobb Vanth and the Tusken Raiders kill a krayt dragon in exchange for Boba Fett\'s old armor.' },
        { ep: 2, code: 'S02E02', title: 'Chapter 10: The Passenger', synopsis: 'Ferrying a Frog Lady and her eggs to her husband, the crippled Razor Crest crashes on an ice planet swarming with spiders.' },
        { ep: 3, code: 'S02E03', title: 'Chapter 11: The Heiress', synopsis: 'On Trask, Din meets Bo-Katan Kryze, who takes off her helmet and tells him he belongs to a cult, and helps her raid an Imperial freighter.' },
        { ep: 4, code: 'S02E04', title: 'Chapter 12: The Siege', synopsis: 'Back on Nevarro, Din joins Greef and Cara to destroy a remnant base and discovers that Gideon is experimenting with the child\'s blood.' },
        { ep: 5, code: 'S02E05', title: 'Chapter 13: The Jedi', synopsis: 'On Corvus, Din finds Ahsoka Tano, who learns the child\'s name is Grogu and that he survived the fall of the Jedi Temple.' },
        { ep: 6, code: 'S02E06', title: 'Chapter 14: The Tragedy', synopsis: 'Grogu reaches out through the Force on Tython, Boba Fett and Fennec Shand arrive, and dark troopers carry the child away.' },
        { ep: 7, code: 'S02E07', title: 'Chapter 15: The Believer', synopsis: 'To find Gideon\'s cruiser, Din and the ex-Imperial sharpshooter Migs Mayfeld infiltrate a refinery on Morak, and Din has to take off his helmet.' },
        { ep: 8, code: 'S02E08', title: 'Chapter 16: The Rescue', synopsis: 'Din and his allies storm Gideon\'s cruiser. Din wins the Darksaber, and a lone Jedi in black arrives to cut through the dark troopers and take Grogu.' }
      ]
    },
    {
      season: 3,
      title: 'Season 3: Mandalore',
      year: '2023',
      summary: 'Reunited with Grogu, Din seeks redemption in the living waters under Mandalore, and Bo-Katan unites the scattered clans to take their planet back.',
      episodes: [
        { ep: 1, code: 'S03E01', title: 'Chapter 17: The Apostate', synopsis: 'Din and Grogu return to Nevarro to restore IG-11 and set out for Mandalore, where Din must bathe in the living waters to be forgiven.' },
        { ep: 2, code: 'S03E02', title: 'Chapter 18: The Mines of Mandalore', synopsis: 'Exploring the poisoned surface of Mandalore, Din is captured by a cyborg alien and must be rescued by Bo-Katan before he reaches the living waters.' },
        { ep: 3, code: 'S03E03', title: 'Chapter 19: The Convert', synopsis: 'On Coruscant, Doctor Pershing tries to start again under the New Republic\'s amnesty program, while Bo-Katan joins Din\'s covert.' },
        { ep: 4, code: 'S03E04', title: 'Chapter 20: The Foundling', synopsis: 'Grogu learns to fly with the covert while memories of his escape from the Jedi Temple on the night of Order 66 come back to him.' },
        { ep: 5, code: 'S03E05', title: 'Chapter 21: The Pirate', synopsis: 'Pirates attack Nevarro, the New Republic will not help, and Din and Bo-Katan lead the covert to defend Greef Karga\'s town.' },
        { ep: 6, code: 'S03E06', title: 'Chapter 22: Guns for Hire', synopsis: 'On the pleasure world Plazir-15, Bo-Katan and Din investigate a series of droid malfunctions to win over a group of Mandalorian mercenaries, and Bo-Katan ends the episode holding the Darksaber.' },
        { ep: 7, code: 'S03E07', title: 'Chapter 23: The Spies', synopsis: 'The united Mandalorians return to their planet to find the Great Forge, and Moff Gideon springs his trap from a hidden base beneath the surface.' },
        { ep: 8, code: 'S03E08', title: 'Chapter 24: The Return', synopsis: 'The Mandalorians fight to retake their home, Grogu protects his father, and Din and Grogu make a new start on Nevarro.' }
      ]
    }
  ]
};
