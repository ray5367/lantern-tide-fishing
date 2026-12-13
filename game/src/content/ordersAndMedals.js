// 36 market orders and 48 medals (12 deeds x 4 grades).
import { FAMILIES, TIERS } from "./fishTable.js";
const BUYERS = ["Innkeeper Sari", "Chef Bram", "Widow Laksmi", "Captain Rudi",
  "Alchemist Dewi", "Ferryman Joko", "Jeweller Ani", "Bard Tono", "Healer Maya"];
export const ORDERS = [];
for (let i = 0; i < 36; i++) {
  const family = i % 12, tier = Math.floor(i / 12) + (i % 2);
  ORDERS.push({
    id: i, buyer: BUYERS[i % BUYERS.length], family, tier: Math.min(4, tier),
    want: 1 + (i % 3),
    reward: Math.round(FAMILIES[family].base * TIERS[Math.min(4, tier)].priceMul * (2.2 + (i % 3))),
    label: `${1 + (i % 3)}x ${TIERS[Math.min(4, tier)].name} ${FAMILIES[family].name}`,
  });
}
const DEEDS = [
  ["First Light", "catches", [1, 10, 50, 200]],
  ["Deep Diver", "deepest", [20, 40, 65, 80]],
  ["Coin Keeper", "coins", [200, 1000, 5000, 20000]],
  ["Streak Flame", "bestStreak", [3, 6, 10, 16]],
  ["Order Hand", "ordersDone", [1, 5, 15, 36]],
  ["Species Sage", "speciesSeen", [6, 20, 40, 60]],
  ["Heavy Haul", "heaviestKg", [2, 5, 9, 14]],
  ["Night Fisher", "days", [1, 3, 7, 14]],
  ["Line Survivor", "fightsWon", [5, 25, 80, 200]],
  ["Snap Lesson", "snaps", [1, 5, 12, 25]],
  ["Tackle Rich", "tackleOwned", [3, 8, 18, 36]],
  ["Grade Hunter", "sGrades", [1, 2, 4, 8]],
];
const GRADES = ["Bronze", "Silver", "Gold", "Lantern"];
export const MEDALS = [];
for (const [name, stat, marks] of DEEDS) {
  marks.forEach((mark, g) => MEDALS.push({
    name: `${GRADES[g]} ${name}`, stat, mark,
    label: `${name} ${mark}`,
  }));
}
