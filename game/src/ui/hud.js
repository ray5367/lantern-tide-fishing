// HUD: coin/score big on top, day clock, catch count, energy hearts in
// the corner, orders + tackle + nearest threat + memory on the right,
// and the scope scale bar printed in the footer of every screen.
import { panel, text, INK, GOLD, DIM } from "../render/paintScene.js";
import { SCOPE, RULE, formulaLine, clock, water, weather, rod, lure } from "../sim/gameState.js";
import { ORDERS, MEDALS } from "../content/ordersAndMedals.js";
import { memoryLine } from "../memory/lakeMemory.js";
import { medalsWon } from "../sim/marketDay.js";
import { isMuted } from "../audio/synthEngine.js";

export function paintHud(ctx, g, W, chip = true) {
  ctx.fillStyle = "rgba(3,26,36,0.92)"; ctx.fillRect(0, 0, W, 52);
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(30, 26, 13, 0, 7); ctx.fill();
  text(ctx, "C", 30, 32, 15, "#5a3a00", "center", true);
  text(ctx, `${g.coins}`, 50, 36, 27, GOLD, "left", true);
  text(ctx, `DAY ${g.day} · ${clock(g)}`, 196, 33, 17, INK, "left", true);
  text(ctx, `CAUGHT ${g.dayCatch.length} · STREAK x${1 + Math.min(g.streak, 8)}`, 330, 33, 16, INK);
  text(ctx, `${weather(g).name.toUpperCase()}`, 560, 33, 15, DIM);
  // energy hearts, top-right corner
  for (let i = 0; i < 10; i++) {
    const x = W - 24 - i * 21, on = g.energy > i * 2;
    ctx.fillStyle = on ? "#ff7a59" : "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.moveTo(x, 34); ctx.quadraticCurveTo(x - 9, 20, x - 4, 14);
    ctx.quadraticCurveTo(x, 10, x, 16); ctx.quadraticCurveTo(x, 10, x + 4, 14);
    ctx.quadraticCurveTo(x + 9, 20, x, 34); ctx.fill();
  }
  text(ctx, `ENERGY ${g.energy}`, W - 24, 48, 10, DIM, "right");
  if (!chip) return;
  panel(ctx, 12, 60, 470, 54);
  text(ctx, `${water(g).name.toUpperCase()} · ${water(g).depth} M DEEP`, 24, 82, 16, GOLD, "left", true);
  text(ctx, formulaLine(g, g.fight?.fish || g.lastCatch?.fish), 24, 103, 14, INK);
  text(ctx, isMuted() ? "MUTED (M)" : "", 470, 82, 11, DIM, "right");
}
export function paintSidePanels(ctx, g, W) {
  const x = W - 252;
  panel(ctx, x, 60, 240, 118, "MARKET ORDERS");
  g.orders.forEach((id, i) => {
    const o = ORDERS[id], have = g.orderProgress[id] || 0;
    text(ctx, `${o.label}`, x + 12, 102 + i * 26, 13.5, INK);
    text(ctx, `${have}/${o.want} · ${o.reward}c`, x + 228, 102 + i * 26, 13, GOLD, "right", true);
    text(ctx, o.buyer, x + 12, 102 + i * 26 + 0, 1, "rgba(0,0,0,0)");
  });
  panel(ctx, x, 186, 240, 86, "TACKLE");
  text(ctx, `ROD  ${rod(g).name} · ${rod(g).maxDepth} m`, x + 12, 228, 13.5, INK);
  text(ctx, `LURE ${lure(g).name}`, x + 12, 250, 13.5, INK);
  panel(ctx, x, 280, 240, 86, "NEAREST THREAT");
  if (g.fight) {
    const left = Math.max(0, rod(g).tensionGrace - g.fight.overT);
    text(ctx, g.fight.tension > 0.92 ? `LINE SNAPS IN ${left.toFixed(1)} S` : "TENSION HOLDING", x + 12, 322, 15, g.fight.tension > 0.92 ? "#ff8a70" : INK, "left", true);
    text(ctx, `${g.fight.fish.name} · ${g.fight.distance.toFixed(0)} m out`, x + 12, 344, 13, DIM);
  } else {
    text(ctx, `STORM EDGE IN ${g.stormInMin} MIN`, x + 12, 322, 15, INK, "left", true);
    text(ctx, weather(g).note, x + 12, 344, 13, DIM);
  }
  panel(ctx, x, 374, 240, 74, "MEMORY");
  text(ctx, `MEDALS ${medalsWon(g).length}/${MEDALS.length}`, x + 12, 416, 14, GOLD, "left", true);
  text(ctx, g.mem.deeds[0] || "no deeds yet — cast once", x + 12, 436, 11.5, DIM);
}
export function paintTensionBar(ctx, g, W, H) {
  const f = g.fight; if (!f) return;
  const x = W / 2 - 260, y = H - 108, w = 520, h = 26;
  panel(ctx, x - 14, y - 56, w + 28, 106, `REEL FIGHT — ${f.fish.name.toUpperCase()} · ${f.fish.kg} KG`);
  ctx.fillStyle = "#12333f"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.fillStyle = "rgba(94,220,140,0.85)";
  ctx.fillRect(x + w * 0.32, y + 3, w * (0.78 - 0.32), h - 6);
  ctx.fillStyle = "rgba(255,90,60,0.9)"; ctx.fillRect(x + w * 0.92, y + 3, w * 0.08, h - 6);
  const nx = x + Math.min(1, f.tension) * w;
  ctx.fillStyle = "#fff"; ctx.fillRect(nx - 3, y - 5, 6, h + 10);
  text(ctx, "SLACK", x, y + h + 18, 11, DIM);
  text(ctx, "GREEN = STAMINA DRAINS", x + w / 2, y + h + 18, 11.5, "#8fe6ae", "center", true);
  text(ctx, "SNAP", x + w, y + h + 18, 11, "#ff8a70", "right", true);
  text(ctx, `HOLD SPACE / MOUSE TO REEL · RELEASE TO BREATHE · ${f.distance.toFixed(0)} M OUT`,
    x + w / 2, y - 14, 12.5, GOLD, "center", true);
}
export function paintFooter(ctx, g, W, H) {
  ctx.fillStyle = "rgba(3,26,36,0.94)"; ctx.fillRect(0, H - 30, W, 30);
  text(ctx, SCOPE(), W / 2, H - 10, 14.5, GOLD, "center", true);
  if (g.toastT > 0) {
    ctx.fillStyle = "rgba(4,32,42,0.92)";
    const tw = Math.min(W - 80, 24 + g.toast.length * 8.6);
    ctx.beginPath(); ctx.roundRect(W / 2 - tw / 2, H - 76, tw, 34, 9); ctx.fill();
    ctx.strokeStyle = "rgba(255,217,138,0.6)"; ctx.stroke();
    text(ctx, g.toast, W / 2, H - 54, 15, INK, "center", true);
  }
}
export { RULE };
