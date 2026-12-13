// Title vista, the 60-fish codex almanac, and the day ledger with shop.
import { panel, text, paintVista, paintBoat, paintFish, lantern, INK, GOLD, DIM } from "../render/paintScene.js";
import { RULE, formulaLine, water } from "../sim/gameState.js";
import { FISH, FAMILIES, TIERS } from "../content/fishTable.js";
import { WATERS } from "../content/watersAndWeather.js";
import { shopItems, medalsWon } from "../sim/marketDay.js";
import { MEDALS } from "../content/ordersAndMedals.js";
import { memoryLine } from "../memory/lakeMemory.js";

export function paintTitle(ctx, g, W, H) {
  paintVista(ctx, g, W, H);
  paintBoat(ctx, g, 215, 392, { x: 430, y: 250 });
  // a royal fish leaping by the lanterns
  paintFish(ctx, FISH[3 * 5 + 3], 640, 420, 210, 1, -0.35);
  paintFish(ctx, FISH[0 * 5 + 2], 520, 486, 120, -1, 0.25);
  ctx.fillStyle = "rgba(3,26,36,0.55)"; ctx.fillRect(0, 54, W, 196);
  text(ctx, "LANTERN TIDE", W / 2, 138, 72, GOLD, "center", true);
  text(ctx, RULE, W / 2, 178, 19, INK, "center", true);
  text(ctx, formulaLine(g, FISH[53]), W / 2, 206, 16, "#8fe6ae", "center", true);
  text(ctx, memoryLine(g.mem), W / 2, 234, 14, DIM, "center");
  panel(ctx, W / 2 - 330, 478, 660, 104, "HOW TO FISH");
  text(ctx, "1-8 pick water · Q/E lure · HOLD SPACE charge cast, release to throw", W / 2, 516, 15.5, INK, "center");
  text(ctx, "SPACE on the bite to hook · HOLD/RELEASE to keep tension in the green", W / 2, 540, 15.5, INK, "center");
  text(ctx, "C codex · L ledger + shop · M mute · ENTER = START FISHING", W / 2, 566, 15.5, GOLD, "center", true);
}
export function paintCodex(ctx, g, W, H) {
  paintVista(ctx, g, W, H);
  ctx.fillStyle = "rgba(3,24,34,0.9)"; ctx.fillRect(0, 52, W, H - 82);
  text(ctx, `ALMANAC — ALL ${FISH.length} FISH · ${FAMILIES.length} FAMILIES x ${TIERS.length} TIERS`,
    W / 2, 84, 24, GOLD, "center", true);
  text(ctx, "columns are families, rows are tiers · price = base x depth doubling · C or ESC to return",
    W / 2, 106, 13.5, DIM, "center");
  const cw = 78, ch = 88, x0 = 64, y0 = 126;
  FAMILIES.forEach((fam, f) => {
    text(ctx, fam.name.split(" ")[0].toUpperCase(), x0 + f * cw + cw / 2, y0 - 6, 11, GOLD, "center", true);
    text(ctx, fam.name.split(" ")[1].toUpperCase(), x0 + f * cw + cw / 2, y0 + 6, 10, DIM, "center");
  });
  TIERS.forEach((tier, t) => {
    text(ctx, tier.name.toUpperCase(), x0 - 8, y0 + 18 + t * ch + 34, 11.5, GOLD, "right", true);
  });
  FISH.forEach((f) => {
    const x = x0 + f.family * cw, y = y0 + 14 + f.tier * ch;
    const seen = g.mem.species.has(f.id);
    ctx.fillStyle = seen ? "rgba(10,54,68,0.95)" : "rgba(8,38,50,0.75)";
    ctx.strokeStyle = `hsla(${f.hue} 80% 65% / 0.55)`; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(x + 3, y, cw - 6, ch - 8, 8); ctx.fill(); ctx.stroke();
    paintFish(ctx, f, x + cw / 2, y + 30, 60, 1, 0);
    text(ctx, `${f.price}c · ${f.depth}m`, x + cw / 2, y + 62, 11, GOLD, "center", true);
    text(ctx, `fight ${f.fight.toFixed(1)}`, x + cw / 2, y + 76, 10, DIM, "center");
  });
}
export function paintLedger(ctx, g, W, H) {
  paintVista(ctx, g, W, H);
  ctx.fillStyle = "rgba(3,24,34,0.72)"; ctx.fillRect(0, 52, W, H - 82);
  const L = g.ledger || { day: g.day, coins: g.dayCoins, caught: g.dayCatch.length,
    byWater: {}, byTier: [0, 0, 0, 0, 0], orderCoin: 0, grade: "-", medals: medalsWon(g).length };
  text(ctx, `DAY ${L.day} LEDGER — WHAT THE DAY WAS WORTH`, W / 2, 92, 27, GOLD, "center", true);
  panel(ctx, 36, 112, 452, 300, "COIN BY SOURCE");
  let y = 152;
  const rows = [["Fish sold", L.coins - L.orderCoin], ["Market orders", L.orderCoin]];
  for (const [label, v] of rows) {
    text(ctx, label, 56, y, 16, INK); text(ctx, `+${v}`, 468, y, 16, GOLD, "right", true); y += 30;
  }
  ctx.strokeStyle = "rgba(255,217,138,0.4)"; ctx.beginPath(); ctx.moveTo(56, y - 18); ctx.lineTo(468, y - 18); ctx.stroke();
  for (const w of WATERS) if (L.byWater[w.name]) {
    text(ctx, `${w.name} (${w.depth} m)`, 56, y, 14.5, DIM);
    text(ctx, `+${L.byWater[w.name]}`, 468, y, 14.5, INK, "right"); y += 21;
  }
  y += 6;
  text(ctx, TIERS.map((t, i) => `${t.name} +${L.byTier[i]}`).join(" · "), 56, y + 4, 12.5, DIM);
  panel(ctx, 508, 112, 480, 300, "GRADE + SHOP (UP/DOWN, B BUY)");
  text(ctx, `GRADE ${L.grade}`, 748, 178, 54, GOLD, "center", true);
  text(ctx, `${L.caught} caught · ${L.coins} coin · high ${g.highScore} · medals ${L.medals}/${MEDALS.length}`,
    748, 206, 14.5, INK, "center");
  if (g.lastFail) text(ctx, g.lastFail, 748, 230, 12.5, "#ff8a70", "center", true);
  const items = shopItems(g);
  items.forEach((it, i) => {
    const yy = 262 + i * 24, sel = i === g.shopCursor;
    if (sel) { ctx.fillStyle = "rgba(255,217,138,0.16)"; ctx.fillRect(524, yy - 16, 448, 22); }
    text(ctx, `${sel ? ">" : " "} ${it.name}`, 532, yy, 14, sel ? GOLD : INK, "left", sel);
    text(ctx, it.detail, 760, yy, 12, DIM);
    text(ctx, `${it.price}c`, 966, yy, 14, g.coins >= it.price ? "#8fe6ae" : "#ff8a70", "right", true);
  });
  panel(ctx, 36, 426, 952, 92, "THE LAKE REMEMBERS");
  text(ctx, memoryLine(g.mem), 56, 462, 15, INK, "left", true);
  text(ctx, g.mem.deeds.slice(0, 3).join("   ·   ") || "cast once and the lake starts remembering",
    56, 488, 13, DIM);
  text(ctx, "ENTER = NEXT DAY · R = INSTANT RESTART · C = CODEX", W / 2, 552, 17, GOLD, "center", true);
}
