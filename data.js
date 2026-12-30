// Copied from the Adobe Portfolio editor. Images are not included.
// For a project, add files in images/<slug>/:
//   cover.jpg (or .png / .webp) for the card
//   01.jpg, 02.jpg, ... for the project page
// Optional project fields: summary, role, platform, year, stats, ios, android, play.
// stats: one short line, such as 1M+ downloads.
// ios, android: store links. Leave one out when the game is not in that store.
// groups: the menu. Each group lists section ids; a section in no group gets its own menu item.
// platform: Mobile, PC, Web, Console. Separate several with commas.
// play: https:// address of a browser build. Adds a "Play in browser" button that opens it in a new tab (no embedded game).
const SITE = {
  "name": "Ogulcan Topsakal",
  "tagline": "Welcome to my portfolio!",
  "links": {
    "linkedin": "https://www.linkedin.com/in/ogulcantopsakal/",
    "github": "https://github.com/ogulcantopsakal",
    "email": "ogulcantopsakal@gmail.com"
  },
  "welcome": {
    "title": "WELCOME",
    "blocks": [
      {
        "label": "Who Am I?",
        "paragraphs": [
          "I'm Ogulcan Topsakal, a Unity game developer focused on building scalable gameplay systems and polished player experiences. I've been developing games professionally since 2021, contributing as a primary developer on shipped mobile titles.",
          "My work centers around core gameplay architecture, system design, and performance, with a strong focus on creating responsive, satisfying game loops."
        ]
      },
      {
        "label": "Practices & Systems",
        "paragraphs": [
          "Unity, C#, Zenject & VContainer (DI), Reactive Programming (R3), Tweeners, Animancer, Performance Optimization, Unity Profiler, Editor Tooling, Git"
        ]
      },
      {
        "label": "Focus Areas",
        "paragraphs": [
          "Gameplay Systems • Game Architecture • Performance Optimization • Tooling"
        ]
      }
    ]
  },
  "groups": [
    {
      "id": "work",
      "title": "Work",
      "sections": [
        "releases",
        "prototypes",
        "tools",
        "game-jams"
      ]
    },
    {
      "id": "personal",
      "title": "Personal",
      "sections": [
        "personal-projects"
      ]
    }
  ],
  "sections": [
    {
      "id": "releases",
      "title": "Releases",
      "projects": [
        "merge-bubbles",
        "drop-jelly",
        "gun-assembly",
        "color-guys"
      ]
    },
    {
      "id": "personal-projects",
      "title": "Personal Projects",
      "projects": [
        "chess-collect",
        "dicey-heights",
        "match-up-blocks-endless"
      ]
    },
    {
      "id": "prototypes",
      "title": "Prototypes",
      "projects": [
        "wonder-ball",
        "yarn-maze",
        "ducky-dash",
        "travel-sort",
        "filled-numbers",
        "token-sort",
        "jelly-block-blast",
        "bloom-match",
        "fortune-merge",
        "drop-beads",
        "sticker-match",
        "merge-2d",
        "drop-shapes",
        "spot-my-location",
        "do-it-3d",
        "snakes-and-holes",
        "coffee-merge-3d",
        "wardrobe-sort",
        "army-sort",
        "mart-sort",
        "stack-match-3d",
        "sort-phones",
        "stack-on-top",
        "flight-jam",
        "sorted-words",
        "item-sort",
        "packaging-store",
        "tap-to-shop",
        "tangled-pair",
        "sort-cars",
        "place-to-blast",
        "wordless-2",
        "emoji-cross",
        "wordless",
        "blast-match-3d",
        "gravity-merge",
        "bottle-water",
        "dx-hole",
        "plate-sort",
        "match-up-blocks",
        "holes-vs-snakes",
        "pinned-sticks",
        "hole-gun",
        "repair-gun",
        "repair-guys",
        "pair-up-cars",
        "basketball-asmr",
        "giant-gang",
        "press-runner",
        "merge-and-design",
        "picker-hero",
        "mine-bomber",
        "match-and-design",
        "snaky-squad",
        "link-squad",
        "word-bridge-3d",
        "invention-rush"
      ]
    },
    {
      "id": "tools",
      "title": "Tools",
      "projects": []
    },
    {
      "id": "game-jams",
      "title": "Game Jams",
      "projects": []
    }
  ],
  "projects": {
    "merge-bubbles": {
      "title": "Merge Bubbles",
      "summary": "A word puzzle where every bubble carries a word. Merge four words from the same category to complete a set and make room for the next bubbles, and plan ahead before the board fills up.\n\nBuilt at Cheer Games. Out on iOS and Android.",
      "role": "Cheer Games · Mobile / Puzzle",
      "platform": "Mobile",
      "year": "2026",
      "stats": "2M+ downloads",
      "ios": "https://apps.apple.com/us/app/merge-bubbles-word-game/id6766297786",
      "android": "https://play.google.com/store/apps/details?id=com.games.mergebubbles"
    },
    "drop-jelly": {
      "title": "Drop Jelly",
      "summary": "Drop jelly blocks, merge matching ones into bigger pieces and set off chain reactions. Simple to learn, with power-ups and new goals that keep later levels fresh.\n\nBuilt at SuperMesh Games. Out on iOS and Android.",
      "role": "SuperMesh Games · Mobile / Puzzle",
      "platform": "Mobile",
      "year": "2024",
      "stats": "2M+ downloads",
      "ios": "https://apps.apple.com/us/app/drop-jelly/id6476603587",
      "android": "https://play.google.com/store/apps/details?id=games.supermesh.dropjellies"
    },
    "gun-assembly": {
      "title": "Gun Assembly",
      "summary": "An idle game where you build a gun from parts, combine and repair them to make it stronger, and smash the sweets coming your way for money.\n\nBuilt at SuperMesh Games. Out on iOS.",
      "role": "SuperMesh Games · Mobile / Idle",
      "platform": "Mobile",
      "year": "2022",
      "stats": "100K+ downloads",
      "ios": "https://apps.apple.com/us/app/gun-assembly/id6444002089"
    },
    "color-guys": {
      "title": "Color Guys",
      "summary": "Paint the floors, carry paint capsules to the houses and spend what you earn on upgrades for your character.\n\nBuilt at SuperMesh Games. Released on mobile.",
      "role": "SuperMesh Games · Mobile / Arcade Idle",
      "platform": "Mobile",
      "year": "2022",
      "stats": "25K+ downloads"
    },
    "wonder-ball": {
      "title": "Wonder Ball",
      "summary": "Aim, shoot and knock down towers of blocks with physics. Every shot falls a little differently, and new obstacles keep the levels changing.\n\nBuilt solo at Cheer Games, with my own level editor. Out on Android.",
      "role": "Cheer Games · Mobile / Puzzle",
      "platform": "Mobile",
      "year": "2026",
      "android": "https://play.google.com/store/apps/details?id=com.cheergames.cantoss"
    },
    "yarn-maze": {
      "title": "Yarn Maze",
      "summary": "A snake-style puzzle where you guide snakes that grow and shrink through a maze of yarn.\n\nI built the technical base at Cheer Games: level generation, snake movement and models, shaders and a level editor.",
      "role": "Cheer Games · Mobile / Puzzle",
      "platform": "Mobile",
      "year": "2026"
    },
    "ducky-dash": {
      "title": "Ducky Dash",
      "summary": "Tap ducks to send them looping around a pipe, where each one clears blocks of its own color. Send them in the wrong order and you run out of slots.\n\nBuilt solo at Cheer Games, with a level editor that runs in the browser. Out on iOS.",
      "role": "Cheer Games · Mobile / Puzzle",
      "platform": "Mobile",
      "year": "2026",
      "ios": "https://apps.apple.com/us/app/ducky-dash-loop-puzzle/id6758933664"
    },
    "travel-sort": {
      "title": "Travel Sort",
      "summary": "Untangle a traffic jam by matching cars and passengers by color. The jams get trickier as you go, and boosters help when you get stuck.\n\nBuilt solo at Cheer Games. Out on iOS.",
      "role": "Cheer Games · Mobile / Puzzle",
      "platform": "Mobile",
      "year": "2025",
      "ios": "https://apps.apple.com/us/app/travel-sort/id6754877852"
    },
    "filled-numbers": {
      "title": "Filled Numbers",
      "summary": "Place numbered blocks so each one covers exactly as many tiles as its number, and fill the board with no gaps.",
      "role": "SuperMesh Games · Mobile / Puzzle",
      "platform": "Mobile",
      "year": "2025"
    },
    "token-sort": {
      "title": "Token Sort",
      "summary": "Sort numbered tokens into single-color stacks with limited moves and free slots.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2025"
    },
    "jelly-block-blast": {
      "title": "Jelly Block Blast",
      "summary": "Place jelly character blocks on a grid and blast them away in same-color groups.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2025"
    },
    "bloom-match": {
      "title": "Bloom Match",
      "summary": "Bring three matching flowers together to merge them and clear the board.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "fortune-merge": {
      "title": "Fortune Merge",
      "summary": "Merge items to win your bets and grow your fortune.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "drop-beads": {
      "title": "Drop Beads",
      "summary": "Pop same-colored beads for a high score before the pile crosses the line.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "sticker-match": {
      "title": "Sticker Match",
      "summary": "Match stickers of the same kind before the clock runs out.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "merge-2d": {
      "title": "Merge 2D",
      "summary": "Drag identical items onto each other until the screen is clear.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "drop-shapes": {
      "title": "Drop Shapes",
      "summary": "Match shapes by color and watch them pop.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "spot-my-location": {
      "title": "Spot My Location",
      "summary": "Put each character in the right place on the map.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "do-it-3d": {
      "title": "Do It 3D",
      "summary": "Clear each level by interacting with the objects around you.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "snakes-and-holes": {
      "title": "Snakes and Holes",
      "summary": "Slide snakes across a grid by their length and get every one back into its hole.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "coffee-merge-3d": {
      "title": "Coffee Merge 3D",
      "summary": "Group three matching coffees on a hexagonal grid to clear them.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "wardrobe-sort": {
      "title": "Wardrobe Sort",
      "summary": "Match three of the same clothes in the slots to clear the wardrobe.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "army-sort": {
      "title": "Army Sort",
      "summary": "Group your soldiers together and tear down enemy buildings.",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023"
    },
    "mart-sort": {
      "title": "Mart Sort",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Sort items of the same type on the shelves and sell them for profit."
    },
    "stack-match-3d": {
      "title": "Stack Match 3D",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "It is a mobile puzzle game where you level up by collecting phones in a slot and merging them. Your goal is to reach the highest level phone."
    },
    "sort-phones": {
      "title": "Sort Phones",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Collect phones in a slot and merge them until you reach the top model."
    },
    "stack-on-top": {
      "title": "Stack On Top",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Stack coins on top of each other to hit each level's goals."
    },
    "flight-jam": {
      "title": "Flight Jam",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Swipe the stuck planes off the field and clear the jam."
    },
    "sorted-words": {
      "title": "Sorted Words",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Line up letters on the shelves in the right order."
    },
    "item-sort": {
      "title": "Item Sort",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Put items of the same type on the same shelf."
    },
    "packaging-store": {
      "title": "Packaging Store",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Pack each item in the right box before your buffer board fills up."
    },
    "tap-to-shop": {
      "title": "Tap To Shop",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Find everything on your shopping list."
    },
    "tangled-pair": {
      "title": "Tangled Hair",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Untangle knotted hair, one strand at a time."
    },
    "sort-cars": {
      "title": "Soft Cars",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Squeeze soft, squishy cars into the right parking spots."
    },
    "place-to-blast": {
      "title": "Place To Blast",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Place blocks on the board and set off blasts."
    },
    "wordless-2": {
      "title": "Wordless 2",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "The follow-up to Wordless: place letters on the board to make the right words."
    },
    "emoji-cross": {
      "title": "Emoji Cross",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "A crossword with emojis: place each one where its meaning fits."
    },
    "wordless": {
      "title": "Wordless",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Place letters in a crossword grid to make the right words."
    },
    "blast-match-3d": {
      "title": "Blast Match 3D",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Pop groups of same-colored cubes."
    },
    "gravity-merge": {
      "title": "Gravity Merge",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Shoot fruits, merge identical ones into bigger ones and chain the merges for power-ups. Don't let the fruits reach the red line."
    },
    "bottle-water": {
      "title": "Bottle Water",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Pull the pins to let the liquid flow, fill the bottles and sell them to pay for upgrades."
    },
    "dx-hole": {
      "title": "DX-Hole",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "A brick-breaker where a hole swallows the cubes instead of a ball breaking them."
    },
    "plate-sort": {
      "title": "Plate Sort",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Sort the plates on the table by size and color."
    },
    "match-up-blocks": {
      "title": "Match Up Blocks",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Fit the blocks from the tray onto the boards above."
    },
    "holes-vs-snakes": {
      "title": "Holes vs. Snakes",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Drop the fruits and snakes around you into the hole to clear each level."
    },
    "pinned-sticks": {
      "title": "Pinned Sticks",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2023",
      "summary": "Pull the pins in the right order to free the wooden sticks."
    },
    "hole-gun": {
      "title": "Hole Gun",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Fire black holes around the platform to collect the valuables."
    },
    "repair-gun": {
      "title": "Repair Gun",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Shoot broken objects to fix them."
    },
    "repair-guys": {
      "title": "Repair Guys",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Grow your team and repair everything broken on the platform."
    },
    "pair-up-cars": {
      "title": "Pair Up Cars",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Match cars of the same color and level to upgrade them."
    },
    "basketball-asmr": {
      "title": "Basketball ASMR",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Sink shots, earn money and unlock new balls and courts."
    },
    "giant-gang": {
      "title": "Giant Gang",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Run through the level and crush the giants in your way."
    },
    "press-runner": {
      "title": "Press Runner",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Run through the level and crush everyone in your path."
    },
    "merge-and-design": {
      "title": "Merge and Design",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Merge old household items into better ones and use them to design your room."
    },
    "picker-hero": {
      "title": "Picker Hero",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Sweep cubes into the hole with your collector and upgrade as you earn."
    },
    "mine-bomber": {
      "title": "Mine Bomber",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Blast rock in a mountain quarry, then process the resources in your factory into more valuable ones."
    },
    "match-and-design": {
      "title": "Match & Design",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Match three tiles to design rooms, then open up new houses in your neighborhood."
    },
    "snaky-squad": {
      "title": "Snaky Squad",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "A roguelike action game where you build a balanced team to get through each level."
    },
    "link-squad": {
      "title": "Link Squad",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Link characters of the same color to fight your enemies."
    },
    "word-bridge-3d": {
      "title": "Word Bridge 3D",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Answer questions correctly to build bridges and get people across to the island."
    },
    "invention-rush": {
      "title": "Invention Rush",
      "role": "SuperMesh Games",
      "platform": "Mobile",
      "year": "2022",
      "summary": "Travel through history toward the present and fill your exhibition with the inventions you pick along the way. My first prototype at SuperMesh Games."
    },
    "chess-collect": {
      "title": "Chess Collect",
      "summary": "Chess Collect is a personal side project. It is a calm puzzle built on chess movement: move your pieces around a small board and collect every star before the moves run out. Sliding pieces collect every star they pass, so the puzzle is about finding lines that sweep the most stars in one move.\n\nThe rook, bishop, knight, pawn, queen and king arrive one at a time, each with a short intro, and later levels add rocks, switches and gates. Every level is checked by a solver, which also powers the in-game hint.\n\nIt runs in the browser on phone and desktop.",
      "role": "Personal · Web / Puzzle",
      "platform": "Web",
      "year": "2026",
      "play": "https://chesscollect.ogulcantopsakal.com/"
    },
    "dicey-heights": {
      "title": "Dicey Heights",
      "summary": "Roll dice floor by floor, hire helpers, save energy for one big roll.\n\nDicey Heights is a personal side project: an idle game prototype. Each floor is a dice table whose dice roll on their own and earn coins. Upgrades and rules make the rolls stack up, and while you are away the dice charge energy for one big roll by hand when you come back. The prototype stops after three rooms.\n\nIt runs in the browser on phone and desktop.",
      "role": "Personal · Web / Idle",
      "platform": "Web",
      "year": "2026",
      "play": "https://diceyheights.ogulcantopsakal.com/"
    },
    "match-up-blocks-endless": {
      "title": "Match Up Blocks",
      "summary": "Fill one board after another with colorful blocks. How long can you last?\n\nMatch Up Blocks is a personal side project: an endless block puzzle. Tap a block and it finds its own place on the 4x4 board. When a block does not fit, the unfinished board waits on a small shelf and comes back once the next one is full. The round ends when the shelf runs out of room, and every board you filled stacks up into a tower.\n\nThe blocks get bigger as you go, and each new set is chosen to match how the round is going.\n\nIt runs in the browser on phone and desktop.",
      "role": "Personal · Web / Puzzle",
      "platform": "Web",
      "year": "2026",
      "play": "https://matchupblocks.ogulcantopsakal.com/"
    }
  }
};
