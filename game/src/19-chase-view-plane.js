// Chase view: the aircraft in frame, banking and pitching with the physics,
// prop blur, lit nav lights, contract cargo crate slung under the fuselage.
FL.render.plane = function (ctx, W, H, f, t) {
  const px = W * 0.5 + f.x * W * 0.16 + (f.shake ? (Math.random() - 0.5) * f.shake * 14 : 0);
  const py = H * 0.62 - f.pitch * 90 + Math.sin(t * 2.1) * 3;
  const s = 0.92, hue = f.plane.hue;
  ctx.save(); ctx.translate(px, py); ctx.rotate(f.roll * 0.85); ctx.scale(s, s);
  // shadow of wings on haze
  ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.beginPath(); ctx.ellipse(6, 46, 120, 13, 0, 0, 7); ctx.fill();
  // main wing
  const wingGrad = ctx.createLinearGradient(-150, 0, 150, 0);
  wingGrad.addColorStop(0, "hsl(" + hue + ",55%,34%)"); wingGrad.addColorStop(0.5, "hsl(" + hue + ",65%,52%)"); wingGrad.addColorStop(1, "hsl(" + hue + ",55%,34%)");
  ctx.fillStyle = wingGrad;
  ctx.beginPath();
  ctx.moveTo(-152, 6); ctx.quadraticCurveTo(-70, -12, -16, -4); ctx.lineTo(16, -4);
  ctx.quadraticCurveTo(70, -12, 152, 6); ctx.quadraticCurveTo(70, 16, 16, 12); ctx.lineTo(-16, 12);
  ctx.quadraticCurveTo(-70, 16, -152, 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(20,16,10,0.55)"; ctx.lineWidth = 2; ctx.stroke();
  // wing stripes + roundels
  ctx.fillStyle = "rgba(255,244,214,0.9)";
  [-118, 104].forEach((x) => ctx.fillRect(x, -2, 14, 12));
  [-86, 72].forEach((x) => { ctx.beginPath(); ctx.arc(x, 3, 9, 0, 7); ctx.fillStyle = "#f4e3b2"; ctx.fill();
    ctx.beginPath(); ctx.arc(x, 3, 5, 0, 7); ctx.fillStyle = "hsl(" + hue + ",70%,40%)"; ctx.fill(); });
  // fuselage
  const fus = ctx.createLinearGradient(0, -34, 0, 30);
  fus.addColorStop(0, "hsl(" + hue + ",60%,58%)"); fus.addColorStop(1, "hsl(" + hue + ",60%,30%)");
  ctx.fillStyle = fus;
  ctx.beginPath(); ctx.ellipse(0, 0, 21, 42, 0, 0, 7); ctx.fill(); ctx.stroke();
  // canopy, lit
  ctx.fillStyle = "rgba(190,230,255,0.95)";
  ctx.beginPath(); ctx.ellipse(0, -14, 12, 17, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.beginPath(); ctx.ellipse(-4, -20, 4, 8, -0.4, 0, 7); ctx.fill();
  // tail fin + tailplane
  ctx.fillStyle = "hsl(" + hue + ",60%,42%)";
  ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(-6, 52); ctx.lineTo(6, 52); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-46, 44); ctx.quadraticCurveTo(0, 34, 46, 44); ctx.quadraticCurveTo(0, 54, -46, 44); ctx.fill();
  // cargo crate (the contract) under the belly
  ctx.fillStyle = "#8a6238"; ctx.fillRect(-13, 14, 26, 18);
  ctx.strokeStyle = "#5e4020"; ctx.strokeRect(-13, 14, 26, 18);
  ctx.beginPath(); ctx.moveTo(-13, 14); ctx.lineTo(13, 32); ctx.moveTo(13, 14); ctx.lineTo(-13, 32); ctx.stroke();
  // prop blur disc at the nose
  ctx.fillStyle = "rgba(240,240,235,0.20)"; ctx.beginPath(); ctx.ellipse(0, -44, 34, 7, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(240,240,235,0.4)"; ctx.beginPath(); ctx.ellipse(0, -44, 34, 7, 0, 0, 7); ctx.stroke();
  // nav lights: red left, green right, strobe
  const blink = Math.sin(t * 6) > 0.72;
  [["#ff4b4b", -152, 6], ["#3dff7a", 152, 6]].forEach(([c, x, y]) => {
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.fill();
    ctx.fillStyle = c + "55"; ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill();
  });
  if (blink) { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(0, 50, 5, 0, 7); ctx.fill(); }
  ctx.restore();
  return { px, py };
};
