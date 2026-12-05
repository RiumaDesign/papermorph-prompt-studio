/**
 * Riuma.toolsYT - PaperMorph Core Data & Initial Presets
 * Pre-populated with 30 curated days and multi-engine prompt blueprints.
 */

const DEFAULT_TEMPLATES = {
  // Master 8-Second Physical Construction Timelapse Formula
  kling: `Create an ultra-fast, satisfying 8-second vertical 9:16 timelapse video showing a cute 3D low-poly paper craft {OBJECT_LOWER} being assembled entirely from pre-cut cardstock paper pieces.

The video must look like a REAL physical papercraft construction process, not CGI morphing.

**0–2 seconds — FLAT PAPER**
Start with dozens of neatly arranged pre-cut geometric paper pieces on a clean white crafting table. Show {OBJECT_COLORS} cardstock pieces with visible fold lines and small tabs.

**2–4 seconds — FOLD & GLUE**
Human hands rapidly fold the paper pieces along their crease lines and apply small amounts of white craft glue to the tabs. Pieces are connected naturally and physically.

**4–6 seconds — ASSEMBLE**
The recognizable {OBJECT_LOWER} gradually takes shape:

{OBJECT_PARTS}

Show the {OBJECT_SUMMARY} being assembled rapidly from individual polygonal paper panels.

**6–8 seconds — FINAL REVEAL**
Finish with a complete adorable 3D low-poly paper {OBJECT_LOWER} sitting on the table. Transition from a top-down assembly view into a slightly angled hero shot. The finished {OBJECT_LOWER} should look cute, clean, symmetrical, and professionally handcrafted.

**PAPER MATERIAL**
Real cardstock paper texture, realistic paper thickness, sharp folded edges, visible crease lines, small connecting tabs, realistic glue connections, subtle imperfections from handmade construction.

**VISUAL STYLE**
Satisfying DIY craft timelapse, premium product photography, macro detail, clean white studio table, soft diffused lighting, realistic shadows, crisp focus, minimal background, smooth fast-paced camera movement.

**IMPORTANT PHYSICAL REALISM**
Every piece must remain physically connected during assembly. The {OBJECT_LOWER} must be constructed piece-by-piece from actual paper panels. No magical transformation, no floating pieces, no instant morphing, no impossible geometry.

**NEGATIVE PROMPT**
No CGI morphing, no plastic, no clay, no metal, no fabric, no 3D-printing, no floating objects, no disappearing pieces, no impossible assembly, no deformed {OBJECT_LOWER}, no extra limbs, no extra fingers, no malformed hands, no text, no logo, no watermark.

8 seconds total, vertical 9:16, highly satisfying transformation, realistic handmade 3D paper sculpture.`,

  luma: `Camera slow zoom in on a seamless physical stop-motion timelapse. Pre-cut {OBJECT_COLORS} cardstock paper cutouts are folded and glued along crisp scored lines, interlocking into a finished 3D low-poly faceted {OBJECT_LOWER}. Hands assemble the {OBJECT_SUMMARY} piece by piece. Studio softbox rim light highlighting the paper edges, tactile paper grain, high definition craft animation, vertical 9:16`,

  midjourney: `High-detail macro photograph of dozens of pre-cut flat geometric paper craft pieces and scored template sheets laid out neatly on a clean white crafting table, ready to fold a 3D {OBJECT_LOWER}. Showing {OBJECT_COLORS} cardstock pieces with visible fold lines and small glue tabs, soft studio lighting, crisp focus, 8k, photorealistic paper texture, Octane render aesthetic --ar 9:16 --v 6.1`,

  midjourneyFinal: `Macro studio hero shot of a finished adorable cute 3D low-poly faceted paper craft sculpture of a {OBJECT_LOWER} sitting on a clean white studio table. Real cardstock paper texture, sharp folded edges, visible crease lines, small connecting tabs, realistic shadows, soft diffused lighting, 8k --ar 9:16 --v 6.1`,

  negative: `No CGI morphing, no plastic, no clay, no metal, no fabric, no 3D-printing, no floating objects, no disappearing pieces, no impossible assembly, no deformed {OBJECT_LOWER}, no extra limbs, no extra fingers, no malformed hands, no text, no logo, no watermark`
};

