// 24 lures and 12 rods, bought in the day ledger shop.
const LURE_KINDS = ["Moth", "Beetle", "Minnow", "Spoon"];
const LURE_COLOURS = ["Amber", "Jade", "Violet", "Ember", "Pearl", "Onyx"];
export const LURES = [];
for (let c = 0; c < LURE_COLOURS.length; c++) {
  for (let k = 0; k < LURE_KINDS.length; k++) {
    const tierBoost = k; // spoon pulls the rarest tiers
    LURES.push({
      id: c * 4 + k,
      name: `${LURE_COLOURS[c]} ${LURE_KINDS[k]}`,
      family: (c * 2 + k) % 12,
      tierBoost, price: 20 + c * 15 + k * 30, hue: (c * 57 + k * 23) % 360,
    });
  }
}
const ROD_NAMES = ["Reed Wand", "Pier Rod", "Kelp Cane", "Arch Pole", "Shelf Rod",
  "Glass Rod", "Ember Rod", "Gate Rod", "Lantern Rod", "Storm Rod", "Moon Rod", "Abyss Rod"];
export const RODS = ROD_NAMES.map((name, i) => ({
  id: i, name,
  maxDepth: 10 + i * 7,               // Abyss Rod reaches 87 m
  tensionGrace: 0.55 + i * 0.16,      // seconds of over-tension before the snap
  price: i === 0 ? 0 : 60 * i * i,
}));
