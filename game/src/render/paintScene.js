// Painted scene: lantern-gold on deep teal. Big readable sprites only —
// a fisher in a lantern boat, layered hills, and a fish painter with a
// silhouette per shape family.
export const INK = "#eaf6f2", GOLD = "#ffd98a", DIM = "#9fc4bd";
export function panel(ctx, x, y, w, h, title) {
  ctx.fillStyle = "rgba(4,32,42,0.88)";
  ctx.strokeStyle = "rgba(255,217,138,0.55)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
  if (title) {
    ctx.fillStyle = GOLD; ctx.font = "bold 12px Georgia, serif";
    ctx.textAlign = "left"; ctx.fillText(title, x + 12, y + 19);
  }
}
export function text(ctx, s, x, y, size = 14, colour = INK, align = "left", bold = false) {
  ctx.fillStyle = colour; ctx.textAlign = align;
  ctx.font = `${bold ? "bold " : ""}${size}px Georgia, serif`;
  ctx.fillText(s, x, y);
}
export function paintVista(ctx, g, W, H) {
  const w = g.waterObj;
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.62);
  sky.addColorStop(0, w.sky[0]); sky.addColorStop(1, w.sky[1]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  // moon + halo
  const mx = W * 0.9, my = 84;
  const halo = ctx.createRadialGradient(mx, my, 8, mx, my, 120);
  halo.addColorStop(0, "rgba(255,233,180,0.85)"); halo.addColorStop(1, "rgba(255,233,180,0)");
  ctx.fillStyle = halo; ctx.fillRect(mx - 130, my - 130, 260, 260);
  ctx.fillStyle = "#ffedb8"; ctx.beginPath(); ctx.arc(mx, my, 34, 0, 7); ctx.fill();
  ctx.fillStyle = w.sky[0]; ctx.beginPath(); ctx.arc(mx - 14, my - 8, 30, 0, 7); ctx.fill();
  // stars
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  for (let i = 0; i < 70; i++) {
    const sx = (i * 173) % W, sy = (i * 97) % 240;
    ctx.fillRect(sx, sy, i % 5 === 0 ? 2.4 : 1.3, i % 5 === 0 ? 2.4 : 1.3);
  }
  // hills, two layers
  hill(ctx, W, 330, "#07303e", 46, 0.011, 2.1);
  hill(ctx, W, 372, "#052633", 34, 0.017, 5.4);
  // water
  const sea = ctx.createLinearGradient(0, 372, 0, H);
  sea.addColorStop(0, "#0d5568"); sea.addColorStop(0.5, "#083d52"); sea.addColorStop(1, "#04222f");
  ctx.fillStyle = sea; ctx.fillRect(0, 372, W, H - 372);
  // lantern reflections + wave strokes
  for (let i = 0; i < 46; i++) {
    const y = 388 + (i * 37) % 210, x = (i * 211 + Math.sin(g.t * 0.7 + i) * 14) % W;
    ctx.strokeStyle = i % 4 === 0 ? "rgba(255,201,107,0.5)" : "rgba(160,220,215,0.28)";
    ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 16, y - 3, x + 34, y); ctx.stroke();
  }
  // depth ruler on the right of the water
  ctx.strokeStyle = "rgba(255,217,138,0.35)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(W - 26, 380); ctx.lineTo(W - 26, 580); ctx.stroke();
  for (let d = 0; d <= 80; d += 20) {
    const y = 380 + d * 2.5;
    ctx.beginPath(); ctx.moveTo(W - 32, y); ctx.lineTo(W - 20, y); ctx.stroke();
    text(ctx, `${d}m`, W - 36, y + 4, 10, DIM, "right");
  }
}
function hill(ctx, W, base, colour, amp, freq, phase) {
  ctx.fillStyle = colour; ctx.beginPath(); ctx.moveTo(0, base);
  for (let x = 0; x <= W; x += 16)
    ctx.lineTo(x, base - Math.abs(Math.sin(x * freq + phase)) * amp - Math.sin(x * 0.004 + phase) * 12);
  ctx.lineTo(W, base + 40); ctx.lineTo(0, base + 40); ctx.closePath(); ctx.fill();
  // pine silhouettes
  ctx.fillStyle = "rgba(3,24,32,0.9)";
  for (let i = 0; i < 14; i++) {
    const x = (i * 149 + phase * 40) % W, y = base - Math.abs(Math.sin(x * freq + phase)) * amp;
    ctx.beginPath(); ctx.moveTo(x, y - 34); ctx.lineTo(x - 9, y); ctx.lineTo(x + 9, y); ctx.fill();
  }
}
export function paintBoat(ctx, g, x, y, rodTip) {
  const bob = Math.sin(g.t * 1.6) * 3;
  ctx.save(); ctx.translate(x, y + bob);
  // hull
  ctx.fillStyle = "#5a3a22"; ctx.beginPath();
  ctx.moveTo(-86, 0); ctx.lineTo(92, 0); ctx.lineTo(66, 30); ctx.lineTo(-58, 30);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#7a4e2c"; ctx.fillRect(-86, -7, 178, 9);
  ctx.strokeStyle = "rgba(255,217,138,0.7)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-86, -7); ctx.lineTo(92, -7); ctx.stroke();
  // mast + lantern string
  ctx.strokeStyle = "#3c2716"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-52, -6); ctx.lineTo(-52, -118); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const lx = -52 + i * 30, ly = -112 + Math.sin(i * 1.2) * 7 + i * 3;
    lantern(ctx, lx, ly, 9, g.t + i);
  }
  // fisher: coat, hat, arm to rod
  ctx.fillStyle = "#b8572e"; // rust coat
  ctx.beginPath(); ctx.moveTo(-16, -6); ctx.quadraticCurveTo(-20, -58, 2, -66);
  ctx.quadraticCurveTo(24, -58, 20, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#e8b98a"; ctx.beginPath(); ctx.arc(2, -76, 13, 0, 7); ctx.fill();
  ctx.fillStyle = "#24424e"; // wide hat
  ctx.beginPath(); ctx.ellipse(2, -86, 26, 7, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(2, -88, 13, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = "#b8572e"; ctx.lineWidth = 10; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(14, -52); ctx.lineTo(44, -40); ctx.stroke();
  ctx.restore();
  // rod from hands to tip, bent by tension
  const bend = g.fight ? g.fight.tension * 46 : 8;
  ctx.strokeStyle = "#2e1d10"; ctx.lineWidth = 4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x + 44, y - 40 + bob);
  ctx.quadraticCurveTo(x + 130, y - 120 + bend * 0.4, rodTip.x, rodTip.y + bend * 0.3);
  ctx.stroke();
  return { x: rodTip.x, y: rodTip.y + bend * 0.3 };
}
export function lantern(ctx, x, y, r, t) {
  const flick = 0.85 + Math.sin(t * 7 + x) * 0.15;
  const glow = ctx.createRadialGradient(x, y, 1, x, y, r * 4.2);
  glow.addColorStop(0, `rgba(255,201,107,${0.75 * flick})`);
  glow.addColorStop(1, "rgba(255,201,107,0)");
  ctx.fillStyle = glow; ctx.fillRect(x - r * 4.2, y - r * 4.2, r * 8.4, r * 8.4);
  ctx.fillStyle = "#ffca6b"; ctx.beginPath(); ctx.ellipse(x, y, r * 0.72, r, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#8a5a1e"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.ellipse(x, y, r * 0.72, r, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke();
}
export function paintFish(ctx, fish, x, y, size, flip = 1, angle = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(flip, 1);
  const L = size, Hh = size * (fish.shape === "eel" ? 0.2 : fish.shape === "ray" ? 0.34 : 0.42);
  const body = `hsl(${fish.hue} 72% ${46 + fish.tier * 5}%)`;
  const belly = `hsl(${fish.hue} 80% ${72 + fish.tier * 3}%)`;
  // tail
  ctx.fillStyle = body; ctx.beginPath();
  ctx.moveTo(-L * 0.42, 0); ctx.lineTo(-L * 0.72, -Hh * 0.95);
  ctx.quadraticCurveTo(-L * 0.6, 0, -L * 0.72, Hh * 0.95); ctx.closePath(); ctx.fill();
  // body
  const grad = ctx.createLinearGradient(0, -Hh, 0, Hh);
  grad.addColorStop(0, body); grad.addColorStop(1, belly);
  ctx.fillStyle = grad; ctx.beginPath();
  if (fish.shape === "ray") ctx.ellipse(0, 0, L * 0.55, Hh, 0, 0, 7);
  else { ctx.moveTo(-L * 0.5, 0); ctx.quadraticCurveTo(0, -Hh * 1.15, L * 0.52, 0);
    ctx.quadraticCurveTo(0, Hh * 1.15, -L * 0.5, 0); }
  ctx.fill();
  // dorsal fin + stripes by tier
  ctx.fillStyle = `hsl(${fish.hue} 85% 34%)`; ctx.beginPath();
  ctx.moveTo(-L * 0.1, -Hh * 0.8); ctx.lineTo(L * 0.12, -Hh * 1.28); ctx.lineTo(L * 0.28, -Hh * 0.7);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = `hsla(${(fish.hue + 40) % 360} 90% 78% / 0.85)`; ctx.lineWidth = Math.max(2, size * 0.035);
  for (let i = 0; i <= fish.tier; i++) {
    const sx = -L * 0.28 + i * L * 0.15;
    ctx.beginPath(); ctx.moveTo(sx, -Hh * 0.55); ctx.quadraticCurveTo(sx + 6, 0, sx, Hh * 0.55); ctx.stroke();
  }
  // eye + mouth
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(L * 0.34, -Hh * 0.22, size * 0.075, 0, 7); ctx.fill();
  ctx.fillStyle = "#10222b"; ctx.beginPath(); ctx.arc(L * 0.36, -Hh * 0.22, size * 0.04, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(16,34,43,0.7)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(L * 0.46, Hh * 0.18, size * 0.07, 0.4, 2.4); ctx.stroke();
  if (fish.tier >= 3) lantern(ctx, L * 0.2, -Hh * 1.45, size * 0.055, x * 0.01);
  ctx.restore();
}
