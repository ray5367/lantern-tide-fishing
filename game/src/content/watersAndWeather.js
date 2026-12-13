// 8 waters (depth zones) and 8 weathers. Deeper water doubles the price
// every 10 m: that is the ONE RULE, and it is priced from this table.
export const WATERS = [
  { name: "Reed Shallows",  depth: 5,  sky: ["#0b3b4a", "#14606e"], glow: "#ffd98a" },
  { name: "Lantern Pier",   depth: 10, sky: ["#0a3448", "#12566b"], glow: "#ffc46b" },
  { name: "Kelp Steps",     depth: 20, sky: ["#082e44", "#0f4c66"], glow: "#ffb84d" },
  { name: "Sunken Arch",    depth: 30, sky: ["#072840", "#0d4260"], glow: "#ffa63d" },
  { name: "Midnight Shelf", depth: 40, sky: ["#06223c", "#0b3858"], glow: "#ff9a2e" },
  { name: "Glass Trench",   depth: 50, sky: ["#051c36", "#093050"], glow: "#ff8f24" },
  { name: "Ember Deep",     depth: 65, sky: ["#041630", "#072848"], glow: "#ff831c" },
  { name: "Abyss Gate",     depth: 80, sky: ["#031126", "#05203e"], glow: "#ff7414" },
];
export const WEATHERS = [
  { name: "Glass Calm", bite: 1.0, price: 1.0, note: "mirror water, honest fish" },
  { name: "Clear Dusk", bite: 1.1, price: 1.0, note: "lanterns carry far" },
  { name: "Soft Breeze", bite: 1.2, price: 1.05, note: "ripples hide the line" },
  { name: "Fine Drizzle", bite: 1.35, price: 1.1, note: "fish rise to the rain" },
  { name: "Low Fog", bite: 0.9, price: 1.2, note: "rare shapes in the mist" },
  { name: "Golden Hour", bite: 1.15, price: 1.25, note: "market pays for gold" },
  { name: "Moonlit", bite: 1.05, price: 1.3, note: "abyssal tiers stir" },
  { name: "Storm Edge", bite: 1.5, price: 1.4, note: "big fish, snapping lines" },
];
