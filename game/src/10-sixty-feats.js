// 60 feats: 12 feat families x 5 tiers, checked against real flight stats.
(function () {
  const fams = [
    ["gate", "Gate Runner", "gates", [10, 50, 150, 400, 1000]],
    ["sortie", "Ledger Pilot", "sorties", [1, 6, 12, 18, 24]],
    ["grease", "Greased It", "greased", [1, 5, 15, 30, 60]],
    ["contract", "Contract Keeper", "contracts", [1, 10, 30, 60, 96]],
    ["storm", "Front Rider", "fronts", [5, 25, 75, 200, 500]],
    ["low", "Under the Wire", "lowGates", [3, 15, 40, 100, 250]],
    ["calm", "Eye Finder", "eyeCalms", [1, 5, 12, 25, 50]],
    ["thermal", "Thermal Surfer", "thermals", [1, 8, 20, 45, 100]],
    ["refit", "Hangar Rat", "refits", [1, 5, 12, 25, 40]],
    ["plane", "Fleet Hand", "planesFlown", [1, 4, 8, 10, 12]],
    ["field", "Strip Collector", "fieldsLanded", [2, 9, 18, 27, 36]],
    ["coin", "Ledger Rich", "coinsEarned", [200, 1000, 3000, 8000, 20000]],
  ];
  FL.data.feats = [];
  fams.forEach(([id, name, stat, tiers]) => {
    tiers.forEach((need, t) => FL.data.feats.push({
      id: id + t, family: id, name: name + " " + ["I", "II", "III", "IV", "V"][t], stat, need,
    }));
  });
})();
