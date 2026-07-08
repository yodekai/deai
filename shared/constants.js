// shared/constants.js — v6.8 (brutalist, varied spars, new weapons, trade room)
'use strict';

const SHARED = {
  TICK_RATE: 60,
  MAX_PLAYERS: 30,
  WORLD: { W: 4160, H: 3260 },
  CAMERA: { W: 800, H: 600 },

  // ── COMMUNITY SPAR COMPLEX — single centralized cluster ──
  SPAR_ROOMS: {
    wager: {
      name:'Wager Arena', label:'1v1 · BEST OF 3 · stake ⌬',
      x:80, y:140, w:460, h:340,
      floor:{x:108,y:168,w:404,h:284},
      spawn:[{x:200,y:310},{x:420,y:310}],
      maxHP:200,
      bestOf:3, wager:true,
      queueMarker:{x:310,y:520},
      neon:{x:310,y:158,text:'⌬ WAGER · BO3',color:'#e0a040',size:13},
      specSeats:[
        {x:150,y:520},{x:215,y:520},{x:405,y:520},{x:470,y:520},
      ],
      queueBoard:{x:160,y:558},
      obstacles:[
        {x:230, y:230, w:40, h:14}, {x:350, y:230, w:40, h:14},
        {x:230, y:390, w:40, h:14}, {x:350, y:390, w:40, h:14},
      ],
    },
    classic: {
      name:'Classic', label:'1v1',
      x:680, y:140, w:320, h:300,
      floor:{x:708,y:168,w:264,h:244},
      spawn:[{x:760,y:280},{x:920,y:280}],
      maxHP:160,
      queueMarker:{x:840,y:480},
      neon:{x:840,y:158,text:'CLASSIC',color:'#d8d8d8',size:12},
      specSeats:[
        {x:730,y:480},{x:780,y:480},{x:900,y:480},{x:950,y:480},
      ],
      queueBoard:{x:740,y:518},
    },
    classicrect: {
      name:'Classic Rectangle', label:'1v1 · 200HP · long',
      x:1060, y:140, w:460, h:340,
      floor:{x:1088,y:168,w:404,h:284},
      spawn:[{x:1180,y:310},{x:1400,y:310}],
      maxHP:200,
      queueMarker:{x:1290,y:520},
      neon:{x:1290,y:158,text:'▭ CLASSIC RECTANGLE',color:'#d8d8d8',size:12},
      specSeats:[
        {x:1130,y:520},{x:1190,y:520},{x:1390,y:520},{x:1450,y:520},
      ],
      queueBoard:{x:1140,y:558},
    },
    arena: {
      name:'Arena', label:'4-6 FFA · 1000⌬',
      x:2300, y:140, w:580, h:380,
      floor:{x:2328,y:168,w:524,h:324},
      spawn:[
        {x:2380,y:230},{x:2800,y:230},
        {x:2380,y:430},{x:2800,y:430},
        {x:2590,y:280},{x:2590,y:380},
      ],
      maxHP:180,
      queueMarker:{x:2590,y:560},
      neon:{x:2590,y:158,text:'△ ARENA △',color:'#e0a040',size:14},
      specSeats:[
        {x:2380,y:560},{x:2470,y:560},{x:2710,y:560},{x:2800,y:560},
      ],
      queueBoard:{x:2440,y:598},
      maxPlayers:6, minPlayers:2,
      showdown:true, // FFA mode
      prize:1000,
      obstacles:[
        {x:2450, y:280, w:14, h:60}, {x:2730, y:280, w:14, h:60},
        {x:2450, y:380, w:14, h:60}, {x:2730, y:380, w:14, h:60},
        {x:2590, y:330, w:40, h:14},
      ],
    },
    twos: {
      name:'2v2', label:'2 vs 2 · wide',
      x:1880, y:140, w:380, h:300,
      floor:{x:1908,y:168,w:324,h:244},
      spawn:[{x:1960,y:240},{x:1960,y:340},{x:2200,y:240},{x:2200,y:340}],
      maxHP:180,
      queueMarker:{x:2070,y:480},
      neon:{x:2070,y:158,text:'2v2',color:'#d8d8d8',size:12},
      specSeats:[
        {x:1950,y:480},{x:2005,y:480},{x:2135,y:480},{x:2190,y:480},
      ],
      queueBoard:{x:1980,y:518},
    },
    grand: {
      name:'Grand', label:'1v1 · 320HP · OPEN',
      x:2920, y:200, w:520, h:480,
      floor:{x:2948,y:228,w:464,h:424},
      spawn:[{x:3060,y:360},{x:3300,y:360}],
      maxHP:320,
      queueMarker:{x:3180,y:720},
      neon:{x:3180,y:218,text:'◆ GRAND ◆',color:'#80e0c0',size:14},
      specSeats:[
        {x:2990,y:720},{x:3080,y:720},{x:3280,y:720},{x:3370,y:720},
      ],
      queueBoard:{x:3060,y:758},
      obstacles:[], // intentionally empty — clean open arena
    },
    showdown: {
      name:'Showdown', label:'2-10 player FFA · 2000⌬',
      x:740, y:760, w:1060, h:560,
      floor:{x:768,y:788,w:1004,h:504},
      spawn:[
        {x:820,y:840},{x:1080,y:840},{x:1390,y:840},{x:1700,y:840},
        {x:820,y:1240},{x:1080,y:1240},{x:1390,y:1240},{x:1700,y:1240},
        {x:1270,y:1050},{x:1020,y:1050},
      ],
      obstacles:[
        {x:920, y:940, w:60, h:14},   {x:1560,y:940, w:60, h:14},
        {x:920, y:1160,w:60, h:14},   {x:1560,y:1160,w:60, h:14},
        {x:1110,y:880, w:14, h:60},   {x:1410,y:880, w:14, h:60},
        {x:1110,y:1200,w:14, h:60},   {x:1410,y:1200,w:14, h:60},
        {x:1230,y:1030,w:60, h:30},
        {x:820, y:1030,w:24, h:80},
        {x:1740,y:1030,w:24, h:80},
      ],
      maxHP:200,
      queueMarker:{x:1270,y:1360},
      neon:{x:1280,y:598,text:'⚡ SHOWDOWN ⚡',color:'#e03a30',size:18},
      specSeats:[
        {x:1040,y:1360},{x:1120,y:1360},{x:1380,y:1360},{x:1460,y:1360},
        {x:740,y:880,side:'west'},{x:740,y:1000,side:'west'},{x:740,y:1120,side:'west'},
        {x:1800,y:880,side:'east'},{x:1800,y:1000,side:'east'},{x:1800,y:1120,side:'east'},
      ],
      queueBoard:{x:1100,y:1400},
      showdown:true,
      maxPlayers:10,
      minPlayers:2,
      prize:2000,
    },
  },

  // ── MAIN LOBBY — brutalist, decentered, accessible ────────────
  LOBBY: {
    x:80, y:1440, w:2960, h:540,
    SPAWN_AREA: { x:1460, y:1640, w:200, h:120 },
    // Vehicle parking station — organized, symmetric, right of start
    PARKING: { x:2000, y:1620, w:520, h:110, bays:6 },
    GUIDE_NPC:  { x:1340, y:1620 },
    SHOP_NPC:   { x:1450, y:1620 },
    SQUAD_NPC:  { x:1560, y:1620 },
    JOB_NPC:    { x:1670, y:1620 },
    PROFILE_NPC:{ x:1780, y:1620 },
    // Ambient decorative NPCs — idle civilians filling empty space (purely visual, no interaction)
    AMBIENT_NPCS: [
      // Below the spar row, in the open band (y:680-1440)
      {x:900,  y:980,  color:'#8a8a92', name:''},
      {x:1240, y:1060, color:'#9a8a7a', name:''},
      {x:1880, y:1000, color:'#7a8a9a', name:''},
      {x:2240, y:1080, color:'#8a7a8a', name:''},
      // Near the casino / trade room (west)
      {x:480,  y:1300, color:'#9a9a8a', name:''},
      // Near the sky lounge (east-central)
      {x:2520, y:1320, color:'#8a9a9a', name:''},
      // Near the water race (far east)
      {x:3340, y:1620, color:'#7a9a8a', name:''},
      {x:3360, y:1820, color:'#9a8a8a', name:''},
    ],
    // Trade NPCs moved into TRADE_ROOM
    BAR_COUNTER: { x:0, y:0, w:0, h:0 }, // removed — replaced by CENTERPIECE
    CENTERPIECE: null, // removed
    BAR_STOOLS: [],
    BOOTHS: [],
    TABLES: [],
    TRADE_TABLES: [],
    WINDOWS: [], // removed (blue rods going across the top)
    NEON_SIGNS: [
      {x:1340,y:1590,text:'GUIDE',color:'#d8d8d8',size:8},
      {x:1450,y:1590,text:'SHOP',color:'#d8d8d8',size:8},
      {x:1560,y:1590,text:'SQUAD',color:'#d8d8d8',size:8},
      {x:1670,y:1590,text:'BAR',color:'#d8d8d8',size:8},
      {x:1780,y:1590,text:'PROFILE',color:'#d8d8d8',size:8},
    ],
    NO_SMOKING_SIGNS: [],
    // Center plaza simplified — single brutalist monolith, NO holo cube
    KIOSKS: [],       // removed clutter
    BILLBOARDS: [],   // removed clutter
    PLAZA_BENCHES: [
      {x:1440, y:1810, w:80, h:14},
      {x:1600, y:1810, w:80, h:14},
    ],
    // Brutalist concrete pillars at the starting plaza (decor, not walls)
    PILLARS: [
      {x:1380, y:1560, w:20, h:20},
      {x:1740, y:1560, w:20, h:20},
      {x:1380, y:1800, w:20, h:20},
      {x:1740, y:1800, w:20, h:20},
    ],
    PK_OPENING: {x:860, y:1976, w:200, h:14},
    SAFE_ZONE: {x:1290, y:1500, w:540, h:340}, // safe bubble around spawn + NPCs
    // Speakeasy seating around the start safe zone (low-key, high-end brutalist)
    SAFE_SEATS: [
      {x:1330, y:1560}, {x:1330, y:1640}, {x:1330, y:1720},
      {x:1790, y:1560}, {x:1790, y:1640}, {x:1790, y:1720},
    ],
    PK_OPENING_2: {x:2060, y:1976, w:200, h:14},
    ESCALATORS: [], // removed (these were the blue rods going across above the chessboard)
    ESCALATOR: null, // legacy ref removed
    CHESS_TABLE: {x:2840, y:1320, w:40, h:40, hologram:true}, // chess board + 2 seats (in the Chess Room)
    CHESS_SEATS: [{x:2810, y:1340}, {x:2900, y:1340}],
    CHESS_TABLE_SPAWN: null,
    CHESS_SEATS_SPAWN: [],
    // Glowing ATMs — decorative
    ATMS: [
      {x:1310, y:1520}, {x:1810, y:1520},
    ],
    // Spawn holograms — rotating glowing figures around spawn
    HOLOGRAMS: [], // removed (blue egg-looking glowing things)
    // Big chess sign pointing east toward Sky Lounge
    TOUR_NPC: { x:1460, y:1720, name:'Kade', radius:80 },
    // LED guide-strips on lobby floor — directional wayfinding (user kept these)
    PATH_STRIPS: [
      {x:1558, y:1500, w:4, h:120, color:'#80c8ff', label:'SPARS ↑'},
      {x:1558, y:1860, w:4, h:120, color:'#e03a30', label:'PK ↓'},
      {x:360, y:1668, w:920, h:4, color:'#80c8ff', label:'◀ TRADE'},
      {x:1820, y:1668, w:840, h:4, color:'#80c8ff', label:'LOUNGE ▶'},
    ],
    CHESS_ARROW: {x:1900, y:1700, target:'east'},
    // Glowing floor lamps — removed (off-brand yellow "egg" glows scattered through the map)
    FLOOR_LAMPS: [],
    PLANTERS: [], // removed (blue rod lamps)
    SHOP_DISPLAY: null, // removed (random weapon rack)
    MEGACITY: null, // removed (buildings looked slapped on)
    TRADE_OPENING: {x:180, y:1440, w:80, h:14}, // opening in north wall of lobby → trade room
  },

  // ── TRADE ROOM — 4 tables, west of lobby ──────────────────────
  TRADE_ROOM: {
    x:80, y:1180, w:280, h:260,
    floor:{x:108,y:1208,w:224,h:224},
    SPAWN: {x:220, y:1420},
    entry:{x:180, y:1432, w:80, h:14},
    TABLES: [
      {x:120, y:1248, w:60, h:46},
      {x:240, y:1248, w:60, h:46},
      {x:120, y:1336, w:60, h:46},
      {x:240, y:1336, w:60, h:46},
    ],
    TRADE_NPCS: [
      {x:140, y:1228},{x:260, y:1228},
      {x:140, y:1316},{x:260, y:1316},
    ],
    SAFE: true,
    neon:{x:220, y:1198, text:'■ TRADE ■', color:'#e03a30', size:14},
    // Decorative slot machines along east wall
    SLOTS: [
      {x:330, y:1240}, {x:330, y:1290}, {x:330, y:1340}, {x:330, y:1390},
    ],
  },

  // ── UPPER LOUNGE ──────────────────────────────────────────────
  UPPER_LOUNGE: {
    x:2660, y:1180, w:380, h:260,
    SPAWN: {x:2850, y:1420},
    TABLES: [
      {x:2700,y:1248,w:60,h:40},{x:2900,y:1248,w:60,h:40},
      {x:2700,y:1336,w:60,h:40},{x:2900,y:1336,w:60,h:40},
    ],
    LOUNGE_SEATS: [
      {x:2680,y:1248},{x:2780,y:1248},{x:2880,y:1248},{x:2980,y:1248},
      {x:2680,y:1336},{x:2780,y:1336},{x:2880,y:1336},{x:2980,y:1336},
    ],
    BAR: {x:2680, y:1208, w:340, h:10},
    WINDOWS: [
      {x:2680,y:1180,w:120,h:10},{x:2860,y:1180,w:120,h:10},
    ],
    WEAPON_RACKS: [],
    NEON_SIGNS: [
      {x:2850, y:1198, text:'★ SKY LOUNGE ★', color:'#d8d8d8', size:12},
    ],
    ESCALATOR_OPENING: {x:2780, y:1432, w:80, h:14},
    SAFE: true,
    // Decorative props around chess table
    LOUNGE_PROPS: [
      {kind:'coffee', x:2810, y:1320},
      {kind:'coffee', x:2910, y:1320},
      {kind:'cigar',  x:2830, y:1370},
      {kind:'cigar',  x:2890, y:1370},
      {kind:'ashtray',x:2860, y:1410},
      {kind:'newspaper',x:2700, y:1280},
      {kind:'lamp',   x:2700, y:1410},
      {kind:'lamp',   x:3000, y:1410},
    ],
    // Chess sign — big and bold
    CHESS_SIGN: {x:2860, y:1230, text:'♛ CHESS ROOM'},
  },

  // ── PK ZONE — brutalist subway underground ────────────────────
  PK: {
    x:440, y:2000, w:2240, h:560,
    floor:{x:468,y:2028,w:2184,h:504},
    subway:true,
    spawns:[
      {x:580,y:2080},{x:2540,y:2080},{x:580,y:2260},{x:2540,y:2260},
      {x:1020,y:2120},{x:2100,y:2120},{x:1020,y:2360},{x:2100,y:2360},
      {x:1560,y:2200},{x:1340,y:2120},{x:1780,y:2280},
    ],
    entry:{x:860, y:1988, w:200, h:14},
    entry2:{x:2060, y:1988, w:200, h:14},
    vaultEntry:{x:1520, y:2548, w:80, h:14},
    vaultWarp:{x:540, y:2070, w:60, h:60}, // warp pad upper-left → vault
    respawn:3,
    neon:{x:1560,y:2030,text:'⊟ UNDERGROUND ⊟',color:'#e03a30',size:14},
    covers:[
      // ── Northern approach — symmetric, purposeful cover forming lanes toward the vault ──
      // Central midfield strongpoint
      {x:1500,y:2260,w:120,h:44},
      // Forward barricades (long, thin — peek over the front edge)
      {x:1200,y:2120,w:200,h:16},{x:1720,y:2120,w:200,h:16},
      // Flanking bunkers (vertical walls) — break the long side sightlines
      {x:860,y:2110,w:26,h:120},{x:2234,y:2110,w:26,h:120},
      {x:860,y:2340,w:26,h:120},{x:2234,y:2340,w:26,h:120},
      // Mid crate clusters
      {x:1080,y:2320,w:56,h:56},{x:2004,y:2320,w:56,h:56},
      {x:1360,y:2400,w:120,h:16},{x:1640,y:2400,w:120,h:16},
      // Outer corner cover by the entrances
      {x:600,y:2220,w:48,h:52},{x:2472,y:2220,w:48,h:52},
    ],
    TRACKS: [
      {x:468, y:2155, w:2184, h:14},
      {x:468, y:2295, w:2184, h:14},
    ],
    STATION_SIGNS: [
      {x:720, y:2030, text:'⊟ STATION 7'},
      {x:1560, y:2030, text:'⊟ CENTRAL'},
      {x:2420, y:2030, text:'⊟ EAST'},
    ],
  },

  VAULT_ZONE: {
    x:440, y:2580, w:2240, h:560,
    floor:{x:468,y:2608,w:2184,h:504},
    spawns:[
      {x:580,y:2680},{x:2540,y:2680},{x:580,y:3020},{x:2540,y:3020},
      {x:1020,y:2680},{x:2100,y:2680},{x:1020,y:3020},{x:2100,y:3020},
    ],
    entry:{x:1520, y:2568, w:80, h:14},
    vault:{x:1510, y:2810, w:100, h:100},
    vaultMaxHP: 3000,
    vaultRegenDelay: 10,
    vaultRegenRate: 2,
    respawn: 4,
    neon:{x:1320,y:2600,text:'■ VAULT ■',color:'#e0e0e0',size:18},
    covers:[
      // ── The vault objective (tower at ~1510-1610, 2810-2910) — cover to approach + hold ──
      // Inner ring: partial cover flanking the tower (must still expose to breach it)
      {x:1300,y:2820,w:26,h:150},{x:1794,y:2820,w:26,h:150},
      // Approach barricades from the north (between PK and the vault)
      {x:1040,y:2680,w:200,h:16},{x:1880,y:2680,w:200,h:16},
      {x:1440,y:2680,w:240,h:16},
      // Side bunkers (crate stacks) for holding the flanks
      {x:900,y:2800,w:56,h:56},{x:2164,y:2800,w:56,h:56},
      {x:900,y:2960,w:56,h:56},{x:2164,y:2960,w:56,h:56},
      // Southern (defender) barricades + rear cover
      {x:1180,y:3010,w:200,h:16},{x:1740,y:3010,w:200,h:16},
      {x:1500,y:3000,w:120,h:44},
      // Corners
      {x:540,y:2740,w:48,h:52},{x:2532,y:2740,w:48,h:52},
      {x:540,y:2980,w:48,h:52},{x:2532,y:2980,w:48,h:52},
    ],
  },

  // WATER RACE — removed
  WATER_RACE: null,

  // ── CAPTURE THE FLAG — a separate SCENE in a far-off coord region ──────────
  // Physics are shared (one wall array) but it sits far from the overworld so the two
  // never spatially interact; snapshot partitioning isolates it visually/networking-wise.
  // Tall/vertical arena: RED base at the top, BLUE base at the bottom.
  CTF: {
    x:5200, y:200, w:2400, h:2200,          // absolute bounds of the CTF world
    scoreToWin:3,
    redBase:  {x:5900, y:260,  w:1000, h:170},   // top
    blueBase: {x:5900, y:2170, w:1000, h:170},   // bottom
    redFlagHome:  {x:6400, y:360},
    blueFlagHome: {x:6400, y:2290},
    redSpawns:  [{x:6100,y:410},{x:6400,y:410},{x:6700,y:410}],
    blueSpawns: [{x:6100,y:2240},{x:6400,y:2240},{x:6700,y:2240}],
    exit: {x:5216, y:1180, w:56, h:220},         // left wall — step here to leave CTF
    platforms: [
      {x:5400,y:700, w:420,h:26},{x:6780,y:700, w:420,h:26},
      {x:6180,y:950, w:440,h:26},
      {x:5400,y:1200,w:380,h:26},{x:6820,y:1200,w:380,h:26},
      {x:6180,y:1460,w:440,h:26},
      {x:5400,y:1720,w:420,h:26},{x:6780,y:1720,w:420,h:26},
      {x:5720,y:1080,w:26,h:280},{x:6854,y:1080,w:26,h:280},
    ],
  },
  // CTF is BANKED for now — entrance sealed so it's inaccessible (dormant, revisit later).
  CTF_ENTRANCE: null,
  _CTF_ENTRANCE_DISABLED: {x:2800, y:1560, w:120, h:150, label:'⚑ CAPTURE THE FLAG'},

  PERIMETER:{x:80, y:80, w:4060, h:3160},

  // Feature flags — toggle to re-enable dormant systems
  FEATURE: {
    DISABLE_DASH: true,
    DISABLE_JET:  true,
  },
  BOUNTY: {
    // Killstreak in combat zones → wanted status with escalating bounty
    THRESHOLDS: [
      {streak:5,  amount:100},
      {streak:8,  amount:250},
      {streak:12, amount:500},
      {streak:20, amount:1000},
    ],
  },
  QUESTS: {
    DAILY: [
      {id:'spar_wins',    name:'Win 3 spars',          target:3,  reward:200, type:'spar_win'},
      {id:'pk_kills',     name:'Score 50 PK kills',    target:50, reward:150, type:'pk_kill'},
      {id:'killzone',     name:'Score 10 KZ kills',    target:10, reward:120, type:'kz_kill'},
      {id:'showdown',     name:'Place top 3 Showdown', target:1,  reward:300, type:'showdown_top3'},
      {id:'race_win',     name:'Win 1 water race',     target:1,  reward:250, type:'race_win'},
      {id:'streak5',      name:'Reach 5-kill streak',  target:1,  reward:200, type:'streak5'},
    ],
    DAILY_COUNT: 3,  // 3 random ones rotate per day
  },
  BETTING: {
    AMOUNTS: [50, 100, 250, 500],
    HOUSE_CUT: 0.05, // 5% house edge on payouts
  },
  PLAYER: {
    speed: 190, radius: 13, maxHP: 160,
    accelTime: 0.13, // 0.13s ramp from 0 to full speed (movement weight)
    dashSpeed: 520, dashDuration: 0.13, dashCooldown: 1.2, dashInv: 0.10,
  },

  WEAPONS: {
    // ── CORE KIT ── every weapon has a clear role. High fire-rate = low dmg or slow
    // (dodgeable) bullets. High dmg = slow fire (telegraphed). No OP spam.
    pistol:  {id:'pistol', name:'Sidearm', damage:22, fireRate:3.6, bulletSpeed:430, spread:0.035, magazine:14, reloadTime:1.0, pellets:1, color:'#d8d8d8', reloadSlow:0.92, type:'ranged', bulletStyle:'standard'},
    smg:     {id:'smg',    name:'SMG',     damage:11, fireRate:11,  bulletSpeed:400, spread:0.075, magazine:30, reloadTime:1.5, pellets:1, color:'#b8b8b8', reloadSlow:0.90, type:'ranged', bulletStyle:'tracer'},
    breacher:{id:'breacher',name:'Breacher', damage:14, fireRate:1.5, bulletSpeed:640, spread:0.20, magazine:5, reloadTime:2.2, pellets:5, color:'#e0503a', reloadSlow:0.85, type:'ranged', bulletStyle:'breach'},
    burst:   {id:'burst',  name:'Burst',   damage:15, fireRate:2.4, bulletSpeed:580, spread:0.03,  magazine:24, reloadTime:1.5, pellets:3, color:'#cfcfcf', reloadSlow:0.88, type:'ranged', bulletStyle:'tracer'},
    laser:   {id:'laser',  name:'Laser',   damage:20, fireRate:9,   bulletSpeed:620, spread:0,     magazine:24, reloadTime:1.8, pellets:1, color:'#8a1425', reloadSlow:0.90, type:'ranged', bulletStyle:'laser'},
    sniper:  {id:'sniper', name:'Peter Thiel', damage:105, fireRate:1.35, bulletSpeed:1500, spread:0.003, magazine:6,  reloadTime:2.2, pellets:1, color:'#a0f0ff', reloadSlow:0.78, type:'ranged', bulletStyle:'sharp'},
    ricochet:{id:'ricochet', name:'Ricochet', damage:52, fireRate:2.7, bulletSpeed:1400, spread:0.01, magazine:8, reloadTime:2.0, pellets:1, color:'#3ad6c0', reloadSlow:0.85, type:'ranged', bulletStyle:'ricochet', bounces:1},
    vampire: {id:'vampire', name:'Vampire', damage:52, fireRate:2.7, bulletSpeed:1400, spread:0.01, magazine:8, reloadTime:2.0, pellets:1, color:'#b028b0', reloadSlow:0.85, type:'ranged', bulletStyle:'vampire', lifesteal:0.3},
    aegis:   {id:'aegis', name:'Aegis', damage:52, fireRate:2.7, bulletSpeed:1400, spread:0.01, magazine:8, reloadTime:2.0, pellets:1, color:'#40c8e8', reloadSlow:0.85, type:'ranged', bulletStyle:'aegis', shield:true},
    // Flak — the "spam" gun: fast fire + decent dmg, but SLOW bullets you can sidestep.
    flak:    {id:'flak', name:'Shuriken', damage:24, fireRate:4.5, bulletSpeed:360, spread:0.03, magazine:12, reloadTime:1.6, pellets:1, color:'#c8c8d0', reloadSlow:0.92, type:'ranged', bulletStyle:'shuriken'},
    nade:    {id:'nade', name:'Launcher', damage:25, fireRate:0.9, bulletSpeed:300, spread:0.02, magazine:3, reloadTime:2.6, pellets:1, color:'#e07030', reloadSlow:0.80, type:'ranged', bulletStyle:'nade', explosive:true, splashRadius:95, splashDamage:95, selfDamage:true},
    nade2:   {id:'nade2', name:'Cluster', damage:20, fireRate:0.9, bulletSpeed:340, spread:0.03, magazine:2, reloadTime:2.7, pellets:1, color:'#40b0e0', reloadSlow:0.80, type:'ranged', bulletStyle:'nade2', explosive:true, splashRadius:95, splashDamage:72, cluster:true},
    // Only melee.
    nunchaku:{id:'nunchaku',name:'Nunchaku',damage:80,fireRate:3.0,range:34, spread:0, magazine:0, reloadTime:0, pellets:0, color:'#d8d8d8', reloadSlow:1.0, type:'melee'},
    saber:   {id:'saber',   name:'Dual Saber',damage:80,fireRate:2.6,range:42, spread:0, magazine:0, reloadTime:0, pellets:0, color:'#e03030', reloadSlow:1.0, type:'melee', deflect:true},
    // ── SPECIAL GUNS (Spar Shop, coins) — sidegrades, owned-gated, not in default menu ──
    vector:  {id:'vector', name:'Vector', shop:true, damage:11, fireRate:13, bulletSpeed:430, spread:0.07, magazine:34, reloadTime:1.5, pellets:1, color:'#e0e0e8', reloadSlow:0.90, type:'ranged', bulletStyle:'tracer'},
    phantom: {id:'phantom',name:'Phantom',shop:true, damage:46, fireRate:1.3, bulletSpeed:620, spread:0.01, magazine:7,  reloadTime:1.9, pellets:1, color:'#9a9aa8', reloadSlow:0.84, type:'ranged', bulletStyle:'sharp'},
  },
  WEAPON_ORDER:['pistol','smg','breacher','burst','laser','sniper','ricochet','vampire','aegis','flak','nade','nade2','nunchaku','saber'],
  SHOP_GUNS:['vector','phantom'], // owned-gated; appended to the menu only when purchased

  JETPACK: {
    speedMul: 1.75,
    fuelMax: 1.0,
    drainPerSec: 0.10,   // 10s of full flight
    rechargePerSec: 0.07,  // ~14s to refill
    minActivate: 0.15,   // need at least 15% to start
  },

  // Player progression — XP accrues from combat; rank is derived from total XP.
  RANKS: [
    {name:'Rookie',   xp:0,    color:'#8a8f98'},
    {name:'Fighter',  xp:250,  color:'#7ac0e0'},
    {name:'Veteran',  xp:750,  color:'#7ae0a0'},
    {name:'Elite',    xp:1800, color:'#e0c060'},
    {name:'Master',   xp:4000, color:'#e08040'},
    {name:'Legend',   xp:9000, color:'#e03a30'},
    {name:'Mythic',   xp:20000,color:'#c060e0'},
  ],
  XP_AWARDS: { KILL:25, PK_KILL:30, SPAR_WIN:60, SHOWDOWN_WIN:150, VAULT_BREACH:200 },

  BULLET_RADIUS: 4,
  BULLET_LIFETIME: 2.4,
  MATCH_TIMER: 90,
  COUNTDOWN: 0,
  HPBAR_VISIBLE_DURATION: 1.8,

  VEHICLE: {
    speed: 360, radius: 18, ttlMin: 15,
    // Parked dead-center of each of the 6 bays (PARKING x:2000 w:520 → bay w 86.7)
    spawn:[
      {x:2043,y:1675},{x:2130,y:1675},{x:2217,y:1675},
      {x:2303,y:1675},{x:2390,y:1675},{x:2477,y:1675},
    ],
  },
  // Personal hover-quad (press T) — stainless angular one-seater, Cybertruck DNA.
  HOVER: { speedMult: 1.95 },

  // Ambient combat bots: killzone prowlers (incl. Showdown perimeter + vault approach),
  // PK-zone bots, and vault defenders.
  WANDER_BOTS: { KILLZONE_COUNT: 3, PK_COUNT: 3, VAULT_COUNT: 1 },

  ECONOMY: {
    STARTING_COINS: 500,
    SPAR_WIN: 500,
    SHOWDOWN_WIN: 2000,
    PK_KILL: 100,
    KILLZONE_KILL: 50,
    VAULT_KILL: 100,
    VAULT_DAMAGE_REWARD_PER_HP: 0.5,
    SQUAD_CREATE_COST: 200,
    VAULT_OWN_COIN_PER_MIN: 1,
    JOB_DRINK_REWARD: 25,
    JOB_FAIL_PENALTY: 5,
    JOB_SHIFT_DURATION: 60,
    JOB_COOLDOWN: 30,
  },

  // ── SPAR SHOP — coins (earned from spar wins) buy hats + special guns ──
  SHOP_ITEMS: {
    // Hats / headwear (cosmetic → equip into the gear slot). On-brand drip.
    hat_cap:      {id:'hat_cap',      type:'hat', gear:'cap',         name:'Field Cap',      price:400,  tab:'hats'},
    hat_capfront: {id:'hat_capfront', type:'hat', gear:'cap_front',   name:'Cap (Frontal)',  price:600,  tab:'hats'},
    hat_capside:  {id:'hat_capside',  type:'hat', gear:'cap_side',    name:'Cap (Sideways)', price:750,  tab:'hats'},
    hat_beaniered:{id:'hat_beaniered',type:'hat', gear:'beanie_red',  name:'Beanie · Blood', price:700,  tab:'hats'},
    hat_beanieolv:{id:'hat_beanieolv',type:'hat', gear:'beanie_olive',name:'Beanie · Olive', price:700,  tab:'hats'},
    hat_sheisty:  {id:'hat_sheisty',  type:'hat', gear:'sheisty',     name:'Sheisty',        price:1400, tab:'hats'},
    hat_helmet:   {id:'hat_helmet',   type:'hat', gear:'helmet',      name:'Tac Helmet',     price:1800, tab:'hats'},
    hat_beret:    {id:'hat_beret',    type:'hat', gear:'beret',       name:'Beret',          price:800,  tab:'hats'},
    hat_bucket:   {id:'hat_bucket',   type:'hat', gear:'bucket',      name:'Bucket',         price:1200, tab:'hats'},
    hat_brim:     {id:'hat_brim',     type:'hat', gear:'brim',        name:'Brim',           price:1600, tab:'hats'},
    // Special guns (sidegrades, not upgrades — unlocked with coins, selectable once owned)
    gun_vector: {id:'gun_vector', type:'gun', weapon:'vector', name:'Vector',  price:3000, tab:'guns'},
    gun_phantom:{id:'gun_phantom',type:'gun', weapon:'phantom',name:'Phantom', price:5000, tab:'guns'},
  },
  SHOP_TABS: [
    {id:'hats', name:'HATS'},
    {id:'guns', name:'SPECIAL GUNS'},
  ],
  // Accessory ladder. Win-gated items unlock by spar wins; shop items unlock via purchase.
  GEAR_LADDER: [
    {id:'none',    label:'NONE'},
    {id:'beanie',  label:'BEANIE',   wins:250},
    {id:'visor',   label:'VISOR',    wins:1000},
    {id:'skimask', label:'SKI MASK', wins:2500},
    {id:'bandana', label:'BANDANA',  wins:5000},
    {id:'cap',         label:'FIELD CAP',    shopItem:'hat_cap'},
    {id:'cap_front',   label:'CAP · FRONTAL',shopItem:'hat_capfront'},
    {id:'cap_side',    label:'CAP · SIDEWAYS',shopItem:'hat_capside'},
    {id:'beanie_red',  label:'BEANIE · BLOOD',shopItem:'hat_beaniered'},
    {id:'beanie_olive',label:'BEANIE · OLIVE',shopItem:'hat_beanieolv'},
    {id:'sheisty', label:'SHEISTY',  shopItem:'hat_sheisty'},
    {id:'helmet',  label:'TAC HELMET',shopItem:'hat_helmet'},
    {id:'beret',   label:'BERET',    shopItem:'hat_beret'},
    {id:'bucket',  label:'BUCKET',   shopItem:'hat_bucket'},
    {id:'brim',    label:'BRIM',     shopItem:'hat_brim'},
  ],
  EQUIP_SLOTS: ['gear'],

  // Standalone Spar Shop building — top-right, beside the Grand spar (symmetric facade).
  SPAR_SHOP: { x:3560, y:240, w:300, h:320, door:{x:3680, y:540, w:60} },

  // Gun Range — practice firing + hat preview, just below the Spar Shop.
  GUN_RANGE: {
    x:3500, y:640, w:400, h:300,
    // shootable static targets (stationary dummies, no rewards)
    targets:[ {x:3860,y:710}, {x:3860,y:790}, {x:3860,y:870} ],
    // reward displays — the ACTUAL character (true to size) wearing each unlockable piece
    mannequins:[
      {x:3560,y:730,gear:'helmet'},   {x:3680,y:730,gear:'sheisty'},    {x:3800,y:730,gear:'cap_front'},
      {x:3560,y:872,gear:'cap_side'}, {x:3680,y:872,gear:'beanie_red'}, {x:3800,y:872,gear:'visor'},
    ],
  },

  // Hourly PK Arena event — top squad by kills wins a coin prize for each member.
  PK_EVENT: { intervalMin:60, durationMin:5, prize:2500, warmupSec:20 },

  // Wager 1v1 (Best of 3) — both fighters stake the ante; winner takes the pot.
  WAGER: { ante:500 },

  // Geometric escalator — clean charcoal/red moving stair from start up to the spar row.
  ESCALATOR2: { x:600, y:700, w:96, h:700, dir:-1 },

  SQUAD: { MAX_MEMBERS: 10, VAULT_HOLD_HOURS_FOR_HAT: 300 },

  DIFFICULTY: {
    easy:  {name:'Rookie', reaction:0.34,aimError:0.26,speed:0.70,dodgeChance:0.006,aggression:0.18},
    medium:{name:'Veteran',reaction:0.20,aimError:0.15,speed:0.85,dodgeChance:0.015,aggression:0.30},
    hard:  {name:'Elite',  reaction:0.10,aimError:0.06,speed:0.98,dodgeChance:0.030,aggression:0.48},
  },

  BODY_COLORS:['#3a3a44','#5a3a3a','#3a4a3a','#4a3a4a','#3a4a4a','#5a4a3a','#3a3a5a','#5a4828','#444444','#28384a'],
  ACCENT_COLORS:['#d8d8d8','#e03a30','#a0a0a0','#c8c8c8','#9aa0a8','#b04040','#888888','#e8e8e8','#d04040','#666666'],
  HEAD_COLORS:['#f0e0c0','#f0d0a8','#e8c8a0','#e8b080','#e4a888','#f0d0a0','#d09868','#c8a878','#b88060','#aa8868','#8a5a3a','#6b4226','#5a3620','#3e2a1c','#dfc0b8'],
  HAIR_COLORS:['#0a0a0a','#101010','#1a1a1a','#2a2a2e','#3a2a1a','#4a3818','#5a4018','#6b4a1e','#8a5a20','#b07830','#d0a850','#e8d090','#5a2a10','#3a1818','#28284a','#7a2a5a','#2a6a6a','#8a8a90'],

  EMOTES:[
    {key:'gg',text:'GG'},{key:'ez',text:'too easy.'},{key:'lets',text:"let's go!"},
    {key:'hi',text:'sup'},{key:'wow',text:'wow.'},{key:'2step',text:'*2-steps*',dance:true},
  ],

  NAME_BANK:['Cipher','Vex','Kade','Rune','Nox','Lyra','Zael','Sable','Omen','Flick','Dusk','Juno','Axe','Wren','Slate','Nova','Croft','Pixel','Echo','Blaze','Ghost','Riot','Vapor','Onyx','Quill','Talon','Mirage','Drift','Cobra','Saint'],

  GUIDE_LINES:[
    "Welcome to The Vault.",
    "6 spars: Classic (TL), Iron (TR small/240HP),",
    "Melee (TC vs Bot), Blitz (ML narrow), 2v2 (MR), Showdown (C, 10 FFA, 2000⌬).",
    "Walk to a spar's queue pad — F to enter.",
    "Sit on spec seats around a spar to watch.",
    "North-center → TRADE ROOM (4 tables, gift coins).",
    "South openings → PK (subway killzone).",
    "PK → Vault (squad combat, 3000HP vault).",
    "East escalator → Sky Lounge.",
    "1-8 keys = pick weapon. Includes laser + rod gun.",
    "E mounts/dismounts vehicles. Reload + fire mounted.",
  ],

  ANTICHEAT: {
    MAX_INPUTS_PER_SEC: 120,
    MAX_CHAT_PER_SEC: 2,
    MAX_DM_PER_SEC: 4,
    MAX_ACTION_PER_SEC: 8,
    MAX_POS_DIVERGENCE: 80,
  },
};

// Derive rank tier + progress from total XP (used by server + client).
SHARED.rankFor = function(xp) {
  xp = xp || 0;
  const R = SHARED.RANKS;
  let idx = 0;
  for (let i = 0; i < R.length; i++) if (xp >= R[i].xp) idx = i;
  const cur = R[idx], next = R[idx + 1] || null;
  const into = xp - cur.xp;
  const span = next ? (next.xp - cur.xp) : 1;
  return { level: idx + 1, name: cur.name, color: cur.color, xp, next, progress: next ? Math.min(1, into / span) : 1 };
};

if (typeof module !== 'undefined') module.exports = SHARED;
