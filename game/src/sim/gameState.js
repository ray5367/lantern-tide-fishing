// One state object for the whole game; screens read it, sim writes it.
import { FISH, depthMultiplier } from "../content/fishTable.js";
import { WATERS, WEATHERS } from "../content/watersAndWeather.js";
import { LURES, RODS } from "../content/tackleTable.js";
import { ORDERS, MEDALS } from "../content/ordersAndMedals.js";
import { newMemory } from "../memory/lakeMemory.js";

export const RULE = "DEEPER WATER, RARER FISH — EVERY 10 M DOWN DOUBLES THE PRICE";
export const SCOPE = () => `${FISH.length} FISH · ${WATERS.length} WATERS · ${LURES.length} LURES · ` +
  `${RODS.length} RODS · ${ORDERS.length} ORDERS · ${MEDALS.length} MEDALS · ${WEATHERS.length} WEATHERS`;
export const TITLE = () => `LANTERN TIDE — ${FISH.length} fish · ${WATERS.length} waters · ` +
  `${LURES.length} lures · ${RODS.length} rods · ${ORDERS.length} orders · ${MEDALS.length} medals`;

export function newGame(seed = 1) {
  let s = seed >>> 0 || 1;
  const rng = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  return {
    rng, screen: "title", phase: "idle", t: 0,
    day: 1, hour: 6, minute: 0, energy: 20, maxEnergy: 20,
    coins: 120, dayCoins: 0, dayCatch: [], streak: 0,
    water: 0, weather: 0, stormInMin: 95,
    rod: 0, lure: 0, ownedRods: new Set([0]), ownedLures: new Set([0]),
    orders: [0, 5, 11], orderProgress: {}, ordersDoneSet: new Set(),
    power: 0, powerDir: 1, bobber: null, biteIn: 0, hookWindow: 0,
    fight: null, lastCatch: null, lastFail: null, toast: "", toastT: 0,
    ledger: null, shopCursor: 0, codexCursor: 0, highScore: 0,
    mem: newMemory(), paused: false,
  };
}
export const water = (g) => WATERS[g.water];
export const weather = (g) => WEATHERS[g.weather];
export const rod = (g) => RODS[g.rod];
export const lure = (g) => LURES[g.lure];
export function priceOf(g, fish) {
  const depthMul = depthMultiplier(water(g).depth);
  const streakMul = 1 + Math.min(g.streak, 8) * 0.125;
  return Math.round(fish.price * depthMul * weather(g).price * streakMul);
}
export function formulaLine(g, fish) {
  const d = depthMultiplier(water(g).depth);
  const st = (1 + Math.min(g.streak, 8) * 0.125).toFixed(2).replace(/0$/, "");
  if (!fish) return `PRICE = BASE x DEPTH x${d} x WEATHER x${weather(g).price} x STREAK x${st}`;
  return `PRICE = BASE ${fish.price} x DEPTH x${d} x WEATHER x${weather(g).price} x STREAK x${st} = ${priceOf(g, fish)} COIN`;
}
export function clock(g) {
  return `${String(g.hour).padStart(2, "0")}:${String(g.minute).padStart(2, "0")}`;
}
export function advanceTime(g, minutes) {
  g.minute += minutes;
  while (g.minute >= 60) {
    g.minute -= 60; g.hour++;
    g.weather = Math.floor(g.rng() * WEATHERS.length);
    if (g.weather === 7) g.stormInMin = 30 + Math.floor(g.rng() * 40);
  }
  g.stormInMin = Math.max(0, g.stormInMin - minutes);
}
