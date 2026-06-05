export type Immunity = "fire" | "cold" | "lightning" | "poison" | "physical";

export interface TerrorZone {
  id: string;
  zoneIds: number[];
  name: string;
  act: 1 | 2 | 3 | 4 | 5;
  areas: string[];
  tier: "S" | "A" | "B" | "C" | "D";
  score: number; // 0-100
  ratings: {
    density: number;       // 1-5
    bosses: number;        // 1-5
    layout: number;        // 1-5 (5 = simple/linear)
    runePotential: number; // 1-5
    mfPotential: number;   // 1-5
  };
  immunities: Immunity[];
  notes: string;
}

function score(d: number, b: number, l: number, r: number, m: number): number {
  return Math.round((d * 30 + b * 25 + l * 20 + r * 15 + m * 10) / 5);
}

function tier(s: number): TerrorZone["tier"] {
  if (s >= 80) return "S";
  if (s >= 65) return "A";
  if (s >= 50) return "B";
  if (s >= 35) return "C";
  return "D";
}

function zone(
  id: string,
  zoneIds: number[],
  name: string,
  act: TerrorZone["act"],
  areas: string[],
  d: number, b: number, l: number, r: number, m: number,
  imm: Immunity[],
  notes: string,
): TerrorZone {
  const s = score(d, b, l, r, m);
  return { id, zoneIds, name, act, areas, tier: tier(s), score: s, ratings: { density: d, bosses: b, layout: l, runePotential: r, mfPotential: m }, immunities: imm, notes };
}