const SERIES_PRESETS = {
  Animals: [
    { 
      name: "Cat", 
      emoji: "🐱",
      colors: "black, white, and light-gray",
      summary: "head, body, legs, and tail",
      parts: `* geometric head\n* two pointed ears\n* white face\n* small geometric nose\n* simple dark eyes\n* compact body\n* four paws\n* curled tail`
    },
    { 
      name: "Chubby Baby Panda", 
      emoji: "🐼",
      colors: "black and white",
      summary: "head, chubby body, paws, and ears",
      parts: `* rounded geometric head\n* two black polygonal ears\n* black eye patches\n* cute white snout\n* chubby round body\n* four black paws\n* stubby tail`
    },
    { 
      name: "Shiba Inu Puppy", 
      emoji: "🐶",
      colors: "warm golden-orange, cream-white, and black",
      summary: "head, compact body, legs, and curled tail",
      parts: `* faceted Shiba head\n* two upright triangular ears\n* white muzzle and black nose\n* dark triangular eyes\n* arched chest and body\n* four sturdy paws\n* tightly curled bushy tail`
    },
    { 
      name: "Geometric Red Fox", 
      emoji: "🦊",
      colors: "vibrant reddish-orange, pure white, and charcoal",
      summary: "angular head, slender body, paws, and large bushy tail",
      parts: `* sharp angular geometric head\n* tall pointed triangular ears with black tips\n* white cheek panels and narrow muzzle\n* slender faceted body\n* four agile paws\n* grand bushy polygonal tail with white tip`
    },
    { 
      name: "Cute Tree Frog", 
      emoji: "🐸",
      colors: "bright lime green, pastel yellow, and black",
      summary: "wide head, compact body, and folded hind legs",
      parts: `* wide geometric frog head\n* two large bulbous bulging eyes\n* broad curved mouth crease\n* compact round torso\n* long folded leaping hind legs\n* webbed paper suction toes`
    },
    { 
      name: "Fluffy White Rabbit", 
      emoji: "🐰",
      colors: "pure white, soft pastel pink, and ruby red",
      summary: "cute head, long upright ears, body, and puff tail",
      parts: `* cute rounded rabbit head\n* two long upright ears with pink inner facets\n* tiny geometric pink nose\n* delicate red faceted eyes\n* compact hunched body\n* tiny front paws\n* fluffy round paper puff tail`
    },
    { 
      name: "Emperor Penguin", 
      emoji: "🐧",
      colors: "matte black, bright white, and vibrant yellow-orange",
      summary: "torso, flippers, head, and webbed feet",
      parts: `* sleek black geometric head\n* tapered pointed beak with orange side panels\n* clean white belly bib\n* two side flipper wings\n* stout upright standing body\n* two flat triangular feet`
    },
    { 
      name: "Majestic Low-Poly Lion", 
      emoji: "🦁",
      colors: "golden amber, warm ochre, and deep brown",
      summary: "layered mane, noble head, muscular body, and tufted tail",
      parts: `* noble faceted lion head\n* grand multi-layered geometric paper mane\n* strong rectangular snout\n* muscular low-poly torso\n* four powerful paws\n* slender tail with dark tufted tip`
    },
    { 
      name: "Sleepy Koala Bear", 
      emoji: "🐨",
      colors: "soft pebble gray, chalk white, and matte black",
      summary: "large head, fluffy ears, round body, and hugging arms",
      parts: `* large rounded koala head\n* two oversized fuzzy geometric ears\n* large prominent oval black paper nose\n* sleepy closed eyelid slits\n* pudgy compact body\n* curved climbing limbs holding a paper branch`
    },
    { 
      name: "Baby T-Rex Dinosaur", 
      emoji: "🦖",
      colors: "forest green, pastel olive, and bone white",
      summary: "large jaw head, arched body, tiny arms, and heavy tail",
      parts: `* massive geometric predatory head\n* articulated open jaw with tiny paper teeth\n* arched serpentine neck\n* two comical tiny front claws\n* powerful bent hind legs with talons\n* long balancing counterweight tail`
    }
  ],
  Vehicles: [
    { 
      name: "Red Sports Car", 
      emoji: "🚗",
      colors: "vibrant glossy red, dark charcoal, and black",
      summary: "aerodynamic chassis, hood, wheels, and rear spoiler",
      parts: `* sleek aerodynamic front bumper\n* faceted hood and twin headlights\n* tinted cockpit windshield and roof\n* four polygonal wheels and paper tires\n* sculpted side intake panels\n* rear aerodynamic spoiler and diffuser`
    },
    { 
      name: "Vintage VW Safari Camper", 
      emoji: "🚙",
      colors: "retro teal, pastel cream, and silver",
      summary: "boxy cabin, roof rack, round headlights, and four wheels",
      parts: `* distinctive split front windshield\n* twin rounded geometric headlights\n* boxy retro passenger cabin\n* roof rack with miniature paper surfboards\n* side hinged doors with paper seams\n* four vintage hubcap wheels`
    },
    { 
      name: "Supersonic Jet Airplane", 
      emoji: "✈️",
      colors: "aviation white, navy blue, and warning orange",
      summary: "needle nose fuselage, swept delta wings, and tail fin",
      parts: `* sharp needle-point cockpit nose cone\n* faceted aerodynamic fuselage\n* two swept-back triangular delta wings\n* underwing paper jet engine nacelles\n* vertical stabilizing tail rudder\n* twin angled rear elevators`
    },
    { 
      name: "Apollo Moon Rocket", 
      emoji: "🚀",
      colors: "stark white, matte black, and metallic gold foil",
      summary: "multi-stage cylindrical booster, fins, and command module",
      parts: `* four aerodynamic base stabilizer fins\n* stage-one heavy booster cylinder\n* stage-two checkered interstage ring\n* command module service section\n* pointed aerodynamic lunar capsule nose cone\n* escape tower lattice spire`
    },
    { 
      name: "Classic Steam Train Engine", 
      emoji: "🚂",
      colors: "matte boiler black, forest green, and brass gold",
      summary: "cowcatcher, cylindrical boiler, driver cabin, and wheels",
      parts: `* front V-shaped cowcatcher grate\n* long cylindrical locomotive boiler\n* vertical smokestack and brass steam dome\n* enclosed driver cab with square windows\n* heavy spoked drive wheels with connecting rods\n* attached coal tender cart`
    },
    { 
      name: "Cyberpunk Racing Motorcycle", 
      emoji: "🏍️",
      colors: "neon magenta, dark titanium gray, and electric blue",
      summary: "angular fairing, handlebars, hubless wheels, and twin exhaust",
      parts: `* sharp geometric front headlight cowl\n* low clip-on aerodynamic handlebars\n* sculpted futuristic fuel tank\n* exposed geometric engine block\n* wide polygonal hubless wheels\n* high-mounted twin angled exhaust pipes`
    }
  ],
  Landmarks: [
    { 
      name: "Eiffel Tower Paris", 
      emoji: "🗼",
      colors: "warm bronze, architectural kraft brown, and dark charcoal",
      summary: "arched base pillars, lattice sections, platforms, and spire",
      parts: `* four sprawling arched base foundation legs\n* sweeping grand ground arches\n* first level viewing gallery platform\n* intricate diagonal lattice cross-beams\n* second level observation deck\n* soaring tapered tower spire and top beacon needle`
    },
    { 
      name: "Ancient Borobudur Stupa", 
      emoji: "🛕",
      colors: "volcanic stone gray, dark slate, and warm ochre",
      summary: "stepped square terraces, perforated stupas, and pinnacle dome",
      parts: `* wide square base platform with relief facets\n* multi-layered stepped concentric galleries\n* circular upper terraces with miniature perforated stupas\n* intricate polygonal lattice bell enclosures\n* grand central stupa dome\n* sacred crown pinnacle spire`
    },
    { 
      name: "Kyoto Japanese Pagoda", 
      emoji: "🏯",
      colors: "vermilion red, cedar wood brown, and dark slate roof gray",
      summary: "five tier upturned eaves, central pillar, and brass finial",
      parts: `* raised timber foundation deck\n* first tier temple hall with delicate paper lattice doors\n* five cascading upturned curved eaves\n* decorative bracket complexes under each roof\n* central hidden structural column\n* tall nine-ring brass finial spire on the summit`
    },
    { 
      name: "Medieval Fairytale Castle", 
      emoji: "🏰",
      colors: "sandstone beige, slate blue, and royal crimson flags",
      summary: "gatehouse, curtain walls, round turrets, and high keep",
      parts: `* fortified stone gatehouse with functional drawbridge\n* crenelated battlements and curtain wall walkway\n* four circular defensive corner towers\n* conical pointed turret roof caps\n* towering central royal keep\n* delicate paper banners flying from the peaks`
    },
    { 
      name: "Statue of Liberty", 
      emoji: "🗽",
      colors: "patina oxidized green, granite gray, and metallic gold",
      summary: "pedestal, draped robe figure, radiant crown, and torch",
      parts: `* star-shaped multi-tiered masonry pedestal\n* classical pedestal column base\n* faceted flowing classical paper robes\n* seven-ray radiant spiky crown\n* tablet held in left arm\n* raised right arm lifting the golden flame torch`
    }
  ],
  Miniatures: [
    { 
      name: "Retro Film Camera", 
      emoji: "📷",
      colors: "textured leatherette black, brushed silver, and lens glass blue",
      summary: "rectangular camera body, dials, viewfinder, and barrel lens",
      parts: `* rectangular two-tone camera body with textured grip\n* circular concentric accordion zoom lens barrel\n* front rangefinder glass window\n* top shutter release button and winding lever\n* knurled ISO and shutter speed dials\n* raised optical glass viewfinder prism`
    },
    { 
      name: "Cheeseburger with Sesame Bun", 
      emoji: "🍔",
      colors: "toasted golden-brown, grilled beef brown, cheddar yellow, and lettuce green",
      summary: "top sesame bun, melted cheese, patty, lettuce, and bottom bun",
      parts: `* rounded top bun dotted with tiny white paper sesame seeds\n* folded ruffled emerald lettuce leaves\n* geometric red tomato slices\n* melted yellow cheese square with drooping triangular corners\n* textured thick brown paper burger patty\n* flat supporting toasted bottom bun`
    },
    { 
      name: "Espresso Coffee Cup", 
      emoji: "☕",
      colors: "clean ceramic white, crema caramel brown, and espresso black",
      summary: "circular saucer, cylindrical cup, curved handle, and coffee surface",
      parts: `* wide gently sloping circular paper saucer\n* clean tapered cylindrical espresso cup body\n* delicate looped ear handle attached to the side\n* interior liquid surface with faceted golden crema foam swirls\n* miniature paper teaspoon resting beside the cup`
    },
    { 
      name: "Vintage Gaming Controller", 
      emoji: "🎮",
      colors: "retro light gray, charcoal black, red, and blue",
      summary: "ergonomic body grips, D-pad, action buttons, and cable",
      parts: `* contoured ergonomic twin-grip controller casing\n* raised plus-shaped tactile directional D-pad\n* four circular colorful primary face buttons\n* twin rubberized analog thumbsticks\n* left and right top shoulder bumpers\n* coiled retro paper connector cable`
    }
  ]
};

