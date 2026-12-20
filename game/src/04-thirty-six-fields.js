// 36 airfields: 6 regions x 6 fields, generated from real name parts.
(function () {
  const heads = ["Kestrel", "Harbor", "Lantern", "Cinder", "Gull", "Vesper", "Amber", "Ash", "White", "Storm", "Ledger", "Compass"];
  const tails = ["Field", "Strip", "Aerodrome", "Landing", "Port", "Flats"];
  const surfaces = ["grass", "gravel", "tarmac", "ice", "sand", "boardwalk"];
  FL.data.fields = [];
  FL.data.regions.forEach((reg, ri) => {
    for (let i = 0; i < 6; i++) {
      const n = ri * 6 + i;
      FL.data.fields.push({
        id: "fld" + n, region: reg.id,
        name: heads[(n * 5 + ri) % 12] + " " + tails[(n * 7 + i) % 6],
        code: (reg.id.slice(0, 2) + (n + 10)).toUpperCase(),
        surface: surfaces[(n + ri) % 6],
        runwayM: 620 + ((n * 137) % 900),
        elevationM: 12 + ((n * 89) % 1400),
      });
    }
  });
})();
