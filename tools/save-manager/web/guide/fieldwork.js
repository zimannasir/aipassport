export const FIELDWORK_GUIDE = {
  "status": "released",
  "version": "2026.10.24 · 城都伙伴协作调查",
  "sourceHashes": {
    "firmware/main/johto_routes.c": "ecf7247accc3f13c58032822233fc26065e1c181ee4a61738b9d15a69eee03b2",
    "firmware/main/johto_routes.h": "db0bf2ee3999e12f370ef0d873199d987f7b4ef261e599801c7952347638eee9",
    "firmware/main/johto.c": "44e67ff2eff7a3cd0dbbe0ab4845781db063d42a3cda744982a84877d306d911",
    "firmware/main/johto_story.c": "eea323c533829a4942d699195ff9fd249893a160700c4891bb9687fa68c80099",
    "assets/gen1.bin": "4eb0acf61b227ace9f66b9324099d0ca610ea684ff0a969ead05b84247ed7508"
  },
  "sites": [
    {
      "id": 0,
      "legend": 0,
      "step": 1,
      "title": "Sparks in Charred Wood",
      "clues": [
        "Burnt posts still glimmer.",
        "Hair prickles as you near."
      ],
      "hints": [
        "Electric partners reply.",
        "Link the glimmers up."
      ],
      "routeId": 4,
      "pathId": 0,
      "route": "Burned Tower",
      "path": "Charred Hall",
      "badges": 4,
      "types": [
        "电"
      ],
      "examples": [
        {
          "id": 181,
          "name": "电龙",
          "routeId": 4,
          "pathId": 0,
          "location": "Burned Tower · Charred Hall"
        },
        {
          "id": 172,
          "name": "皮丘",
          "routeId": 0,
          "pathId": 2,
          "location": "Sprout Fields · Pond Bank"
        }
      ],
      "found": "Lightning marks point on.",
      "next": "Check the fence ground."
    },
    {
      "id": 1,
      "legend": 0,
      "step": 2,
      "title": "Tremors Under the Fence",
      "clues": [
        "Deep prints by the fence.",
        "The soil trembles faintly."
      ],
      "hints": [
        "Ask an earth-wise partner.",
        "It's underfoot, not wind."
      ],
      "routeId": 2,
      "pathId": 1,
      "route": "Goldenrod Fields",
      "path": "Ranch Fence",
      "badges": 4,
      "types": [
        "地面"
      ],
      "examples": [
        {
          "id": 194,
          "name": "乌波",
          "routeId": 0,
          "pathId": 2,
          "location": "Sprout Fields · Pond Bank"
        },
        {
          "id": 231,
          "name": "小小象",
          "routeId": 2,
          "pathId": 2,
          "location": "Goldenrod Fields · Riverside Grass"
        }
      ],
      "found": "Tracks lead to Icy Path.",
      "next": "The cave seems to echo."
    },
    {
      "id": 2,
      "legend": 0,
      "step": 3,
      "title": "Echo in the Rock Wall",
      "clues": [
        "Snow prints end at a wall.",
        "A low echo from within."
      ],
      "hints": [
        "Find an echo-wise partner.",
        "Tap the wall. It may reply"
      ],
      "routeId": 5,
      "pathId": 2,
      "route": "Snowy Path",
      "path": "Rock Cave",
      "badges": 5,
      "types": [
        "地面",
        "岩石"
      ],
      "examples": [
        {
          "id": 246,
          "name": "幼基拉斯",
          "routeId": 5,
          "pathId": 2,
          "location": "Snowy Path · Rock Cave"
        },
        {
          "id": 247,
          "name": "沙基拉斯",
          "routeId": 5,
          "pathId": 2,
          "location": "Snowy Path · Rock Cave"
        }
      ],
      "found": "Three marks show thunder",
      "next": "Back to Notes: thunder."
    },
    {
      "id": 3,
      "legend": 1,
      "step": 1,
      "title": "Embers Still Warm",
      "clues": [
        "The charcoal is cold.",
        "Only deep ash stays warm."
      ],
      "hints": [
        "A fireproof partner nears.",
        "Warmth needs another fire."
      ],
      "routeId": 4,
      "pathId": 2,
      "route": "Burned Tower",
      "path": "Deep Embers",
      "badges": 4,
      "types": [
        "火"
      ],
      "examples": [
        {
          "id": 218,
          "name": "熔岩虫",
          "routeId": 4,
          "pathId": 2,
          "location": "Burned Tower · Deep Embers"
        },
        {
          "id": 228,
          "name": "戴鲁比",
          "routeId": 4,
          "pathId": 2,
          "location": "Burned Tower · Deep Embers"
        }
      ],
      "found": "Warm tracks: Ilex Woods.",
      "next": "Seek warm wind in woods."
    },
    {
      "id": 4,
      "legend": 1,
      "step": 2,
      "title": "Warm Wind in the Woods",
      "clues": [
        "Deeper, grass is drier.",
        "Heat drifts without wind."
      ],
      "hints": [
        "A fire-wise partner knows.",
        "Follow the warmth."
      ],
      "routeId": 1,
      "pathId": 2,
      "route": "Ilex Woods",
      "path": "Deep Woods",
      "badges": 4,
      "types": [
        "火"
      ],
      "examples": [
        {
          "id": 218,
          "name": "熔岩虫",
          "routeId": 4,
          "pathId": 2,
          "location": "Burned Tower · Deep Embers"
        },
        {
          "id": 228,
          "name": "戴鲁比",
          "routeId": 4,
          "pathId": 2,
          "location": "Burned Tower · Deep Embers"
        }
      ],
      "found": "Tracks lead to Bell Tower.",
      "next": "Win the tower's badge."
    },
    {
      "id": 5,
      "legend": 1,
      "step": 3,
      "title": "Warmth in the Courtyard",
      "clues": [
        "Ash rings the steps.",
        "Stone near plants is warm."
      ],
      "hints": [
        "Let a flame partner try.",
        "The steps await a spark."
      ],
      "routeId": 7,
      "pathId": 0,
      "route": "Bell Tower",
      "path": "Tower Courtyard",
      "badges": 7,
      "types": [
        "火"
      ],
      "examples": [
        {
          "id": 157,
          "name": "火暴兽",
          "routeId": 7,
          "pathId": 0,
          "location": "Bell Tower · Tower Courtyard"
        },
        {
          "id": 218,
          "name": "熔岩虫",
          "routeId": 4,
          "pathId": 2,
          "location": "Burned Tower · Deep Embers"
        }
      ],
      "found": "Three warm spots align.",
      "next": "Back to Notes: the scorch."
    },
    {
      "id": 6,
      "legend": 2,
      "step": 1,
      "title": "Upstream Ripples",
      "clues": [
        "Riverbank grass is wet.",
        "A clear ripple goes up."
      ],
      "hints": [
        "A water partner follows.",
        "Against the flow, not wind"
      ],
      "routeId": 2,
      "pathId": 2,
      "route": "Goldenrod Fields",
      "path": "Riverside Grass",
      "badges": 4,
      "types": [
        "水"
      ],
      "examples": [
        {
          "id": 183,
          "name": "玛力露",
          "routeId": 2,
          "pathId": 2,
          "location": "Goldenrod Fields · Riverside Grass"
        },
        {
          "id": 184,
          "name": "玛力露丽",
          "routeId": 2,
          "pathId": 2,
          "location": "Goldenrod Fields · Riverside Grass"
        }
      ],
      "found": "The stream leads to Whirl.",
      "next": "Win the isles' badge."
    },
    {
      "id": 7,
      "legend": 2,
      "step": 2,
      "title": "Spring in the Shoals",
      "clues": [
        "Weeds sway after the tide.",
        "Roots block the spring."
      ],
      "hints": [
        "Ask a water/grass partner.",
        "The spring may be in roots"
      ],
      "routeId": 6,
      "pathId": 0,
      "route": "Whirl Islands",
      "path": "Shoal Weeds",
      "badges": 6,
      "types": [
        "水",
        "草"
      ],
      "examples": [
        {
          "id": 158,
          "name": "小锯鳄",
          "routeId": 6,
          "pathId": 0,
          "location": "Whirl Islands · Shoal Weeds"
        },
        {
          "id": 191,
          "name": "向日种子",
          "routeId": 0,
          "pathId": 0,
          "location": "Sprout Fields · Grass Path"
        }
      ],
      "found": "The blockage is now clear.",
      "next": "To Notes: Water Trial."
    },
    {
      "id": 8,
      "legend": 3,
      "step": 1,
      "title": "Tide Lines in the Wing",
      "clues": [
        "The Wing shows tidelines.",
        "Shoal weeds sway one way."
      ],
      "hints": [
        "A tide-wise partner knows.",
        "Follow weeds, watch it."
      ],
      "routeId": 6,
      "pathId": 0,
      "route": "Whirl Islands",
      "path": "Shoal Weeds",
      "badges": 6,
      "types": [
        "水"
      ],
      "examples": [
        {
          "id": 158,
          "name": "小锯鳄",
          "routeId": 6,
          "pathId": 0,
          "location": "Whirl Islands · Shoal Weeds"
        },
        {
          "id": 184,
          "name": "玛力露丽",
          "routeId": 6,
          "pathId": 0,
          "location": "Whirl Islands · Shoal Weeds"
        }
      ],
      "found": "Line one: Coral Bay.",
      "next": "Lights flicker in a row."
    },
    {
      "id": 9,
      "legend": 3,
      "step": 2,
      "title": "Lights in the Coral",
      "clues": [
        "The lights blink in time.",
        "As if waiting for a reply."
      ],
      "hints": [
        "Let a sparker reply.",
        "They want the same rhythm."
      ],
      "routeId": 6,
      "pathId": 1,
      "route": "Whirl Islands",
      "path": "Coral Bay",
      "badges": 6,
      "types": [
        "电"
      ],
      "examples": [
        {
          "id": 170,
          "name": "灯笼鱼",
          "routeId": 6,
          "pathId": 1,
          "location": "Whirl Islands · Coral Bay"
        },
        {
          "id": 172,
          "name": "皮丘",
          "routeId": 0,
          "pathId": 2,
          "location": "Sprout Fields · Pond Bank"
        }
      ],
      "found": "Tideline 2 points deeper.",
      "next": "Bring a wave partner."
    },
    {
      "id": 10,
      "legend": 3,
      "step": 3,
      "title": "Where Wind Meets Tide",
      "clues": [
        "The deepest waves part.",
        "Wind lifts the Wing."
      ],
      "hints": [
        "Fliers or swimmers reach.",
        "Waves or wind both work."
      ],
      "routeId": 6,
      "pathId": 2,
      "route": "Whirl Islands",
      "path": "Tidal Depths",
      "badges": 6,
      "types": [
        "水",
        "飞行"
      ],
      "examples": [
        {
          "id": 226,
          "name": "巨翅飞鱼",
          "routeId": 6,
          "pathId": 2,
          "location": "Whirl Islands · Tidal Depths"
        },
        {
          "id": 171,
          "name": "电灯怪",
          "routeId": 6,
          "pathId": 2,
          "location": "Whirl Islands · Tidal Depths"
        }
      ],
      "found": "Three lines meet at sea.",
      "next": "Back to Notes: the sea."
    },
    {
      "id": 11,
      "legend": 4,
      "step": 1,
      "title": "Dawn on the Mural",
      "clues": [
        "The mural's sun is dim.",
        "Three figures ring a flame"
      ],
      "hints": [
        "Let a fire partner light.",
        "It lacks one warm light."
      ],
      "routeId": 7,
      "pathId": 0,
      "route": "Bell Tower",
      "path": "Tower Courtyard",
      "badges": 7,
      "types": [
        "火"
      ],
      "examples": [
        {
          "id": 157,
          "name": "火暴兽",
          "routeId": 7,
          "pathId": 0,
          "location": "Bell Tower · Tower Courtyard"
        },
        {
          "id": 218,
          "name": "熔岩虫",
          "routeId": 4,
          "pathId": 2,
          "location": "Burned Tower · Deep Embers"
        }
      ],
      "found": "A moon glyph shows by sun.",
      "next": "Read it in Moonlit Hall."
    },
    {
      "id": 12,
      "legend": 4,
      "step": 2,
      "title": "The Silent Bell",
      "clues": [
        "The bells hang still.",
        "Yet wall shadows sway."
      ],
      "hints": [
        "Ask a ghost-sense partner.",
        "The chime hides from view."
      ],
      "routeId": 7,
      "pathId": 1,
      "route": "Bell Tower",
      "path": "Moonlit Hall",
      "badges": 7,
      "types": [
        "超能",
        "幽灵"
      ],
      "examples": [
        {
          "id": 199,
          "name": "呆呆王",
          "routeId": 7,
          "pathId": 1,
          "location": "Bell Tower · Moonlit Hall"
        },
        {
          "id": 200,
          "name": "梦妖",
          "routeId": 3,
          "pathId": 0,
          "location": "Alph Ruins · Old Tree Shade"
        }
      ],
      "found": "Moon shadows point up.",
      "next": "Bring a flier up."
    },
    {
      "id": 13,
      "legend": 4,
      "step": 3,
      "title": "Rainbow Light at the Top",
      "clues": [
        "Wind carries the bell far.",
        "Rainbow light rests above."
      ],
      "hints": [
        "A wind-rider may reach it.",
        "It's high. Follow wind in."
      ],
      "routeId": 7,
      "pathId": 2,
      "route": "Bell Tower",
      "path": "Tower Gallery",
      "badges": 7,
      "types": [
        "飞行"
      ],
      "examples": [
        {
          "id": 227,
          "name": "盔甲鸟",
          "routeId": 7,
          "pathId": 2,
          "location": "Bell Tower · Tower Gallery"
        },
        {
          "id": 165,
          "name": "芭瓢虫",
          "routeId": 0,
          "pathId": 0,
          "location": "Sprout Fields · Grass Path"
        }
      ],
      "found": "Mural and notes agree.",
      "next": "Back to Notes: the rainbow"
    },
    {
      "id": 14,
      "legend": 5,
      "step": 1,
      "title": "Two Rings of the Old Tree",
      "clues": [
        "Two growth rings overlap.",
        "Buds echo Kanto's forest."
      ],
      "hints": [
        "A grass partner hears it.",
        "Both rings await a reply."
      ],
      "routeId": 1,
      "pathId": 0,
      "route": "Ilex Woods",
      "path": "Trunk Survey",
      "badges": 4,
      "types": [
        "草"
      ],
      "examples": [
        {
          "id": 191,
          "name": "向日种子",
          "routeId": 0,
          "pathId": 0,
          "location": "Sprout Fields · Grass Path"
        },
        {
          "id": 187,
          "name": "毽子草",
          "routeId": 0,
          "pathId": 1,
          "location": "Sprout Fields · Treetops"
        }
      ],
      "found": "The echo runs into woods.",
      "next": "Find where shadow lags."
    },
    {
      "id": 15,
      "legend": 5,
      "step": 2,
      "title": "The Shadow a Step Late",
      "clues": [
        "Tree shadows lag a step.",
        "Steps stop, shadows follow"
      ],
      "hints": [
        "Ask a ghost-sense partner.",
        "Shadows lag in time."
      ],
      "routeId": 1,
      "pathId": 2,
      "route": "Ilex Woods",
      "path": "Deep Woods",
      "badges": 4,
      "types": [
        "超能",
        "幽灵"
      ],
      "examples": [
        {
          "id": 177,
          "name": "天然雀",
          "routeId": 1,
          "pathId": 1,
          "location": "Ilex Woods · Canopy Walk"
        },
        {
          "id": 200,
          "name": "梦妖",
          "routeId": 3,
          "pathId": 0,
          "location": "Alph Ruins · Old Tree Shade"
        }
      ],
      "found": "Two moments meet up high.",
      "next": "Bring a grass partner up."
    },
    {
      "id": 16,
      "legend": 5,
      "step": 3,
      "title": "Buds of Two Moments",
      "clues": [
        "Treetops hold new and old.",
        "Echoes drift in leaves."
      ],
      "hints": [
        "Let a grass partner reply.",
        "Leaves await resonance."
      ],
      "routeId": 1,
      "pathId": 1,
      "route": "Ilex Woods",
      "path": "Canopy Walk",
      "badges": 4,
      "types": [
        "草"
      ],
      "examples": [
        {
          "id": 187,
          "name": "毽子草",
          "routeId": 1,
          "pathId": 1,
          "location": "Ilex Woods · Canopy Walk"
        },
        {
          "id": 188,
          "name": "毽子花",
          "routeId": 1,
          "pathId": 1,
          "location": "Ilex Woods · Canopy Walk"
        }
      ],
      "found": "The two moments align.",
      "next": "Back to Notes: the echo."
    }
  ]
};
