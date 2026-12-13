// Day close: the ledger breaks the day down by coin source, grades it,
// counts medals, and the shop sells the next rod and lure.
import { MEDALS } from "../content/ordersAndMedals.js";
import { LURES, RODS } from "../content/tackleTable.js";
import { remember } from "../memory/lakeMemory.js";
import { toast } from "./castAndReel.js";
import { sfx } from "../audio/synthEngine.js";

export function medalsWon(g) {
  const stats = { ...g.mem, speciesSeen: g.mem.species.size,
    tackleOwned: g.ownedRods.size + g.ownedLures.size };
  return MEDALS.filter((m) => (stats[m.stat] || 0) >= m.mark);
}
export function closeDay(g) {
  const byWater = {}, byTier = [0, 0, 0, 0, 0];
  for (const c of g.dayCatch) {
    byWater[c.water] = (byWater[c.water] || 0) + c.price;
    byTier[c.fish.tier] += c.price;
  }
  const orderCoin = g.dayCoins - g.dayCatch.reduce((a, c) => a + c.price, 0);
  const grade = g.dayCoins >= 2600 ? "S" : g.dayCoins >= 1500 ? "A"
    : g.dayCoins >= 800 ? "B" : g.dayCoins >= 300 ? "C" : "D";
  if (grade === "S") g.mem.sGrades++;
  g.mem.days++;
  g.highScore = Math.max(g.highScore, g.dayCoins);
  g.ledger = { day: g.day, coins: g.dayCoins, caught: g.dayCatch.length,
    byWater, byTier, orderCoin, grade, medals: medalsWon(g).length };
  remember(g.mem, `DAY ${g.day} CLOSED · ${g.dayCoins} COIN · GRADE ${grade}`);
  g.screen = "ledger";
}
export function nextDay(g) {
  g.day++; g.hour = 6; g.minute = 0; g.energy = g.maxEnergy;
  g.dayCoins = 0; g.dayCatch = []; g.streak = 0; g.phase = "idle";
  g.fight = null; g.bobber = null; g.screen = "play";
  toast(g, `DAY ${g.day} · THE LAKE IS AWAKE`);
}
export function shopItems(g) {
  const items = [];
  for (const r of RODS) if (!g.ownedRods.has(r.id))
    items.push({ kind: "rod", id: r.id, name: r.name, price: r.price,
      detail: `reaches ${r.maxDepth} m · grace ${r.tensionGrace.toFixed(2)} s` });
  for (const l of LURES) if (!g.ownedLures.has(l.id))
    items.push({ kind: "lure", id: l.id, name: l.name, price: l.price,
      detail: `rarity pull +${l.tierBoost}` });
  return items.sort((a, b) => a.price - b.price).slice(0, 6);
}
export function buyItem(g, item) {
  if (!item || g.coins < item.price) { sfx.denied(); toast(g, "NOT ENOUGH COIN"); return; }
  g.coins -= item.price;
  if (item.kind === "rod") { g.ownedRods.add(item.id); g.rod = item.id; }
  else { g.ownedLures.add(item.id); g.lure = item.id; }
  toast(g, `BOUGHT ${item.name.toUpperCase()} · EQUIPPED`);
  sfx.buy();
}
