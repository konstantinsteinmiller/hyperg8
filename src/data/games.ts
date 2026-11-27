/**
 * The hyperg8 catalogue.
 *
 * To list a game on a new platform: just add a new entry to its `platforms`
 * array. The platform must exist in `data/platforms.ts`.
 *
 *   { platform: 'appstore', url: 'https://apps.apple.com/...' }
 *
 * To temporarily mark a release as upcoming, set `upcoming: true` and omit `url`.
 *
 * Windows-executable in-app-purchases:
 * Set `windowsPurchase.enabled = true` and provide `url` (and optionally `price`)
 * to surface the "Buy for Windows" call-to-action on the card.
 *
 * SEO: this array is the single source of truth for the game entries in
 * index.html's JSON-LD. `pnpm seo` (also run by the pre-commit hook)
 * regenerates them — never edit that block by hand.
 *
 * Images follow a naming convention by `id`, no per-game entry needed:
 *   card image  public/images/<id>-promotion_800x450.webp
 *   SEO image   public/preview/<id>-preview_400x225.jpg
 */

export const SITE_URL = 'https://hyperg8.com'

export const promotionImage = (id: string) => `images/${id}-promotion_800x450.webp`
export const seoPreviewImage = (id: string) => `${SITE_URL}/preview/${id}-preview_400x225.jpg`

export interface GameLink {
  /** id from `platforms.ts` */
  platform: string
  /** outbound URL — omit when `upcoming: true` */
  url?: string
  /** marketing label override, e.g. "Coming soon" */
  label?: string

  /** if true, render disabled with "Coming soon" copy */
  upcoming?: boolean
}

export interface GameDef {
  id: string
  title: string
  tagline: string
  description: string
  /** optional headline rendered in bold above the description */
  descriptionLead?: string
  /** category chips shown above the title */
  genres: string[]
  /** extra search names for the SEO JSON-LD (`alternateName`) in index.html */
  aliases?: string[]
  embedded?: {
    link: string
    width: string
    height: string
  }
  /** background gradient stops used by the card glow */
  accent: [string, string]
  platforms: GameLink[]
  windowsPurchase?: {
    enabled: boolean
    url?: string
    price?: string
  }
}

