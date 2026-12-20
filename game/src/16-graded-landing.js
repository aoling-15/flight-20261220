// Graded landing: sink rate, centreline, touchdown speed and float are
// scored separately and summed into a letter grade in the ledger.
FL.sys.gradeLanding = function (f) {
  const sink = Math.abs(Math.min(0, f.vspeed));
  const centre = Math.abs(f.x);
  const speedErr = Math.abs(f.speed - f.plane.stall * 1.35);
  const sinkScore = FL.clamp(40 - sink * 9, 0, 40);
  const centreScore = FL.clamp(30 - centre * 42, 0, 30);
  const speedScore = FL.clamp(30 - speedErr * 1.1, 0, 30);
  const total = Math.round(sinkScore + centreScore + speedScore);
  const grade = total >= 92 ? "S" : total >= 82 ? "A" : total >= 68 ? "B" : total >= 52 ? "C" : total >= 36 ? "D" : "F";
  const word = total >= 92 ? "Greased it. The ledger purrs." : total >= 82 ? "A landing to sign your name to."
    : total >= 68 ? "Firm, honest, walked away." : total >= 52 ? "The cargo felt that one."
    : total >= 36 ? "Any landing you can bill for…" : "The strip collects its fee in bent metal.";
  return { sink: +sink.toFixed(1), centre: +centre.toFixed(2), speed: Math.round(f.speed),
    sinkScore: Math.round(sinkScore), centreScore: Math.round(centreScore), speedScore: Math.round(speedScore),
    total, grade, word, greased: sink < 1.2 && centre < 0.18 };
};
FL.sys.settleSortie = function (f, landing) {
  const L = FL.ledger, s = f.sortie;
  const contracts = FL.data.contracts.filter((c) => c.sortie === s.n);
  const done = [];
  contracts.forEach((c) => {
    const ok = c.clause === "ontime" ? f.t <= s.parSec
      : c.clause === "gentle" ? landing.sink < 2.5
      : c.clause === "low" ? f.lowGates >= 3
      : f.misses === 0 && f.stalls === 0;
    if (ok) done.push(c);
  });
  const gatePay = f.hits * 18;
  const contractPay = done.reduce((a, c) => a + c.pay, 0);
  const gradePay = Math.round(landing.total * 1.2);
  const total = gatePay + contractPay + gradePay;
  L.coins += total; L.stats.coinsEarned += total;
  L.stats.gates += f.hits; L.stats.sorties += 1; L.stats.contracts += done.length;
  L.stats.fronts += f.plan.gates.length; L.stats.lowGates += f.lowGates;
  L.stats.eyeCalms += f.plan.gates.filter((g) => g.kind === "eye" && g.state === "hit").length;
  L.stats.thermals += f.plan.gates.filter((g) => g.kind === "thermal" && g.state === "hit").length;
  if (landing.greased) L.stats.greased += 1;
  L.fieldsSeen[s.to] = 1; L.stats.fieldsLanded = Object.keys(L.fieldsSeen).length;
  if (!L.grades[s.id] || landing.total > L.grades[s.id].total) L.grades[s.id] = landing;
  L.unlocked = Math.max(L.unlocked, Math.min(24, s.n + 2));
  L.save();
  return { done, gatePay, contractPay, gradePay, total };
};
