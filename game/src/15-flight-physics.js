// Flight physics: pitch / roll / throttle, stall, gate crossing with the
// forecast wind applied verbatim, then the landing flare.
FL.sys.newFlight = function (sortie, plane, mods) {
  const plan = FL.sys.makeFlightPlan(sortie);
  return {
    sortie, plane, mods, plan, t: 0, dist: 0, x: 0, alt: 320, speed: plane.cruise,
    pitch: 0, roll: 0, throttle: 0.62, heading: 90, vspeed: 0,
    gateIdx: 0, hits: 0, misses: 0, lowGates: 0, stalls: 0, stalled: false,
    phase: "fly", log: [], shake: 0, windNow: { x: 0, y: 0 },
  };
};
FL.sys.stepFlight = function (f, input, dt) {
  const p = f.plane, m = f.mods;
  f.t += dt;
  const agility = p.agility + m.agility, stability = p.stability + m.stability;
  f.roll = FL.lerp(f.roll, input.roll * 0.9, Math.min(1, dt * 3.2 * agility));
  f.pitch = FL.lerp(f.pitch, input.pitch * 0.55, Math.min(1, dt * 2.6 * agility));
  f.throttle = FL.clamp(f.throttle + input.throttle * dt * 0.5, 0.15, 1);
  const targetSpeed = (p.cruise + m.cruise) * (0.45 + f.throttle * 0.85) - f.pitch * 26;
  f.speed = FL.lerp(f.speed, targetSpeed, Math.min(1, dt * 0.55));
  const stallSpeed = p.stall;
  const wasStalled = f.stalled;
  f.stalled = f.speed < stallSpeed;
  if (f.stalled && !wasStalled) { f.stalls++; f.log.push("STALL — nose down, add power"); }
  // Wind from the nearest gate bleeds in as you approach it: forecast first.
  const g = f.plan.gates[f.gateIdx];
  let wx = 0, wy = 0;
  if (g) {
    const prox = FL.clamp(1 - Math.abs(g.dist - f.dist) / 420, 0, 1);
    wx = g.windX * prox; wy = g.windY * prox;
    if (g.head) f.speed -= g.head * prox * dt * 0.35;
  }
  f.windNow = { x: wx, y: wy };
  const lift = f.stalled ? -9 : f.pitch * f.speed * 0.16;
  f.vspeed = lift + wy;
  f.alt = FL.clamp(f.alt + f.vspeed * dt, 0, p.ceiling);
  f.x += (Math.sin(f.roll) * f.speed * 0.55 + wx * (1.6 - stability * 0.5)) * dt / 60;
  f.x = FL.clamp(f.x, -1.25, 1.25);
  f.heading = 90 + f.roll * 38 + wx * 0.6;
  f.dist += f.speed * dt;
  f.shake = Math.max(0, f.shake - dt * 2) + (Math.abs(wx) > 4 ? dt * 0.35 : 0);
  // Gate crossing
  if (g && f.dist >= g.dist) {
    const dx = (f.x - g.x) * 220, dy = f.alt - g.alt;
    const off = Math.hypot(dx, dy);
    if (off <= g.radius) {
      g.state = "hit"; f.hits++;
      if (f.alt < 300) f.lowGates++;
      f.log.push("Gate " + (g.i + 1) + " threaded (" + g.kindName + ", forecast held)");
      FL.audio.gate();
    } else {
      g.state = "missed"; f.misses++;
      f.log.push("Gate " + (g.i + 1) + " missed by " + Math.round(off - g.radius) + " m");
      FL.audio.miss();
    }
    f.gateIdx++;
    if (f.gateIdx >= f.plan.gates.length) f.phase = "final";
  }
  if (f.alt <= 0 && f.phase === "fly") { f.alt = 0; f.phase = "crashed"; }
  return f;
};
