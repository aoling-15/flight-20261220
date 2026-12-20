// 24 sorties: 6 regions x 4 legs. Each leg flies field to field through
// forecast gates, then a graded landing on the destination strip.
(function () {
  const legNames = ["First Front", "The Long Gust", "Eye of It", "Ledger Run"];
  FL.data.sorties = [];
  FL.data.regions.forEach((reg, ri) => {
    for (let leg = 0; leg < 4; leg++) {
      const n = ri * 4 + leg;
      const from = FL.data.fields[ri * 6 + leg];
      const to = FL.data.fields[ri * 6 + ((leg + 2) % 6)];
      FL.data.sorties.push({
        id: "so" + n, n, region: reg.id, leg, name: reg.name + " — " + legNames[leg],
        from: from.id, to: to.id, gates: 6 + leg * 2 + (ri % 3),
        parSec: 95 + leg * 35 + ri * 6, windMul: reg.wind * (0.8 + leg * 0.22),
        seed: 20261220 + n * 7919,
      });
    }
  });
})();