export const TERROR_ZONES: TerrorZone[] = [
  // ── Act 1 ──────────────────────────────────────────────────────────────────
  zone("blood-moor",       [2],   "Blood Moor & Den of Evil",            1, ["Blood Moor", "Den of Evil"],                                                    1,1,5,1,1, ["fire"],                     "Opening area. Extremely sparse. Nothing to farm here."),
  zone("cold-plains",      [3],   "Cold Plains & The Cave",              1, ["Cold Plains", "The Cave Lvl 1-2"],                                               2,2,4,1,2, ["fire"],                     "Low level area. Cave has some density but low mlvl."),
  zone("stony-field",      [4],   "Stony Field",                         1, ["Stony Field"],                                                                   2,2,4,1,2, ["fire"],                     "Tristram portal is here. Not dense enough to be efficient."),
  zone("dark-wood",        [5],   "Dark Wood & Underground Passage",     1, ["Dark Wood", "Underground Passage Lvl 1-2"],                                      2,2,3,1,2, ["fire"],                     "Winding path. Low density and awkward layout."),
  zone("black-marsh",      [6],   "Black Marsh & The Hole",              1, ["Black Marsh", "The Hole Lvl 1-2"],                                               2,2,3,1,2, ["fire"],                     "Sparse outdoor zone. The Hole has a few packs."),
  zone("burial-grounds",   [17],  "Burial Grounds & Crypts",             1, ["Burial Grounds", "The Crypt", "The Mausoleum"],                                  2,3,4,1,2, ["fire"],                     "Bloodraven is here. Mausoleum has decent undead density."),
  zone("forgotten-tower",  [20],  "Forgotten Tower",                     1, ["Forgotten Tower Lvl 1-5"],                                                       3,4,3,5,3, ["fire"],                     "Countess drops high runes. Best rune-farming TZ in Act 1."),
  zone("jail",             [28],  "Jail & Barracks",                     1, ["Jail Lvl 1-3", "Barracks"],                                                      3,3,3,2,3, ["fire"],                     "Decent density. Loops back on itself — can be slow."),
  zone("catacombs",        [33],  "Cathedral & Catacombs",               1, ["Cathedral", "Catacombs Lvl 1-4"],                                                4,3,3,2,4, ["fire"],                     "Dense undead. Andariel is nearby for a bonus kill."),
  zone("tristram",         [38],  "Tristram",                            1, ["Tristram"],                                                                      2,2,5,1,2, ["fire"],                     "Griswold and some trash. Fast to clear but thin."),
  zone("cow-level",        [39],  "Secret Cow Level",                    1, ["Secret Cow Level"],                                                              5,3,5,2,4, ["cold"],                     "Wall-to-wall Cows, linear layout, fast XP. Great density."),
  zone("pit",              [12],  "The Pit",                             1, ["Tamoe Highland", "The Pit Lvl 1-2"],                                             4,4,4,2,5, ["fire", "lightning"],         "Classic MF spot. Dense champion packs, excellent item level."),

  // ── Act 2 ──────────────────────────────────────────────────────────────────
  zone("rocky-waste",      [41],  "Rocky Waste & Stony Tomb",            2, ["Rocky Waste", "Stony Tomb Lvl 1-2"],                                             2,2,3,1,2, ["fire", "lightning"],         "Early Act 2 area. Skeletons and scarabs but very low density."),
  zone("dry-hills",        [42],  "Dry Hills & Halls of the Dead",       2, ["Dry Hills", "Halls of the Dead Lvl 1-3"],                                        2,3,3,2,2, ["fire", "lightning"],         "Halls of the Dead has moderate density. Radament is here."),
  zone("far-oasis",        [43],  "Far Oasis & Maggot Lair",             2, ["Far Oasis", "Maggot Lair Lvl 1-3"],                                              2,2,1,1,2, ["lightning"],                 "Maggot Lair is one of the worst layouts in the game. Skip."),
  zone("lost-city",        [44],  "Lost City & Valley of Snakes",        2, ["Lost City", "Valley of Snakes", "Claw Viper Temple Lvl 1-2"],                    3,3,3,2,3, ["fire", "lightning"],         "Snakes and skeletons. Claw Viper Temple has some density."),
  zone("sewers",           [47],  "Lut Gholein Sewers",                  2, ["Lut Gholein Sewers Lvl 1-3"],                                                    3,3,3,2,3, ["fire"],                     "Decent indoor density. Radament can appear. Linear enough."),
  zone("ancient-tunnels",  [65],  "Ancient Tunnels",                     2, ["Ancient Tunnels"],                                                               5,3,4,2,5, ["fire"],                     "No cold immunes — sorceress paradise. Huge density, great layout."),
  zone("tal-rashas",       [66],  "Tal Rasha's Tombs",                   2, ["Canyon of the Magi", "Tal Rasha's Tombs"],                                       4,4,3,3,4, ["fire"],                     "Many tombs, many boss packs. Consistently good drops."),
  zone("arcane",           [74],  "Arcane Sanctuary",                    2, ["Arcane Sanctuary"],                                                              3,3,5,3,4, ["physical", "lightning"],     "Ghosts & Specters are physical immune — avoid melee/minions."),

  // ── Act 3 ──────────────────────────────────────────────────────────────────
  zone("spider-forest",    [76],  "Spider Forest & Spider Cavern",       3, ["Spider Forest", "Spider Cavern", "Arachnid Lair"],                               3,2,2,2,3, ["fire", "poison"],            "Winding jungle paths, low density. Cavern has some spiders."),
  zone("great-marsh",      [77],  "Great Marsh",                         3, ["Great Marsh"],                                                                   1,1,2,1,1, ["poison"],                    "Terrible zone. Slow movement, almost no density. Worst TZ."),
  zone("flayer-jungle",    [78],  "Flayer Jungle & Dungeon",             3, ["Flayer Jungle", "Flayer Dungeon Lvl 1-3", "Swampy Pit Lvl 1-3"],                4,3,2,2,3, ["fire", "lightning"],         "High density Flayers but terrible winding layout."),
  zone("kurast-bazaar",    [80],  "Kurast Bazaar & Temples",             3, ["Kurast Bazaar", "Kurast Sewers Lvl 1-2", "Ruined Temple", "Disused Fane"],       3,3,3,2,3, ["fire", "poison"],            "Moderate density. Sewers have some tight corridors."),
  zone("travincal",        [83],  "Travincal",                           3, ["Travincal"],                                                                     3,5,5,4,4, ["fire", "cold", "lightning"], "Council members drop runes and high-end items. Compact and fast."),
  zone("durance",          [100], "Durance of Hate",                     3, ["Durance of Hate Lvl 1-3"],                                                       4,4,3,3,5, ["fire", "cold", "lightning"], "Dense council + Mephisto nearby. One of the best zones."),

  // ── Act 4 ──────────────────────────────────────────────────────────────────
  zone("outer-steppes",    [104], "Outer Steppes & Plains of Despair",   4, ["Outer Steppes", "Plains of Despair"],                                            2,2,3,1,2, ["fire", "lightning"],         "Sparse outdoor zones. Not worth dedicated runs."),
  zone("river-of-flame",   [106], "City of the Damned & River of Flame", 4, ["City of the Damned", "River of Flame"],                                          3,3,3,3,3, ["fire", "lightning"],         "Decent density. Good warmup for CS but not efficient alone."),
  zone("chaos",            [108], "Chaos Sanctuary",                     4, ["Chaos Sanctuary"],                                                               5,5,3,3,5, ["fire", "lightning"],         "Highest density in Act 4. Finger mages, seal bosses, Diablo."),

  // ── Act 5 ──────────────────────────────────────────────────────────────────
  zone("bloody-foothills", [110], "Bloody Foothills & Frigid Highlands", 5, ["Bloody Foothills", "Frigid Highlands", "Abaddon"],                               3,3,3,2,3, ["cold", "lightning"],         "Outdoor Act 5 zones. Moderate density, nothing exceptional."),
  zone("arreat-plateau",   [112], "Arreat Plateau",                      5, ["Arreat Plateau", "Pit of Acheron"],                                              4,3,4,2,3, ["cold", "lightning"],         "Fairly dense barbarian monsters. Compact area."),
  zone("crystalline",      [113], "Crystalline Passage & Frozen River",  5, ["Crystalline Passage", "Frozen River"],                                           3,3,3,3,3, ["fire", "cold"],              "Ice caves. Moderate density. Frozenstein unique is here."),
  zone("glacial-trail",    [115], "Glacial Trail & Drifter Cavern",      5, ["Glacial Trail", "Drifter Cavern"],                                               3,3,3,3,3, ["fire", "cold"],              "Similar to Crystalline. Decent density, slower layout."),
  zone("ancients-way",     [118], "Ancient's Way & Icy Cellar",          5, ["Ancient's Way", "Icy Cellar"],                                                   3,3,3,3,3, ["fire", "cold"],              "Snowy outdoor zones. Nothing remarkable."),
  zone("nihlathak",        [121], "Nihlathak's Temple & Halls",          5, ["Nihlathak's Temple", "Halls of Anguish", "Halls of Pain", "Halls of Vaunt"],     5,4,4,3,4, ["fire", "lightning"],         "Incredibly dense Halls. Nihlathak boss. Gloams are lightning immune."),
  zone("worldstone",       [128], "Worldstone Keep & Throne",            5, ["Worldstone Keep Lvl 1-3", "Throne of Destruction", "Worldstone Chamber"],        5,5,4,4,5, ["cold", "lightning"],         "Best zone in the game. Max density, Baal nearby."),
];

