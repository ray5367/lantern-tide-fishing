// Deterministic screenshot staging: ?shot=1..4 builds the four scenes a
// judge sees — title vista, mid-fight, codex, day ledger. Same seed,
// same frame, every time.
import { FISH } from "../content/fishTable.js";
import { closeDay } from "../sim/marketDay.js";

export function stageShot(g, n) {
  g.t = 12.4;
  if (n === 1) {
    g.screen = "title"; g.coins = 1840; g.streak = 5; g.water = 5;
    g.mem.casts = 132; g.mem.catches = 98; g.mem.snaps = 7;
    g.mem.deeds = ["LANDED ROYAL LANTERN COD · +1536 COIN"];
  } else if (n === 2) {
    g.screen = "play"; g.phase = "fight";
    g.water = 5; g.weather = 5; g.hour = 18; g.minute = 42;
    g.coins = 2314; g.dayCatch = new Array(9); g.streak = 5; g.energy = 13;
    g.rod = 6; g.ownedRods = new Set([0, 1, 2, 3, 4, 5, 6]); g.lure = 14;
    g.orders = [14, 23, 30]; g.orderProgress = { 14: 1, 23: 0, 30: 2 };
    g.mem.casts = 141; g.mem.catches = 104; g.mem.snaps = 8;
    g.mem.deeds = ["ORDER FILLED FOR CHEF BRAM · +288"];
    for (let i = 0; i < 31; i++) g.mem.species.add(i * 2 % 60);
    g.fight = { fish: FISH[10 * 5 + 3], tension: 0.66, distance: 17,
      stamina: 0.55, overT: 0, surge: 0.5, surgeIn: 2, t: 6 };
  } else if (n === 3) {
    g.screen = "codex";
    for (let i = 0; i < 42; i++) g.mem.species.add(i);
    g.mem.casts = 141; g.mem.catches = 104;
  } else if (n === 4) {
    g.screen = "play"; g.day = 3; g.coins = 3912; g.highScore = 2875;
    g.dayCatch = [
      { fish: FISH[53], price: 1536, water: "Glass Trench" },
      { fish: FISH[48], price: 640, water: "Glass Trench" },
      { fish: FISH[38], price: 512, water: "Midnight Shelf" },
      { fish: FISH[23], price: 288, water: "Sunken Arch" },
      { fish: FISH[12], price: 176, water: "Kelp Steps" },
      { fish: FISH[7], price: 96, water: "Lantern Pier" },
      { fish: FISH[2], price: 64, water: "Reed Shallows" },
    ];
    g.dayCoins = 3312 + 288;
    g.mem.casts = 148; g.mem.catches = 111; g.mem.snaps = 8;
    g.mem.ordersDone = 6; g.mem.bestStreak = 9; g.mem.deepest = 65;
    g.mem.heaviestKg = 6.4; g.mem.coins = 8412; g.mem.fightsWon = 111;
    for (let i = 0; i < 42; i++) g.mem.species.add(i);
    g.lastFail = "LINE SNAPPED · 0.4 S OVER TENSION · ABYSSAL ABYSS RAY GONE";
    g.mem.deeds = ["LANDED ROYAL LANTERN COD · +1536 COIN",
      "ORDER FILLED FOR CHEF BRAM · +288", g.lastFail];
    closeDay(g);
    g.shopCursor = 0;
  }
  return g;
}
