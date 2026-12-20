// Counts are computed from the data tables, never hand-written, and the
// self-check throws if any advertised number stops being true.
FL.counts = function () {
  const d = FL.data;
  return {
    sorties: d.sorties.length, fields: d.fields.length, planes: d.planes.length,
    fronts: d.fronts.length, contracts: d.contracts.length, refits: d.refits.length,
    feats: d.feats.length, regions: d.regions.length,
    gates: d.sorties.reduce((a, s) => a + s.gates, 0),
  };
};
FL.checkCounts = function () {
  const c = FL.counts();
  const want = { sorties: 24, fields: 36, planes: 12, fronts: 48, contracts: 96, refits: 40, feats: 60 };
  for (const k in want) if (c[k] !== want[k]) throw new Error("count " + k + " = " + c[k] + ", want " + want[k]);
  const ids = new Set();
  [...FL.data.fields, ...FL.data.planes, ...FL.data.fronts, ...FL.data.contracts, ...FL.data.refits, ...FL.data.feats]
    .forEach((x) => { if (ids.has(x.id)) throw new Error("dup id " + x.id); ids.add(x.id); });
  return c;
};
FL.countsStrip = function () {
  const c = FL.counts();
  return c.sorties + " SORTIES · " + c.fields + " FIELDS · " + c.planes + " PLANES · " + c.fronts +
    " STORM FRONTS · " + c.contracts + " CONTRACTS · " + c.refits + " REFITS · " + c.feats + " FEATS · " + c.gates + " FORECAST GATES";
};