const INITIAL_30_DAYS = [
  // Days 1-10: Series 01 Animals
  { id: "pm-01", day: 1, series: "Animals", object: "Cat", emoji: "🐱", status: "Published", notes: "Channel Launch Video! Viral physical construction style." },
  { id: "pm-02", day: 2, series: "Animals", object: "Chubby Baby Panda", emoji: "🐼", status: "Audio / SFX", notes: "Use satisfying paper crease sound effects" },
  { id: "pm-03", day: 3, series: "Animals", object: "Shiba Inu Puppy", emoji: "🐶", status: "Rendering AI", notes: "Kling seed test with cream & orange paper" },
  { id: "pm-04", day: 4, series: "Animals", object: "Geometric Red Fox", emoji: "🦊", status: "Prompt Ready", notes: "Sharp geometric ears and bushy tail" },
  { id: "pm-05", day: 5, series: "Animals", object: "Fluffy White Rabbit", emoji: "🐰", status: "Prompt Ready", notes: "Pastel white cardstock + soft pink ears" },
  { id: "pm-06", day: 6, series: "Animals", object: "Emperor Penguin", emoji: "🐧", status: "Idea", notes: "Glossy black & yellow textured cardstock" },
  { id: "pm-07", day: 7, series: "Animals", object: "Baby T-Rex Dinosaur", emoji: "🦖", status: "Idea", notes: "Emerald green cardstock with mini sharp teeth" },
  { id: "pm-08", day: 8, series: "Animals", object: "Cute Tree Frog", emoji: "🐸", status: "Idea", notes: "Bright lime paper folds" },
  { id: "pm-09", day: 9, series: "Animals", object: "Majestic Low-Poly Lion", emoji: "🦁", status: "Idea", notes: "Multi-layered paper mane" },
  { id: "pm-10", day: 10, series: "Animals", object: "Sleepy Koala Bear", emoji: "🐨", status: "Idea", notes: "Soft grey cardstock with eucalyptus leaf" },

  // Days 11-18: Series 02 Vehicles
  { id: "pm-11", day: 11, series: "Vehicles", object: "Red Sports Car", emoji: "🚗", status: "Idea", notes: "Sharp aerodynamic folding lines" },
  { id: "pm-12", day: 12, series: "Vehicles", object: "Vintage VW Safari Camper", emoji: "🚙", status: "Idea", notes: "Retro pastel blue & cream roof rack" },
  { id: "pm-13", day: 13, series: "Vehicles", object: "Supersonic Jet Airplane", emoji: "✈️", status: "Idea", notes: "Folded wings expanding out in timelapse" },
  { id: "pm-14", day: 14, series: "Vehicles", object: "Apollo Moon Rocket", emoji: "🚀", status: "Idea", notes: "Multi-stage paper cylinder locks" },
  { id: "pm-15", day: 15, series: "Vehicles", object: "Classic Steam Train Engine", emoji: "🚂", status: "Idea", notes: "Matte black cardstock with golden paper trim" },
  { id: "pm-16", day: 16, series: "Vehicles", object: "Cyberpunk Racing Motorcycle", emoji: "🏍️", status: "Idea", notes: "Neon accents + dark grey paper chassis" },

  // Days 17-23: Series 03 Landmarks
  { id: "pm-17", day: 17, series: "Landmarks", object: "Eiffel Tower Paris", emoji: "🗼", status: "Idea", notes: "Intricate laser-cut style paper lattice" },
  { id: "pm-18", day: 18, series: "Landmarks", object: "Ancient Borobudur Stupa", emoji: "🛕", status: "Idea", notes: "Layered stepped stone paper relief" },
  { id: "pm-19", day: 19, series: "Landmarks", object: "Kyoto Japanese Pagoda", emoji: "🏯", status: "Idea", notes: "Multi-tier upturned paper roofs" },
  { id: "pm-20", day: 20, series: "Landmarks", object: "Medieval Fairytale Castle", emoji: "🏰", status: "Idea", notes: "Turrets and drawbridge folding" },
  { id: "pm-21", day: 21, series: "Landmarks", object: "Statue of Liberty", emoji: "🗽", status: "Idea", notes: "Oxidized green paper folds" },

  // Days 22-26: Series 04 Miniatures
  { id: "pm-22", day: 22, series: "Miniatures", object: "Retro Film Camera", emoji: "📷", status: "Idea", notes: "Extending lens accordion fold" },
  { id: "pm-23", day: 23, series: "Miniatures", object: "Cheeseburger with Sesame Bun", emoji: "🍔", status: "Idea", notes: "Layered paper patties, lettuce & cheese" },
  { id: "pm-24", day: 24, series: "Miniatures", object: "Espresso Coffee Cup", emoji: "☕", status: "Idea", notes: "Mini saucer and handle fold" },
  { id: "pm-25", day: 25, series: "Miniatures", object: "Vintage Gaming Controller", emoji: "🎮", status: "Idea", notes: "Paper D-pad and colorful face buttons" },
  { id: "pm-26", day: 26, series: "Animals", object: "Cute Chameleon", emoji: "🦎", status: "Idea", notes: "Color-shifting paper facets" },
  { id: "pm-27", day: 27, series: "Animals", object: "Origami Hummingbird", emoji: "🐦", status: "Idea", notes: "Delicate paper wings in motion" },
  { id: "pm-28", day: 28, series: "Vehicles", object: "Sailing Yacht Boat", emoji: "⛵", status: "Idea", notes: "Crisp white origami sails" },
  { id: "pm-29", day: 29, series: "Landmarks", object: "Colosseum Rome", emoji: "🏛️", status: "Idea", notes: "Circular arcade arches" },
  { id: "pm-30", day: 30, series: "Landmarks", object: "Taj Mahal Palace", emoji: "🕌", status: "Idea", notes: "Pure white textured paper dome" }
];
