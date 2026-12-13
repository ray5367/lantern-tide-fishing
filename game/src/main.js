// LANTERN TIDE boot: input, loop, screen routing. Thin by design —
// content/ holds the tables, sim/ the rules, render/ + ui/ the paint.
import { newGame, water, TITLE } from "./sim/gameState.js";
import { WATERS } from "./content/watersAndWeather.js";
import { LURES, RODS } from "./content/tackleTable.js";
import { startCast, releaseCast, hook, updateFight, updateWaiting, toast } from "./sim/castAndReel.js";
import { closeDay, nextDay, shopItems, buyItem } from "./sim/marketDay.js";
import { paintTitle, paintCodex, paintLedger } from "./ui/screens.js";
import { paintPlay } from "./ui/playScreen.js";
import { paintHud, paintFooter } from "./ui/hud.js";
import { stageShot } from "./shots/stageShot.js";
import { audioOn, toggleMute, ambientTick } from "./audio/synthEngine.js";

const W = 1024, H = 640;
const canvas = document.getElementById("lake");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const g = newGame(Number(params.get("seed") || 7));
document.title = TITLE();
const shot = Number(params.get("shot") || 0);
if (shot >= 1 && shot <= 4) stageShot(g, shot);
window.__lanternTide = g; // play-test handle

let holding = false;
function press() {
  audioOn();
  if (g.screen === "title") { g.screen = "play"; return; }
  if (g.screen !== "play") return;
  if (g.phase === "idle") { startCast(g); holding = true; }
  else if (g.phase === "bite") hook(g);
  else if (g.phase === "fight") holding = true;
}
function release() {
  if (g.screen === "play" && g.phase === "aim") releaseCast(g);
  holding = false;
}
addEventListener("keydown", (e) => {
  if (e.repeat) return;
  const k = e.key.toLowerCase();
  if (k === " " || k === "enter") {
    e.preventDefault();
    if (g.screen === "ledger" && k === "enter") {
      const items = shopItems(g);
      if (items[g.shopCursor] && g.shopCursor >= 0 && e.shiftKey) buyItem(g, items[g.shopCursor]);
      else nextDay(g);
      return;
    }
    press();
  }
  else if (k === "m") toast(g, toggleMute() ? "SOUND OFF" : "SOUND ON");
  else if (k === "c") g.screen = g.screen === "codex" ? "play" : "codex";
  else if (k === "escape") g.screen = "play";
  else if (k === "l" && g.screen === "play") closeDay(g);
  else if (k === "r" && g.screen === "ledger") {
    const keep = g.highScore, mem = g.mem;
    Object.assign(g, newGame(7)); g.highScore = keep; g.mem = mem; g.screen = "play";
    toast(g, "INSTANT RESTART · DAY 1");
  }
  else if (k === "arrowdown" && g.screen === "ledger")
    g.shopCursor = Math.min(shopItems(g).length - 1, g.shopCursor + 1);
  else if (k === "arrowup" && g.screen === "ledger")
    g.shopCursor = Math.max(0, g.shopCursor - 1);
  else if (k === "b" && g.screen === "ledger") buyItem(g, shopItems(g)[g.shopCursor]);
  else if (k >= "1" && k <= "8" && g.screen === "play") {
    const i = Number(k) - 1;
    if (WATERS[i].depth <= RODS[g.rod].maxDepth) { g.water = i; toast(g, `${WATERS[i].name.toUpperCase()} · ${WATERS[i].depth} M`); }
    else toast(g, `ROD TOO SHORT FOR ${WATERS[i].depth} M — BUY A LONGER ROD (L)`);
  }
  else if ((k === "q" || k === "e") && g.screen === "play") {
    const owned = [...g.ownedLures].sort((a, b) => a - b);
    let idx = owned.indexOf(g.lure);
    idx = (idx + (k === "e" ? 1 : -1) + owned.length) % owned.length;
    g.lure = owned[idx]; toast(g, `LURE ${LURES[g.lure].name.toUpperCase()}`);
  }
});
addEventListener("keyup", (e) => { if (e.key === " ") release(); });
canvas.addEventListener("pointerdown", press);
addEventListener("pointerup", release);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!shot) {
    g.t += dt;
    if (g.toastT > 0) g.toastT -= dt;
    ambientTick(dt);
    if (g.screen === "play") {
      updateWaiting(g, dt);
      if (g.phase === "fight") updateFight(g, dt, holding);
      if ((g.energy <= 0 && g.phase === "idle") || g.hour >= 22) closeDay(g);
    }
  }
  g.waterObj = water(g);
  if (g.screen === "title") paintTitle(ctx, g, W, H);
  else if (g.screen === "codex") { paintCodex(ctx, g, W, H); paintHud(ctx, g, W, false); }
  else if (g.screen === "ledger") { paintLedger(ctx, g, W, H); paintHud(ctx, g, W, false); }
  else paintPlay(ctx, g, W, H);
  paintFooter(ctx, g, W, H);
  canvas.dataset.tension = g.fight ? g.fight.tension.toFixed(2) : -1;
  canvas.dataset.state = `${g.screen}/${g.phase}/${g.coins}/${g.dayCatch.length}/${g.energy}`;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
