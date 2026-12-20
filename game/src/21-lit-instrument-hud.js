// Lit instrument HUD: altitude tape, speed tape, heading ribbon, attitude
// ball, throttle and vertical-speed needle — always on the flight screen.
FL.render.hud = function (ctx, W, H, f) {
  ctx.save();
  const panel = (x, y, w, h) => {
    ctx.fillStyle = "rgba(8,14,24,0.78)"; ctx.strokeStyle = "rgba(255,215,94,0.55)"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
  };
  const tape = (x, y, value, unit, label, step, danger) => {
    panel(x, y, 104, 196);
    ctx.textAlign = "center"; ctx.fillStyle = "#9fc6d8"; ctx.font = "700 11px system-ui";
    ctx.fillText(label, x + 52, y + 18);
    ctx.save(); ctx.beginPath(); ctx.rect(x + 4, y + 26, 96, 128); ctx.clip();
    ctx.font = "600 13px system-ui";
    for (let i = -4; i <= 4; i++) {
      const v = Math.round((value + i * step) / step) * step;
      const yy = y + 90 - (v - value) / step * 26;
      ctx.fillStyle = danger && v <= danger ? "#ff7a6b" : "#dcecf4";
      ctx.fillText(String(v), x + 52, yy + 4);
      ctx.fillRect(x + 12, yy, 14, 2); ctx.fillRect(x + 78, yy, 14, 2);
    }
    ctx.restore();
    ctx.fillStyle = "#ffd75e"; ctx.beginPath();
    ctx.moveTo(x + 2, y + 90); ctx.lineTo(x + 16, y + 82); ctx.lineTo(x + 16, y + 98); ctx.closePath(); ctx.fill();
    ctx.font = "800 21px system-ui"; ctx.fillStyle = "#ffffff";
    ctx.fillText(FL.fmt(value) + unit, x + 52, y + 182);
  };
  tape(18, H * 0.3, f.alt, " m", "ALTITUDE", 100, 100);
  tape(W - 122, H * 0.3, f.speed * 3.6, "", "SPEED km/h", 20, f.plane.stall * 3.6);
  // heading ribbon across the top centre
  panel(W / 2 - 190, 14, 380, 52);
  ctx.save(); ctx.beginPath(); ctx.rect(W / 2 - 182, 18, 364, 44); ctx.clip();
  ctx.textAlign = "center"; ctx.font = "700 14px system-ui";
  for (let d = -60; d <= 60; d += 15) {
    const hdg = Math.round((f.heading + d) / 15) * 15;
    const x = W / 2 + (hdg - f.heading) * 3.1;
    const card = { 0: "N", 90: "E", 180: "S", 270: "W" }[((hdg % 360) + 360) % 360];
    ctx.fillStyle = card ? "#ffd75e" : "#dcecf4";
    ctx.fillText(card || FL.pad3(hdg), x, 44);
    ctx.fillRect(x - 1, 50, 2, 8);
  }
  ctx.restore();
  ctx.fillStyle = "#ffd75e"; ctx.beginPath();
  ctx.moveTo(W / 2, 66); ctx.lineTo(W / 2 - 8, 54); ctx.lineTo(W / 2 + 8, 54); ctx.closePath(); ctx.fill();
  ctx.font = "800 15px system-ui"; ctx.fillStyle = "#fff"; ctx.textAlign = "center";
  ctx.fillText("HDG " + FL.pad3(f.heading) + "°", W / 2, 84);
  // attitude ball + throttle + VSI, bottom centre cluster
  const cx = W / 2, cy = H - 104;
  panel(cx - 210, H - 172, 420, 132);
  ctx.save(); ctx.beginPath(); ctx.arc(cx - 120, cy, 46, 0, 7); ctx.clip();
  ctx.translate(cx - 120, cy); ctx.rotate(-f.roll * 0.85); ctx.translate(0, f.pitch * 46);
  ctx.fillStyle = "#4e86b8"; ctx.fillRect(-60, -90, 120, 90);
  ctx.fillStyle = "#7a5a38"; ctx.fillRect(-60, 0, 120, 90);
  ctx.fillStyle = "#fff"; ctx.fillRect(-60, -1, 120, 2);
  ctx.restore();
  ctx.strokeStyle = "#ffd75e"; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cx - 152, cy); ctx.lineTo(cx - 132, cy); ctx.lineTo(cx - 120, cy + 9); ctx.lineTo(cx - 108, cy); ctx.lineTo(cx - 88, cy); ctx.stroke();
  ctx.fillStyle = "#9fc6d8"; ctx.font = "700 11px system-ui"; ctx.textAlign = "center";
  ctx.fillText("ATTITUDE", cx - 120, H - 152);
  // throttle bar
  ctx.fillText("THROTTLE", cx + 8, H - 152);
  ctx.fillStyle = "rgba(255,255,255,0.14)"; ctx.fillRect(cx - 26, cy - 44, 68, 88);
  const tg = ctx.createLinearGradient(0, cy + 44, 0, cy - 44);
  tg.addColorStop(0, "#3fae6a"); tg.addColorStop(0.75, "#ffd75e"); tg.addColorStop(1, "#ff7a4e");
  ctx.fillStyle = tg; ctx.fillRect(cx - 26, cy + 44 - f.throttle * 88, 68, f.throttle * 88);
  ctx.fillStyle = "#fff"; ctx.font = "800 15px system-ui";
  ctx.fillText(Math.round(f.throttle * 100) + "%", cx + 8, cy + 62);
  // vertical speed
  ctx.fillStyle = "#9fc6d8"; ctx.font = "700 11px system-ui"; ctx.fillText("V/S m/s", cx + 118, H - 152);
  ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx + 118, cy, 40, 0, 7); ctx.stroke();
  const va = FL.clamp(f.vspeed / 12, -1, 1) * 2.2 - Math.PI / 2;
  ctx.strokeStyle = f.vspeed >= 0 ? "#3dff7a" : "#ff9d5c"; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cx + 118, cy); ctx.lineTo(cx + 118 + Math.cos(va) * 34, cy + Math.sin(va) * 34); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.font = "800 16px system-ui";
  ctx.fillText((f.vspeed >= 0 ? "+" : "") + f.vspeed.toFixed(1), cx + 118, cy + 62);
  if (f.stalled) {
    ctx.fillStyle = "rgba(190,30,20,0.9)"; ctx.beginPath(); ctx.roundRect(cx - 110, 96, 220, 40, 8); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "900 22px system-ui"; ctx.fillText("! STALL", cx, 124);
  }
  ctx.restore();
};
