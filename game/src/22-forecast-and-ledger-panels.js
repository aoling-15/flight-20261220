// Side panels on the flight screen: NEXT/THEN forecast (the exact wind),
// contract clauses with live ticks, flight log, and the counts strip.
FL.render.panels = function (ctx, W, H, f) {
  ctx.save();
  const box = (x, y, w, h, title) => {
    ctx.fillStyle = "rgba(8,14,24,0.8)"; ctx.strokeStyle = "rgba(255,215,94,0.5)"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffd75e"; ctx.font = "800 12px system-ui"; ctx.textAlign = "left";
    ctx.fillText(title, x + 12, y + 20);
  };
  // forecast panel, top-left
  box(18, 14, 348, 118, "◆ STORM FORECAST — PRINTED = FLOWN");
  ctx.font = "600 14.5px system-ui";
  const g1 = f.plan.gates[f.gateIdx], g2 = f.plan.gates[f.gateIdx + 1];
  ctx.fillStyle = "#ffe9b0";
  ctx.fillText("NEXT  " + (g1 ? FL.sys.forecastText(g1) : "runway ahead — land her"), 30, 58);
  ctx.fillStyle = "#a0dcff";
  ctx.fillText("THEN  " + (g2 ? FL.sys.forecastText(g2) : "—"), 30, 84);
  ctx.fillStyle = "#dcecf4"; ctx.font = "600 13px system-ui";
  ctx.fillText("Wind on you now: " + (f.windNow.x >= 0 ? "→ " : "← ") + Math.abs(f.windNow.x).toFixed(1) +
    " m/s · " + (f.windNow.y >= 0 ? "lift +" : "sink ") + Math.abs(f.windNow.y).toFixed(1), 30, 110);
  // contract panel, top-right
  box(W - 366, 14, 348, 118, "▤ CONTRACT LEDGER — " + f.sortie.name.split("—")[1].trim().toUpperCase());
  ctx.font = "600 12.5px system-ui";
  FL.data.contracts.filter((c) => c.sortie === f.sortie.n).forEach((c, i) => {
    const ok = c.clause === "ontime" ? f.t <= f.sortie.parSec
      : c.clause === "gentle" ? true
      : c.clause === "low" ? f.lowGates >= 3
      : f.misses === 0 && f.stalls === 0;
    ctx.fillStyle = ok ? "#8fe6a8" : "#ffb0a0";
    ctx.fillText((ok ? "✓ " : "· ") + c.clauseName + " — " + c.rule + "  (" + c.pay + "c)", W - 354, 56 + i * 20);
  });
  // progress + log, bottom-left / bottom-right
  box(18, H - 172, 300, 132, "GATES " + f.hits + "✓ / " + f.misses + "✗  ·  " + Math.min(f.gateIdx + 1, f.plan.gates.length) + " OF " + f.plan.gates.length);
  ctx.fillStyle = "rgba(255,255,255,0.15)"; ctx.fillRect(30, H - 136, 276, 12);
  ctx.fillStyle = "#ffd75e"; ctx.fillRect(30, H - 136, 276 * FL.clamp(f.dist / f.plan.totalDist, 0, 1), 12);
  ctx.font = "600 12.5px system-ui"; ctx.fillStyle = "#dcecf4";
  ctx.fillText("Time " + f.t.toFixed(0) + "s / par " + f.sortie.parSec + "s · " + f.plane.name, 30, H - 106);
  f.plan.gates.forEach((g, i) => {
    ctx.fillStyle = g.state === "hit" ? "#3dff7a" : g.state === "missed" ? "#ff5c5c" : i === f.gateIdx ? "#ffd75e" : "rgba(255,255,255,0.35)";
    ctx.beginPath(); ctx.arc(40 + i * 22, H - 76, 7, 0, 7); ctx.fill();
  });
  box(W - 318, H - 172, 300, 132, "FLIGHT LOG");
  ctx.font = "600 12px system-ui"; ctx.fillStyle = "#dcecf4";
  f.log.slice(-5).forEach((line, i) => ctx.fillText(line.slice(0, 40), W - 306, H - 128 + i * 19));
  ctx.restore();
};
FL.render.countsBar = function (ctx, W, H) {
  ctx.save();
  ctx.fillStyle = "rgba(6,10,18,0.92)"; ctx.fillRect(0, H - 30, W, 30);
  ctx.fillStyle = "#ffd75e"; ctx.font = "800 14.5px system-ui"; ctx.textAlign = "center";
  ctx.fillText(FL.countsStrip(), W / 2, H - 10);
  ctx.restore();
};
