// Sky gradient, low sun, storm cloud bank and rain streaks per region.
FL.render.sky = function (ctx, W, H, reg, t, storm) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, reg.sky[0]); g.addColorStop(0.62, reg.sky[1]); g.addColorStop(1, reg.mid);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // low sun with halo
  const sx = W * 0.78, sy = H * 0.34;
  const halo = ctx.createRadialGradient(sx, sy, 4, sx, sy, 150);
  halo.addColorStop(0, "rgba(255,236,190,0.95)"); halo.addColorStop(0.25, "rgba(255,205,130,0.55)"); halo.addColorStop(1, "rgba(255,205,130,0)");
  ctx.fillStyle = halo; ctx.fillRect(sx - 160, sy - 160, 320, 320);
  ctx.fillStyle = "#fff3d6"; ctx.beginPath(); ctx.arc(sx, sy, 26, 0, 7); ctx.fill();
  // storm cloud bank, left, boiling slowly
  ctx.fillStyle = "rgba(38,42,58,0.88)";
  for (let i = 0; i < 9; i++) {
    const cx = W * 0.06 + i * W * 0.055 + Math.sin(t * 0.3 + i) * 6;
    const cy = H * 0.13 + (i % 3) * 16;
    ctx.beginPath(); ctx.ellipse(cx, cy, 95 - (i % 3) * 14, 34, 0, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "rgba(255,214,150,0.35)";
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(W * 0.06 + i * W * 0.055, H * 0.13 + (i % 3) * 16 + 26, 80, 10, 0, 0, 7); ctx.fill(); }
  if (storm > 0.25) { // rain streaks under the front
    ctx.strokeStyle = "rgba(210,228,240," + (0.35 * storm) + ")"; ctx.lineWidth = 1.4; ctx.beginPath();
    for (let i = 0; i < 70; i++) {
      const x = ((i * 173 + t * 620) % W), y = ((i * 97 + t * 900) % (H * 0.7));
      ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 22);
    }
    ctx.stroke();
  }
};
