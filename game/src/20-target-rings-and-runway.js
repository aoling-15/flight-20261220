// Target rings ahead (next gate large, then-gate smaller, both labelled
// with their forecast wind) and the destination runway on final approach.
FL.render.gates = function (ctx, W, H, f) {
  const horizon = H * 0.58 + f.pitch * 60;
  const drawGate = (g, isNext) => {
    const ahead = g.dist - f.dist;
    if (ahead < -60 || ahead > 2600) return;
    const p = FL.clamp(1 - ahead / 2600, 0, 1);
    const scale = 0.12 + p * p * 1.5;
    const cx = W * 0.5 + (g.x - f.x) * W * 0.34 * (0.4 + p);
    const cy = horizon - (g.alt - f.alt) * 0.55 * (0.35 + p) - 40 * p;
    const r = g.radius * scale * 0.5;
    ctx.save();
    ctx.strokeStyle = isNext ? "#ffd75e" : "rgba(160,220,255,0.85)";
    ctx.lineWidth = isNext ? 7 : 4;
    ctx.shadowColor = isNext ? "#ffb52e" : "#6ec6ff"; ctx.shadowBlur = isNext ? 22 : 10;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
    ctx.shadowBlur = 0;
    // chevrons pointing in, wind arrow showing the forecast push
    ctx.fillStyle = isNext ? "#ffd75e" : "#a0dcff";
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.78;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (r + 14), cy + Math.sin(a) * (r + 14));
      ctx.lineTo(cx + Math.cos(a + 0.24) * (r + 30), cy + Math.sin(a + 0.24) * (r + 30));
      ctx.lineTo(cx + Math.cos(a - 0.24) * (r + 30), cy + Math.sin(a - 0.24) * (r + 30));
      ctx.closePath(); ctx.fill();
    }
    if (g.windX !== 0) {
      const dir = Math.sign(g.windX), len = Math.min(64, Math.abs(g.windX) * 7) * (0.5 + p);
      ctx.strokeStyle = "#ff9d5c"; ctx.lineWidth = 4; ctx.beginPath();
      ctx.moveTo(cx - dir * (r + 44), cy - r - 18); ctx.lineTo(cx - dir * (r + 44) + dir * len, cy - r - 18); ctx.stroke();
      ctx.fillStyle = "#ff9d5c"; ctx.beginPath();
      const ax = cx - dir * (r + 44) + dir * len;
      ctx.moveTo(ax + dir * 12, cy - r - 18); ctx.lineTo(ax, cy - r - 26); ctx.lineTo(ax, cy - r - 10); ctx.closePath(); ctx.fill();
    }
    ctx.font = "700 " + Math.round(13 + p * 9) + "px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(10,16,26,0.72)";
    const label = (isNext ? "NEXT · " : "THEN · ") + g.kindName + "  " + Math.max(0, Math.round(ahead)) + " m";
    const tw = ctx.measureText(label).width + 18;
    ctx.fillRect(cx - tw / 2, cy - r - 52, tw, 24);
    ctx.fillStyle = isNext ? "#ffd75e" : "#cfeaff"; ctx.fillText(label, cx, cy - r - 35);
    ctx.restore();
  };
  const g2 = f.plan.gates[f.gateIdx + 1]; if (g2) drawGate(g2, false);
  const g1 = f.plan.gates[f.gateIdx]; if (g1) drawGate(g1, true);
};
FL.render.runway = function (ctx, W, H, f) {
  const horizon = H * 0.58 + f.pitch * 60;
  const remain = FL.clamp((f.plan.totalDist - f.dist) / 1400, 0, 1);
  const wNear = W * (0.34 - remain * 0.2), wFar = W * 0.035;
  const cx = W * 0.5 - f.x * W * 0.2;
  ctx.fillStyle = "#3c4148";
  ctx.beginPath();
  ctx.moveTo(cx - wFar, horizon + 8); ctx.lineTo(cx + wFar, horizon + 8);
  ctx.lineTo(cx + wNear, H); ctx.lineTo(cx - wNear, H); ctx.closePath(); ctx.fill();
  // threshold bars + centreline dashes rushing toward you
  ctx.fillStyle = "#f2f2ea";
  for (let i = -3; i <= 3; i++) if (i) ctx.fillRect(cx + i * wFar * 0.24 - 3, horizon + 12, 6, 16);
  for (let i = 0; i < 9; i++) {
    const p = ((i / 9 + (f.dist % 220) / 220) % 1);
    const y = horizon + 20 + p * p * (H - horizon - 30);
    const w = 3 + p * 13;
    ctx.fillRect(cx - w / 2, y, w, 6 + p * 26);
  }
  // edge lights, lit
  for (let i = 0; i < 8; i++) {
    const p = i / 8, y = horizon + 14 + p * p * (H - horizon - 20);
    const spread = FL.lerp(wFar, wNear, p);
    [-1, 1].forEach((s) => {
      ctx.fillStyle = "#ffd75e"; ctx.beginPath(); ctx.arc(cx + s * spread, y, 3 + p * 4, 0, 7); ctx.fill();
      ctx.fillStyle = "rgba(255,215,94,0.3)"; ctx.beginPath(); ctx.arc(cx + s * spread, y, 8 + p * 8, 0, 7); ctx.fill();
    });
  }
  // PAPI lights: two red two white = on glidepath
  const onPath = Math.abs(f.alt - remain * 320) < 70;
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = (i < 2) === onPath ? "#ff5c5c" : "#ffffff";
    ctx.beginPath(); ctx.arc(cx - wNear * 0.72 + i * 17, horizon + H * 0.16, 5, 0, 7); ctx.fill();
  }
  ctx.font = "700 15px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = "#ffe9b0";
  const dest = FL.data.fields.find((x) => x.id === f.sortie.to);
  ctx.fillText("RUNWAY " + dest.code + " · " + dest.name + " · " + Math.max(0, Math.round(f.plan.totalDist - f.dist)) + " m", cx, horizon - 14);
};
