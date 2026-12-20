// Recognisable terrain: three parallax ridge layers shaped by region kind
// (coast water, mesa steps, fjord walls, steppe, volcano cone, polar shelf),
// plus a ground grid rushing below so speed reads at a glance.
FL.render.terrain = function (ctx, W, H, reg, f) {
  const horizon = H * 0.58 + f.pitch * 60;
  const layers = [
    { col: reg.far, amp: 74, base: horizon, speed: 0.12, seed: 3 },
    { col: reg.mid, amp: 96, base: horizon + H * 0.07, speed: 0.3, seed: 7 },
    { col: reg.near, amp: 70, base: horizon + H * 0.17, speed: 0.65, seed: 13 },
  ];
  layers.forEach((L, li) => {
    ctx.fillStyle = L.col; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 16) {
      const u = (x + f.dist * L.speed + f.x * 90 * (li + 1)) / 190;
      let h = Math.sin(u * 1.7 + L.seed) * 0.55 + Math.sin(u * 4.3 + L.seed * 2) * 0.3 + Math.sin(u * 9.1) * 0.15;
      if (reg.terrain === "mesa") h = Math.round(h * 2.4) / 2.4;                 // stepped mesas
      if (reg.terrain === "fjord") h = Math.abs(h) * 1.5 - 0.25;                 // steep walls
      if (reg.terrain === "steppe" || reg.terrain === "polar") h *= 0.32;       // flat lands
      if (reg.terrain === "volcano" && li === 0) h += Math.max(0, 1 - Math.abs(((u % 6) - 3)) / 1.4) * 1.5; // cone
      ctx.lineTo(x, L.base - (h * 0.5 + 0.5) * L.amp);
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  });
  if (reg.terrain === "coast" || reg.terrain === "fjord") { // water sheen
    ctx.fillStyle = "rgba(120,190,220,0.5)";
    ctx.fillRect(0, horizon + H * 0.1, W * 0.42, H * 0.05);
    ctx.fillStyle = "rgba(255,240,200,0.55)";
    for (let i = 0; i < 26; i++) ctx.fillRect((i * 61 + f.dist * 0.4) % (W * 0.42), horizon + H * 0.1 + (i % 5) * 7, 22, 2);
  }
  // ground speed lines
  ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const p = ((i / 12 + (f.dist % 300) / 300) % 1);
    const y = horizon + H * 0.2 + p * p * H * 0.24;
    ctx.moveTo(W * 0.5 - p * W * 0.55, y); ctx.lineTo(W * 0.5 + p * W * 0.55, y);
  }
  ctx.stroke();
};
