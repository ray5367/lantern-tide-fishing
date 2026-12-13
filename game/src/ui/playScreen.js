// The fishing scene: boat, line, bobber, the fish on the end of it, and
// the catch card that counts what was landed.
import { panel, text, paintVista, paintBoat, paintFish, INK, GOLD, DIM } from "../render/paintScene.js";
import { paintHud, paintSidePanels, paintTensionBar } from "./hud.js";
import { water, priceOf } from "../sim/gameState.js";
import { WATERS } from "../content/watersAndWeather.js";

export function paintPlay(ctx, g, W, H) {
  paintVista(ctx, g, W, H);
  const tip = paintBoat(ctx, g, 205, 398, { x: 408, y: 252 });
  // water tabs along the bottom-left
  if (g.phase !== "fight") WATERS.forEach((w, i) => {
    const x = 14 + i * 86, sel = i === g.water;
    ctx.fillStyle = sel ? "rgba(255,201,107,0.92)" : "rgba(4,32,42,0.85)";
    ctx.beginPath(); ctx.roundRect(x, H - 66, 80, 28, 7); ctx.fill();
    text(ctx, `${i + 1} · ${w.depth}m`, x + 40, H - 47, 13, sel ? "#3a2400" : INK, "center", true);
  });
  text(ctx, water(g).name, 14, H - 76, 13, DIM);
  if (g.phase === "aim") {
    const x = 180, y = 470, w = 340;
    panel(ctx, x - 12, y - 36, w + 24, 74, "CAST POWER — RELEASE TO THROW");
    ctx.fillStyle = "#12333f"; ctx.beginPath(); ctx.roundRect(x, y, w, 20, 7); ctx.fill();
    const grad = ctx.createLinearGradient(x, 0, x + w, 0);
    grad.addColorStop(0, "#5edc8c"); grad.addColorStop(0.7, "#ffd98a"); grad.addColorStop(1, "#ff7a59");
    ctx.fillStyle = grad; ctx.fillRect(x, y, w * g.power, 20);
    text(ctx, `farther = deeper water reads richer · power ${Math.round(g.power * 100)}%`, x + w / 2, y + 38, 12, DIM, "center");
  }
  if (g.bobber && (g.phase === "waiting" || g.phase === "bite")) {
    const b = g.bobber, dip = g.phase === "bite" ? 7 : Math.sin(g.t * 3) * 2.5;
    ctx.strokeStyle = "rgba(234,246,242,0.85)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
    ctx.quadraticCurveTo((tip.x + b.x) / 2, Math.min(tip.y, b.y) + 60, b.x, b.y + dip); ctx.stroke();
    ctx.fillStyle = "#ff5a3c"; ctx.beginPath(); ctx.arc(b.x, b.y + dip, 8, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(b.x, b.y + dip - 4, 5, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(160,220,215,0.6)";
    for (let r = 14; r < 44; r += 13) {
      ctx.beginPath(); ctx.ellipse(b.x, b.y + 8, r + Math.sin(g.t * 2 + r) * 3, r * 0.28, 0, 0, 7); ctx.stroke();
    }
    if (g.phase === "bite") {
      text(ctx, "!", b.x, b.y - 34, 44, GOLD, "center", true);
      text(ctx, "SPACE — HOOK IT!", b.x, b.y - 58, 17, GOLD, "center", true);
    } else text(ctx, "waiting for a bite…", b.x, b.y - 26, 13.5, DIM, "center");
  }
  if (g.phase === "fight" && g.fight) {
    const f = g.fight;
    const fx = 430 + f.distance * 7.2, fy = 430 + Math.sin(g.t * 5) * 16 - f.surge * 34;
    ctx.strokeStyle = f.tension > 0.92 ? "#ff8a70" : "rgba(234,246,242,0.9)";
    ctx.lineWidth = f.tension > 0.92 ? 2.6 : 1.7;
    ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
    ctx.quadraticCurveTo((tip.x + fx) / 2, Math.min(tip.y, fy) + 30, fx + 60, fy - 8); ctx.stroke();
    paintFish(ctx, f.fish, fx, fy, 190 + f.fish.tier * 22, -1, Math.sin(g.t * 5) * 0.16 - 0.1);
    // splash rings under the fish
    ctx.strokeStyle = "rgba(200,240,235,0.75)"; ctx.lineWidth = 2.4;
    for (let r = 30; r < 96; r += 21) {
      ctx.beginPath(); ctx.ellipse(fx, fy + 52, r, r * 0.24, 0, 0, 7); ctx.stroke();
    }
    text(ctx, `${f.fish.name} · worth ~${priceOf(g, f.fish)} coin`, fx, fy - 86, 16, GOLD, "center", true);
  }
  if (g.phase === "caught" && g.lastCatch) {
    const { fish, price } = g.lastCatch;
    panel(ctx, 300, 150, 424, 220, "CAUGHT — COUNTED IN THE LOG");
    paintFish(ctx, fish, 512, 238, 220, 1, -0.06);
    text(ctx, fish.name.toUpperCase(), 512, 312, 22, GOLD, "center", true);
    text(ctx, `${fish.kg} kg · ${water(g).name} ${water(g).depth} m · +${price} COIN`, 512, 338, 15.5, INK, "center", true);
    text(ctx, `streak x${1 + Math.min(g.streak, 8)} · day total ${g.dayCoins} coin`, 512, 360, 13.5, DIM, "center");
  }
  if (g.phase === "idle") {
    text(ctx, "HOLD SPACE TO CAST · 1-8 WATER · Q/E LURE · C CODEX · L LEDGER",
      400, 560, 14.5, INK, "center", true);
  }
  paintHud(ctx, g, W);
  paintSidePanels(ctx, g, W);
  paintTensionBar(ctx, g, W, H);
}
