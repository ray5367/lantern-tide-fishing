// 60 species: 12 families x 5 tiers. Every scope number in the game is
// counted from tables like this one, never typed twice.
export const FAMILIES = [
  { name: "Ember Koi",     hue: 24,  base: 9,  shape: "round",  depth: 5 },
  { name: "Glass Pike",    hue: 190, base: 12, shape: "long",   depth: 15 },
  { name: "Velvet Eel",    hue: 275, base: 14, shape: "eel",    depth: 25 },
  { name: "Brass Perch",   hue: 45,  base: 8,  shape: "round",  depth: 8 },
  { name: "Moon Carp",     hue: 220, base: 11, shape: "round",  depth: 12 },
  { name: "Thorn Catfish", hue: 130, base: 16, shape: "wide",   depth: 30 },
  { name: "Silk Trout",    hue: 330, base: 10, shape: "long",   depth: 10 },
  { name: "Onyx Bass",     hue: 255, base: 18, shape: "wide",   depth: 35 },
  { name: "Coral Dace",    hue: 4,   base: 7,  shape: "small",  depth: 5 },
  { name: "Storm Haddock", hue: 205, base: 20, shape: "long",   depth: 45 },
  { name: "Lantern Cod",   hue: 52,  base: 24, shape: "wide",   depth: 55 },
  { name: "Abyss Ray",     hue: 285, base: 32, shape: "ray",    depth: 70 },
];
export const TIERS = [
  { name: "Pale",    priceMul: 1,  fight: 0.7, rarity: 1 },
  { name: "Bright",  priceMul: 2,  fight: 1.0, rarity: 2 },
  { name: "Gilded",  priceMul: 4,  fight: 1.4, rarity: 3 },
  { name: "Royal",   priceMul: 8,  fight: 1.9, rarity: 4 },
  { name: "Abyssal", priceMul: 16, fight: 2.6, rarity: 5 },
];
export const FISH = [];
for (let f = 0; f < FAMILIES.length; f++) {
  for (let t = 0; t < TIERS.length; t++) {
    const fam = FAMILIES[f], tier = TIERS[t];
    FISH.push({
      id: f * 5 + t, family: f, tier: t,
      name: `${tier.name} ${fam.name}`,
      price: Math.max(2, Math.round(fam.base * tier.priceMul / 4)),
      depth: fam.depth + t * 6,
      fight: tier.fight * (0.8 + fam.base / 40),
      hue: (fam.hue + t * 9) % 360, shape: fam.shape,
      kg: +(0.3 + t * 0.9 + fam.base / 18).toFixed(1),
    });
  }
}
export const depthMultiplier = (metres) => Math.pow(2, Math.floor(metres / 10));
