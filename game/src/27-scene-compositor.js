// Scene compositor: sky, terrain, rings/runway, plane, HUD, panels, counts.
// Every flight frame and every screenshot goes through this one path.
FL.render.scene = function (canvas, f, t) {
  const ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
  const reg = FL.data.regions.find((r) => r.id === f.sortie.region);
  const g = f.plan.gates[f.gateIdx];
  const storm = g ? FL.clamp(Math.abs(g.windX) / 10, 0.15, 1) : 0.3;
  FL.render.sky(ctx, W, H, reg, t, storm);
  FL.render.terrain(ctx, W, H, reg, f);
  if (f.phase === "final" || f.phase === "landed") FL.render.runway(ctx, W, H, f);
  else FL.render.gates(ctx, W, H, f);
  FL.render.plane(ctx, W, H, f, t);
  FL.render.panels(ctx, W, H, f);
  FL.render.hud(ctx, W, H, f);
  FL.render.countsBar(ctx, W, H);
  if (f.phase === "final") {
    ctx.save(); ctx.textAlign = "center";
    ctx.fillStyle = "rgba(8,14,24,0.85)"; ctx.beginPath(); ctx.roundRect(W / 2 - 330, 148, 660, 46, 10); ctx.fill();
    ctx.fillStyle = "#ffd75e"; ctx.font = "800 19px system-ui";
    ctx.fillText("FINAL — centre her, sink under 2.5 m/s, press L or tap LAND at the strip", W / 2, 178);
    ctx.restore();
  }
};
