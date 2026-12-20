// The forecast engine: a sortie's gates and their exact wind vectors are
// generated once from the seed. The NEXT / THEN panel prints these numbers;
// the physics applies these same numbers at the gate. No surprises.
FL.sys.makeFlightPlan = function (sortie) {
  const r = FL.rng(sortie.seed);
  const kinds = FL.data.frontKinds;
  const gates = [];
  for (let i = 0; i < sortie.gates; i++) {
    const kind = kinds[Math.floor(r() * kinds.length)];
    const dir = r() < 0.5 ? -1 : 1;
    gates.push({
      i, kind: kind.id, kindName: kind.name,
      x: FL.range(r, -0.62, 0.62),          // lateral offset, -1..1
      alt: FL.range(r, 140, 780),           // gate centre altitude, m
      radius: FL.range(r, 95, 150),
      windX: +(dir * kind.push * FL.range(r, 3, 9) * sortie.windMul).toFixed(1), // m/s, exact
      windY: +(kind.lift * FL.range(r, 1.5, 4.5) * sortie.windMul).toFixed(1),
      head: kind.id === "head" ? +(FL.range(r, 4, 10) * sortie.windMul).toFixed(1)
        : kind.id === "tail" ? -+(FL.range(r, 4, 10) * sortie.windMul).toFixed(1) : 0,
      dist: 900 + i * 850,                  // metres from departure
      state: "ahead",                       // ahead | hit | missed
    });
  }
  return { sortie, gates, totalDist: 900 + sortie.gates * 850 + 1400 };
};
FL.sys.forecastText = function (g) {
  if (!g) return "—";
  const side = g.windX === 0 ? "calm" : (g.windX > 0 ? "push → " : "push ← ") + Math.abs(g.windX).toFixed(1) + " m/s";
  const vert = g.windY === 0 ? "" : (g.windY > 0 ? " · lift +" : " · sink ") + Math.abs(g.windY).toFixed(1);
  const head = g.head ? (g.head > 0 ? " · head " : " · tail ") + Math.abs(g.head).toFixed(1) : "";
  return g.kindName + ": " + side + vert + head;
};