export const games: GameDef[] = [
  {
    id: 'chaos-arena',
    title: 'Chaos Arena',
    tagline: 'Tactical pandemonium, one round at a time.',
    descriptionLead: 'Pull. Launch. CHAOS.',
    description:
      'Fling your spinner into the arena with one simple swipe and watch the mayhem unfold! Smash into enemies, bounce off walls, and knock out every opponent to claim victory. Easy to pick up, impossible to put down. Jump in, start flinging, and let the chaos begin.',
    genres: ['Action', 'Arena', 'Casual', 'Spinner', 'PvP'],
    aliases: ['chaos-arena', 'ChaosArena'],
    accent: ['#ff48c6', '#7b3ff2'],
    platforms: [
      {platform: 'crazygames', url: 'https://www.crazygames.com/game/chaos-arena'},
      {platform: 'youtube', url: 'https://www.youtube.com/playables/UgkxVPElsrqqEdsNc3OxEFqvbcGPh23zTmtb'},
      {platform: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.chaos.arena'},
      {platform: 'appstore', upcoming: true, label: 'Coming soon'},
      {platform: 'playgama', url: 'https://playgama.com/game/chaos-arena?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'mega-droid',
    title: 'Mega Droid',
    tagline: 'Beam into robot-infested sectors as Flux and shoot your way to the android bosses to stop Vex.',
    description:
      `Rogue machines have overrun the city's sectors, and only Flux can take them back. Beam into each sector, explore rooms and corridors, and blast Hardhats, drones and brutes with your charge cannon. Hold to charge, release at the perfect moment for a critical hit, raise your shield to block, and parry right as the ring closes. Open supply chests for new gear, level up, wire your skill circuits, and defeat each Core Master to copy its special weapon.`,
    genres: ["Action-Adventure", "FPS", "Platformer", "3D"],
    aliases: ['Mega Droid', 'Mega Man', 'Mega Android', 'MegaDroid'],
    accent: ['#00d4ff', '#a259ff'],
    platforms: [
      {platform: 'wavedash', url: 'https://wavedash.com/games/mega-droid'},
      {platform: 'playgama', url: 'https://playgama.com/game/mega-droid?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
      {platform: 'youtube', url: 'https://www.youtube.com/playables/UgkxorjaigG47LgUlJBIiQxuDxiXhQRoh5IF'},
      {platform: 'poki', upcoming: true, url: '/mega-droid'},
      {platform: 'crazygames', upcoming: true, url: ''},
      // {platform: 'gamemonetize', url: ''},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'battlecross',
    title: 'Battlecross',
    tagline: `Merge elemental units into a 20-tier army and crush endless enemy waves. Combos, fever gold rushes, meteor storms — the war never stops!`,
    description:
      `Merge Idle War is a hybrid-casual merge auto-battler. Tap to spawn recruits, drag matching units together to forge ever-stronger elemental fighters — from Living Droplet to the black-hole-wielding Cosmic Mass — and drop them into the arena, where they battle endless waves on their own. Chain kills into combos, ignite FEVER for double gold, unleash the Meteor Storm ultimate and buy permanent upgrades. Bosses enrage, the gate cracks, but the war never ends — how far can you push?`,
    genres: ['Arcade', 'HyperCasual', 'Merge', 'Incremental'],
    aliases: ['Merge Idle War', 'Mergeidlewar', 'Merge war', 'merge-idle-war'],
    accent: ['#e6df29', '#ba0016'],
    platforms: [
      { platform: 'wavedash', url: 'https://wavedash.com/games/battlecross' },
      {platform: 'crazygames', upcoming: true, url: 'https://www.crazygames.com/game/'},
      {platform: 'playgama', upcoming: true, url: 'https://playgama.com/game/?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
      {platform: 'playstore', upcoming: true, label: 'Coming soon'},
      {platform: 'appstore', upcoming: true, label: 'Coming soon'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'trials-of-faith',
    title: 'Trials of Faith',
    tagline: `Roll, keep and re-roll your dice, cast Egyptian god stones and beat the guardians of the Duat to win their dice and their gods.`,
    description:
      `Trials of Faith is a dice duel across the underworld of ancient Egypt, the duat. Roll six dice, keep the best, and lock them in: axes smash helms, arrows pierce shields, golden faces buy faith. Seal a god stone to turn the round with powerful god wonders. Win each guardian's dice set and god stone, build your own loadout, and climb sixteen trials from the Reed Marsh to the Weighing of the Heart. Every opponent plays differently, every duel takes about three minutes.`,
    genres: ['Board', 'Strategy', 'Tactical', 'Dice'],
    aliases: ['Trials', 'faith', 'trials-of-faith', 'faithtrials'],
    accent: ['rgba(161,225,255,0.66)', 'rgba(225,218,26,0.81)'],
    platforms: [
      { platform: 'wavedash', url: 'https://wavedash.com/games/trials-of-faith' },
      {platform: 'crazygames', upcoming: true, url: ''},
      {platform: 'playgama', upcoming: true, url: ''},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'merge-idle-war',
    title: 'Merge Idle War',
    tagline: `Merge elemental units into a 20-tier army and crush endless enemy waves. Combos, fever gold rushes, meteor storms — the war never stops!`,
    description:
      `Merge Idle War is a hybrid-casual merge auto-battler. Tap to spawn recruits, drag matching units together to forge ever-stronger elemental fighters — from Living Droplet to the black-hole-wielding Cosmic Mass — and drop them into the arena, where they battle endless waves on their own. Chain kills into combos, ignite FEVER for double gold, unleash the Meteor Storm ultimate and buy permanent upgrades. Bosses enrage, the gate cracks, but the war never ends — how far can you push?`,
    genres: ['Arcade', 'HyperCasual', 'Merge', 'Incremental'],
    aliases: ['Merge Idle War', 'Mergeidlewar', 'Merge war', 'merge-idle-war'],
    accent: ['#ff595f', '#00d4ff'],
    platforms: [
      {platform: 'wavedash', url: 'https://wavedash.com/games/merge-idle-war'},
      {platform: 'crazygames', url: 'https://www.crazygames.com/game/merge-idle-war'},
      {platform: 'youtube', url: 'https://youtube.com/playables/Ugkx5U9uSawgcC6iO0-fXaSSdePb0_w33lZP?si=0luFwm3b4PjQG6BY'},
      {platform: 'playgama', url: 'https://playgama.com/game/merge-idle-war?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'tower-siege',
    title: 'Tower Siege',
    tagline: 'Stack blocks to defend against hordes of monsters.',
    description:
      'Stack a tower, bolt on turrets, and hold the gate. Every wave hits harder — rebuild between them or watch your walls come down block by block.',
    genres: ['Tower Defense', 'Casual', 'Strategy'],
    aliases: ['tower-siege', 'tower siege', 'siege tower'],
    accent: ['#e6df29', '#a259ff'],
    platforms: [
      // {platform: 'crazygames', upcoming: true, url: 'https://www.crazygames.com/game/tower-siege'},
      // { platform: 'playgama', url: 'https://playgama.com/game/tower-siege' },
      {platform: 'wavedash', url: 'https://wavedash.com/games/tower-siege'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'survivalist',
    title: 'Survivalist',
    tagline: 'Shoot the gates! Beat the hordes of monsters!',
    description:
      `You start with three survivors and one road. Every gate is worth more the longer
your squad shoots it — hold fire on a \`+1\` and watch it climb to \`+20\`. But
gates come in pairs with a lethal pillar between them, so you have to pick a
side: the \`×3\`, or the \`+18\`, and never the \`÷5\`. Break green crates to hit
harder and blue ones to shoot faster, dodge everything solid, and kill what is
coming down the lane. Every stage ends with a boss. Die, and it comes back
weaker.`,
    genres: ['Runner', 'Gun', 'Casual', 'Arcade', '1-Finger'],
    aliases: ['survival ist'],
    accent: ['#00d4ff', '#a259ff'],
    platforms: [
      {platform: 'playgama', url: 'https://playgama.com/game/survivalist?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
      {platform: 'gamemonetize', url: 'https://uncached.gamemonetize.co/crvt23bbv3zouz2yvv9aktx282cpvn6p/#/'},
      {platform: 'poki', upcoming: true, url: '/survivalist'},
      // {platform: 'crazygames', upcoming: true, url: 'https://www.crazygames.com/game/survivalist'},
      // { platform: 'wavedash', url: 'https://wavedash.com/games/survivalist' },
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'auroras-magic',
    title: 'Auroras Magic',
    tagline: 'Draw runes to duel a dark unicorn!',
    description:
      `Aurora and Umbra are in a clashing argument about light and darkness, Aurora wants the world to be shining in bright light, while Umbra wants it covered in shadows - Who will win? 
A gesture-driven magic duel arises. Draw a triangle for fire, a wave for wind, a Z for ice, a square for earth. Rough shapes are fine: the rune reader is built to forgive. Stack up to three runes and cast them together. Every combination is a different spell, from a quick Fire Bolt to a three-rune Prism Nova. Watch your rival's rune form above her horn and answer with a barrier. The sky keeps score: a rainbow as you win, rain as you lose.
`,
    genres: ['Drawing', 'Story', 'Cozy', 'Casual', '1-Finger'],
    aliases: ['AurorasMagic', 'Aurora', 'Magic', 'Umbra', 'runes', 'drawing'],
    accent: ['#e6df29', 'rgba(161,255,205,0.66)'],
    platforms: [
      {platform: 'playgama', url: 'https://playgama.com/game/auroras-magic?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'aethel-fold',
    title: 'Aethel Fold',
    tagline: 'Fold the pages of a pop-up book to crush a paper army, rip its castle apart and fold a raging origami dragon into a frog.',
    description:
      `A paper army marches across a pop-up storybook, and you are the hand that folds it. Swipe the dotted creases to raise walls, snap ravines shut on marching knights, fling catapults back with a flap and tear the castle towers flat. Six hand-crafted pages build from a border skirmish to a siege, then the castle itself unfolds into an origami dragon. Break its creases, make the last fold, and watch it become a very confused frog.`,
    genres: ["3D", "Popup Book", "Casual", "Arcade", "1-Finger"],
    aliases: ['Athel Fold'],
    accent: ['rgba(203,255,161,0.66)', '#a259ff'],
    platforms: [
      { platform: 'wavedash', url: 'https://wavedash.com/games/aethel-fold' },
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'merge-golf-army',
    title: 'Merge Golf Army',
    tagline: `Pull back, shoot and merge your army into stronger tiers. Sink the flag tier to open the next area of an endless mini golf course!`,
    description:
      `Merge Golf Army is mini golf played like pool, where the balls are your soldiers. Pull back and shoot: two identical units that collide merge into a stronger one. Sink the tier shown on the gold flag to open the gate to the next area. Every unit you sink marches into battle at the top of the screen and fights enemy waves on its own. Chain merges, beat boss gates, discover 200 unique units and see how far your army can go!`,
    genres: ['Skill', 'Arcade', 'Casual', 'Merge', 'Golf'],
    aliases: ['MergeGolfArmy', 'MergeGolf', 'Golf', 'merge-golf-army'],
    accent: ['#ff595f', '#00d4ff'],
    platforms: [
      { platform: 'wavedash', url: 'https://wavedash.com/games/merge-golf-army' },
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'nexusorbiter',
    title: 'Nexus Orbiter',
    tagline: 'One tap. One drone. Hold the line.',
    description:
      'Tap to flip your orbital drone — auto-fire defense vs bosses, EMPs, homing drones, and glue bombs. Single-finger orbital-defense arcade. Your drone orbits a fragile space station and auto-fires at incoming hazards — tap to flip the orbit direction.',
    genres: ['Arcade', 'Casual', 'One-tap', 'Orbital Defense'],
    aliases: ['nexus-orbiter', 'nexusorbiter', 'NexusOrbiter'],
    accent: ['#00d4ff', '#a259ff'],
    platforms: [
      {platform: 'crazygames', url: 'https://www.crazygames.com/game/nexusorbiter'},
      {platform: 'playgama', url: 'https://playgama.com/game/nexusorbiter?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
      // { platform: 'glitch', url: 'https://www.glitch.fun/games/fa0460e3-def6-493e-8ad5-cc7004ed6992' },
      // { platform: 'wavedash', url: 'https://wavedash.com/games/nexusorbiter' },
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'elemental-barrage',
    title: 'Elemental Barrage',
    tagline: 'Pull back, release, and watch elemental balls ricochet through marching monsters..',
    description:
      `Elemental Barrage is a casual volley shooter, the real Disco shows when you land a Combo and the Fever lights up the screen. Monsters march down the board row by row — drag back, aim and release a barrage of elemental balls that bounce through them. Grab +1 pickups: when your ball tray overflows, twin balls merge into mightier elementals with burn, freeze, chain lightning and more. Every 10 rows a boss enrages; beat it to set a checkpoint. Buy the glowing upgrade, collect launchers and ball skins, and chase the Daily Barrage.`,
    genres: ['Arcade', 'Bubble Shooter', 'One-tap', 'Merge'],
    aliases: ['Elemetal barrage', 'elemental', 'elemental barrage', 'elemental barage'],
    accent: ['#e6df29', 'rgba(161,255,177,0.66)'],
    platforms: [
      // {platform: 'crazygames', url: 'https://www.crazygames.com/game/epicrolla'},
      {platform: 'wavedash', url: 'https://wavedash.com/games/elemental-barrage'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'glyphyx',
    title: 'Glyphyx',
    tagline: 'Drag glowing rune stones onto a 4×4 board, swipe to aim, and watch both sides fire at once',
    description:
      `Glyphyx is a 90-second tactical duel on a 4×4 stone board. Every turn you drag
one rune pebble onto a tile and swipe the direction it faces — and so does your
enemy, in secret. Then everything fires at once: swords strike, bows skip a tile,
arcane beams cut diagonals, shields absorb, crosses heal. Stack two matching
runes into a Level 2 powerhouse, shatter enemy stones into rubble, and claim
their tiles. Hold eight and you win. Fight three factions at once in the siege
campaign, chain victories for up to 3× gold, and unlock new runes and skins.`,
    genres: ['Arcade', 'Casual', 'One-tap', 'Chess-like'],
    aliases: ['Glyph', 'Glyphyx'],
    accent: ['rgba(12,82,151,0.76)', 'rgba(232,20,25,0.66)'],
    platforms: [
      {platform: 'wavedash', url: 'https://wavedash.com/games/glyphyx'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'epicrolla',
    title: 'Epicrolla',
    tagline: 'One tap to switch directions. Endless rolling fun.',
    description:
      'Tap to navigate the rolling ball through a winding course of rifts, coins, and obstacles. ' +
      'Epicrolla is a one-touch arcade game about timing and precision. The ball rolls forward automatically, and the player taps to switch its direction of movement, navigating through increasingly challenging levels.',
    genres: ['Arcade', 'HyperCasual', 'One-tap', 'Dodge'],
    aliases: ['Epicrolla', 'epicrolla', 'epic-rolla'],
    accent: ['#00d4ff', '#a259ff'],
    platforms: [
      {platform: 'crazygames', url: 'https://www.crazygames.com/game/epicrolla'},
      { platform: 'playgama', url: 'https://playgama.com/game/epicrolla?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb' },
      // { platform: 'playgama', url: 'https://playgama.com/game/epicrolla' },
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'reaper-goo',
    title: 'Reaper Goo',
    tagline: 'Eat the world and become bigger!',
    description:
      `Death has a new shape, and it is adorable. You are a squishy little slime wearing a Reaper's cloak, dragging a 
      scythe three times your size. Slither through medieval villages devouring everything smaller than you
       — bugs, peasants, chickens, knights, siege engines, whole castles. Every bite makes you bigger, faster and hungrier, until the map that once towered over you fits in your mouth.`,
    genres: ["Arcade", "Casual", "3d", "1-Finger"],
    aliases: ['reaper-goo', 'Reaper Goo', 'ReaperGoo', 'Reaper', 'Go'],
    accent: ['#ff8a00', '#ff48c6'],
    platforms: [
      {platform: 'wavedash', url: 'https://wavedash.com/games/reaper-goo'},
      // { platform: 'crazygames', url: 'https://www.crazygames.com/game/reaper-goo' },
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'card-quest',
    title: 'Card Quest',
    tagline: 'Build your deck. Bend your fate.',
    description:
      'Card Quest is a card battle game with Triple Triad game rules and strong fantasy visuals and a campaign to collect all fairy cards.',
    genres: ['Strategy', 'Card', 'Deck-builder', 'TrippleTriad-like'],
    aliases: ['card-quest', 'CardQuest'],
    accent: ['#5e83ff', '#3a59ff'],
    platforms: [
      {platform: 'playgama', url: 'https://playgama.com/game/card-quest?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
      {platform: 'glitch', url: 'https://www.glitch.fun/games/f0fbbbdd-4823-4bb6-835d-bf713bf57161'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'bug-crunch',
    title: 'Bug Crunch',
    tagline: 'Bugs have stolen your food, crush them.',
    description:
      'Something is crawling across the picnic blanket, and you are the shoe. Drag to move your foot, tap for a quick stomp, hold for a ground-shaking SLAM. Squish fast to build a Splat Chain — the multiplier climbs to ×50 and the music speeds up with it. Fill the Juice vial and unleash SPLAT FEVER: ten seconds of a giant golden boot that flattens everything it touches. 40 levels, 4 worlds, 10 bugs, 4 bosses and 6 shoes to unlock. No reading required, just tap.',
    genres: ["Action", "1 Finger", "Funny", "Arcade"],
    aliases: ['bug-crunch', 'Bug Crush', 'crush', 'bug'],
    accent: ['#5e83ff', 'rgba(225,218,26,0.97)'],
    platforms: [
      {platform: 'wavedash', url: 'https://wavedash.com/games/bug-crunch'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'spin-and-mow',
    title: 'Spin&Mow',
    tagline: 'A precision platformer with satisfying cuts.',
    description:
      'Two gears, one chain, a whole jungle to mow down. Swing your saw-bot island-to-island, slice grass, dodge obstacles, climb 20 hand-tuned stages.',
    genres: ['Platform', 'Arcade', 'Precision', 'Casual'],
    aliases: ['spin-and-mow', 'Spin&Mow', 'SpinAndMow'],
    accent: ['#ff8a00', '#ff48c6'],
    platforms: [
      {platform: 'playgama', url: 'https://playgama.com/game/spinmow?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'merge-legions',
    title: 'Merge Legions',
    tagline: 'Draft elementals, merge twins into mightier forms, set your battle line.',
    description:
      'Merge Legions is an auto-battler roguelite built on one verb: drag a unit onto its twin. Buy elementals from the shop, merge identical ones into 50 ever-stranger forms across eight families, and arrange a five-slot battle line. Then watch it fight another commander\'s army. Pair families for traits, collect relics, topple bosses, and claim the crown with ten wins. Your best legion keeps defending your Garrison while you\'re away..',
    genres: ['Merge', 'Arcade', 'Fighting', 'Casual'],
    aliases: ['merge-legions', 'MergeLegions', 'merge legions'],
    accent: ['#ff8a00', '#ff48c6'],
    platforms: [
      {platform: 'wavedash', url: 'https://wavedash.com/games/merge-legions'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'splinter-king',
    title: 'Splinter King',
    tagline: 'An overpowered version of an bullet hell.',
    description:
      'An overpowered version of an bullet hell.',
    genres: ["Bullet Hell", "Arcade", "Survivors", "Casual"],
    aliases: ['splinter-king', 'SplinterKing', 'Splinter King'],
    accent: ['#00d4ff', '#3a59ff'],
    platforms: [
      {platform: 'playgama', upcoming: true, url: 'https://playgama.com/game/splinter-king'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'supa-tic-tac-toe',
    title: 'Supa Tic Tac Toe',
    tagline: 'Deckbuilder meets tic tac toe, live the fantasy!',
    description:
      'Tic Tac Toe is too boring, then use skills that you can build from your deck and destroy the enemy! Supa Tic Tac Toe is a card-based twist on the classic tic tac toe game. Players build a deck of unique cards, each with special abilities that can turn the tide of the game.',
    genres: ['Deckbuilder', 'Arcade', 'Casual', 'Strategy'],
    accent: ['#ff8a00', '#ff48c6'],
    platforms: [
      {platform: 'playgama', url: 'https://playgama.com/game/supa-tic-tac-toe'},
      {platform: 'itch', url: 'https://konstantinsteinmiller.itch.io/supa-tic-tac-toe'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'spinner-machines',
    title: 'Spinner Machines',
    tagline: 'Engineer the perfect spin.',
    description:
      'A turn-based physics duel of clashing tops. Bolt together heads, attack rings and bottoms, then send your machine into the arena to outlast the competition. Smart builds beat brute force.',
    genres: ['Strategy', 'Physics', 'Casual'],
    aliases: ['spinner-machines', 'SpinnerMachines'],
    accent: ['#00d4ff', '#3a59ff'],
    platforms: [
      {platform: 'itch', url: 'https://konstantinsteinmiller.itch.io/spinner-machines'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'midnight-analog',
    title: 'Game Mania',
    tagline: 'It\'s 3AM and the Wi-Fi\'s down — so every doodle in your notebook becomes a frantic 5-second game. A hand-drawn micro-game rush.',
    description:
      "It's 3 AM at a lakeside cabin. The power's out, the Wi-Fi's down, and you can't sleep — so you scribble strange ideas in a spiral notebook, and each becomes a frantic five-second doodle game. Plug a thrashing router cable, swat mosquitoes, go Super Saiyan, stomp bugs, tune a TV antenna through the static, and more. Survive a night of escalating micro-games and a boss on three hearts, until the morning sun rises. It's all hand-drawn ballpoint on paper.",
    genres: ['Arcade', 'Simulation', 'One-touch', 'Casual'],
    aliases: ['midnight-analog', 'Midnight Analog', 'Gamemania', 'Game mania', 'game mania', 'game-mania'],
    accent: ['#5e83ff', '#3a59ff'],
    platforms: [
      {platform: 'playgama', url: 'https://playgama.com/game/game-mania?clid=p_7ab79d29-c32e-4ace-bbe6-1d42ece7c5bb'},
    ],
    embedded: {
      link: 'https://playgama.com/export/game/game-mania',
      width: '400wv',
      height: '400vh'
    },
    windowsPurchase: {enabled: false},
  },
  {
    id: 'candy-crusher',
    title: 'Candy Crusher',
    tagline: 'Spin the cube to catch the candy',
    description:
      "A neon arcade reflex game built on a single read: right colour on top, right lane, before the candy lands. Your cube has four coloured faces, and only the one pointing up can catch anything. So every drop asks two questions at once — which lane, and which face? Get greedy and you will answer one of them wrong.",
    genres: ['Arcade', 'Casual', 'One-touch'],
    aliases: ['candy crusher', 'candy crush'],
    accent: ['#e6df29', 'rgba(0,40,78,0.76)'],
    platforms: [
      {platform: 'wavedash', url: 'https://wavedash.com/games/candy-crusher'},
    ],
    windowsPurchase: {enabled: false},
  },
  {
    id: 'solariancer',
    title: 'Solariancer',
    tagline: 'Herd the cosmos. Feed the Sun.',
    description:
      "Solariancer is a one-touch arcade idle game about herding celestial bodies into the corona of a hungry Sun. The Sun is both the player's primary engine of progress and their constant antagonist — it pulls everything in, but only ripe bodies that have soaked enough heat in orbit pay out when they hit the surface.",
    genres: ['Arcade', 'Simulation', 'One-touch', 'Casual'],
    aliases: ['solariancer', 'Solariancer'],
    accent: ['#ff8a00', '#ff48c6'],
    platforms: [
      {platform: 'itch', url: 'https://konstantinsteinmiller.itch.io/solariancer'},
    ],
    windowsPurchase: {enabled: false},
  },
]