// Lookup by d2emu zone ID
const ID_INDEX = new Map<number, TerrorZone>();
for (const tz of TERROR_ZONES) {
  for (const id of tz.zoneIds) {
    ID_INDEX.set(id, tz);
  }
}

export function findZoneById(id: number): TerrorZone | undefined {
  return ID_INDEX.get(id);
}

function normalizeAreaName(s: string): string {
  return s.toLowerCase()
    .replace(/\blevel\s*\d+\b/g, "")
    .replace(/\blvl\s*[\d-]+\b/g, "")
    .replace(/\bthe\b/g, "")
    .replace(/[^a-z]/g, "");
}

const AREA_NAME_INDEX = new Map<string, TerrorZone>();
for (const tz of TERROR_ZONES) {
  AREA_NAME_INDEX.set(normalizeAreaName(tz.name), tz);
  for (const area of tz.areas) {
    AREA_NAME_INDEX.set(normalizeAreaName(area), tz);
  }
}

export function findZoneByAreaName(name: string): TerrorZone | undefined {
  const key = normalizeAreaName(name);
  if (AREA_NAME_INDEX.has(key)) return AREA_NAME_INDEX.get(key);

  for (const [k, tz] of AREA_NAME_INDEX) {
    const shorter = key.length < k.length ? key : k;
    const longer  = key.length < k.length ? k   : key;
    if (shorter.length >= 4 && longer.startsWith(shorter)) return tz;
  }

  return undefined;
}
