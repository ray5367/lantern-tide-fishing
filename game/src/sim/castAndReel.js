// Cast, bite, hook and the reel-fight. Tension lives in a green zone:
// hold to reel (tension climbs, fish nears), release to breathe (tension
// falls, fish pulls away). Over-tension past the rod's grace snaps the line.
import { FISH } from "../content/fishTable.js";
import { ORDERS } from "../content/ordersAndMedals.js";
import { water, weather, rod, lure, priceOf, advanceTime } from "./gameState.js";
import { remember } from "../memory/lakeMemory.js";
import { sfx } from "../audio/synthEngine.js";

export function pickFish(g) {
  const w = water(g), lu = lure(g);
  const pool = FISH.filter((f) => Math.abs(f.depth - w.depth) <= 26);
  const weights = pool.map((f) => {
    let wt = Math.pow(0.42, f.tier) * (1.6 - Math.abs(f.depth - w.depth) / 40);
    if (f.family === lu.family) wt *= 2.6;
    if (f.tier <= lu.tierBoost) wt *= 1.5;
    if (g.weather === 6 && f.tier >= 3) wt *= 1.8; // moonlit stirs abyssal tiers
    return Math.max(wt, 0.001);
  });
  let roll = g.rng() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < pool.length; i++) { roll -= weights[i]; if (roll <= 0) return pool[i]; }
  return pool[pool.length - 1];
}
export function startCast(g) {
  if (g.phase !== "idle" || g.energy <= 0) return;
  g.phase = "aim"; g.power = 0; g.powerDir = 1;
}
export function releaseCast(g) {
  if (g.phase !== "aim") return;
  g.phase = "waiting";
  g.energy--; g.mem.casts++;
  const dist = 0.25 + g.power * 0.7;
  g.bobber = { x: 300 + dist * 430, y: 356 + dist * 60, dist };
  g.biteIn = (1.6 + g.rng() * 3.4) / weather(g).bite;
  g.hookWindow = 0;
  advanceTime(g, 12);
  sfx.cast(); setTimeout(() => sfx.splash(), 260);
}
export function hook(g) {
  if (g.phase !== "bite") return;
  const fish = pickFish(g);
  g.phase = "fight";
  g.fight = {
    fish, tension: 0.45, distance: 26 + fish.tier * 7, stamina: 1,
    overT: 0, surge: 0, surgeIn: 1.2, t: 0,
  };
  sfx.bite();
}
export function updateFight(g, dt, holding) {
  const f = g.fight; if (!f) return;
  f.t += dt;
  f.surgeIn -= dt;
  if (f.surgeIn <= 0) { f.surge = 0.7 + g.rng() * 0.9; f.surgeIn = 1.4 + g.rng() * 1.8; }
  f.surge = Math.max(0, f.surge - dt * 0.8);
  const pull = f.fish.fight * (0.55 + f.surge);
  if (holding) {
    f.tension += dt * (0.34 + pull * 0.16);
    const inGreen = f.tension > 0.32 && f.tension < 0.78;
    f.distance -= dt * (inGreen ? 7.5 : 3.2);
    if (inGreen) f.stamina -= dt * 0.16;
    if (Math.random() < dt * 6) sfx.reel();
  } else {
    f.tension -= dt * 0.5;
    f.distance += dt * pull * 2.4;
  }
  f.tension = Math.max(0, Math.min(1.15, f.tension));
  if (f.tension > 0.92) {
    f.overT += dt;
    if (f.overT > rod(g).tensionGrace) return snapLine(g);
  } else f.overT = Math.max(0, f.overT - dt * 2);
  if (f.distance > 60) return escapeFish(g, "IT RAN THE LINE OUT");
  if (f.distance <= 0 || f.stamina <= 0) return landFish(g);
}
function snapLine(g) {
  const over = (g.fight.overT - rod(g).tensionGrace + 0.4).toFixed(1);
  g.lastFail = `LINE SNAPPED · ${over} S OVER TENSION · ${g.fight.fish.name.toUpperCase()} GONE`;
  g.mem.snaps++; g.streak = 0; g.fight = null; g.phase = "idle"; g.bobber = null;
  remember(g.mem, g.lastFail);
  toast(g, g.lastFail); sfx.snap();
}
function escapeFish(g, why) {
  g.lastFail = `${why} · ${g.fight.fish.name.toUpperCase()} ESCAPED`;
  g.streak = 0; g.fight = null; g.phase = "idle"; g.bobber = null;
  toast(g, g.lastFail); sfx.snap();
}
function landFish(g) {
  const fish = g.fight.fish;
  const price = priceOf(g, fish);
  g.coins += price; g.dayCoins += price; g.streak++;
  g.mem.catches++; g.mem.fightsWon++; g.mem.coins += price;
  g.mem.bestStreak = Math.max(g.mem.bestStreak, g.streak);
  g.mem.deepest = Math.max(g.mem.deepest, water(g).depth);
  g.mem.heaviestKg = Math.max(g.mem.heaviestKg, fish.kg);
  g.mem.species.add(fish.id);
  g.dayCatch.push({ fish, price, water: water(g).name });
  g.lastCatch = { fish, price };
  remember(g.mem, `LANDED ${fish.name.toUpperCase()} · +${price} COIN`);
  checkOrders(g, fish);
  g.fight = null; g.phase = "caught"; g.caughtT = 0; g.bobber = null;
  sfx.catch(fish.tier); sfx.coin();
}
function checkOrders(g, fish) {
  for (const id of [...g.orders]) {
    const o = ORDERS[id];
    if (o.family === fish.family && fish.tier >= o.tier) {
      g.orderProgress[id] = (g.orderProgress[id] || 0) + 1;
      if (g.orderProgress[id] >= o.want) {
        g.coins += o.reward; g.dayCoins += o.reward;
        g.mem.ordersDone++; g.ordersDoneSet.add(id);
        remember(g.mem, `ORDER FILLED FOR ${o.buyer.toUpperCase()} · +${o.reward}`);
        toast(g, `ORDER FILLED · ${o.buyer} pays ${o.reward} coin`);
        g.orders = g.orders.filter((x) => x !== id);
        let next = Math.floor(g.rng() * ORDERS.length);
        while (g.ordersDoneSet.has(next) || g.orders.includes(next)) next = (next + 1) % ORDERS.length;
        g.orders.push(next);
      }
    }
  }
}
export function toast(g, text) { g.toast = text; g.toastT = 3.2; }
export function updateWaiting(g, dt) {
  if (g.phase === "aim") {
    g.power += dt * 0.9 * g.powerDir;
    if (g.power > 1) { g.power = 1; g.powerDir = -1; }
    if (g.power < 0) { g.power = 0; g.powerDir = 1; }
  } else if (g.phase === "waiting") {
    g.biteIn -= dt;
    if (g.biteIn <= 0) { g.phase = "bite"; g.hookWindow = 0.85; sfx.bite(); }
  } else if (g.phase === "bite") {
    g.hookWindow -= dt;
    if (g.hookWindow <= 0) {
      g.lastFail = "TOO SLOW · THE BITE PASSED IN 0.9 S";
      g.streak = 0; g.phase = "idle"; g.bobber = null; toast(g, g.lastFail);
    }
  } else if (g.phase === "caught") {
    g.caughtT += dt;
    if (g.caughtT > 2.6) { g.phase = "idle"; }
  }
}
