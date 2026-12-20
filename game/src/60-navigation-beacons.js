// STORM LEDGER — 60 Navigation Beacons
// Radio beacons marking routes through the storm country.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.navigationBeacons = [
    { ident: "KST", name: "Kestrel", type: "VOR", freq: "112.30", rangeNm: 120, sector: "Narrows" },
    { ident: "VSP", name: "Vesper", type: "VOR/DME", freq: "114.70", rangeNm: 150, sector: "Narrows" },
    { ident: "GLM", name: "Gloaming", type: "NDB", freq: "362", rangeNm: 75, sector: "Coast" },
    { ident: "THN", name: "Thorn", type: "VOR", freq: "110.10", rangeNm: 100, sector: "Highlands" },
    { ident: "MRW", name: "Marrow", type: "DME", freq: "117.90", rangeNm: 130, sector: "Highlands" },
    { ident: "SLK", name: "Saltlick", type: "NDB", freq: "248", rangeNm: 60, sector: "Flats" },
    { ident: "ORB", name: "Orbital", type: "VOR/DME", freq: "115.40", rangeNm: 160, sector: "Flats" },
    { ident: "WCK", name: "Wick", type: "NDB", freq: "415", rangeNm: 50, sector: "Coast" },
    { ident: "ANV", name: "Anvil", type: "VOR", freq: "113.60", rangeNm: 140, sector: "Storm Belt" },
    { ident: "LED", name: "Ledger", type: "VOR/DME", freq: "116.20", rangeNm: 180, sector: "Storm Belt" },
    { ident: "HBR", name: "Harbor", type: "ILS", freq: "109.30", rangeNm: 25, sector: "Coast" },
    { ident: "PIN", name: "Pinnacle", type: "NDB", freq: "520", rangeNm: 90, sector: "Highlands" }
  ];
  // Pure helper: beacons in a sector, longest range first.
  FL.sys.beaconsInSector = function (sector) {
    return FL.data.navigationBeacons
      .filter(function (b) { return b.sector === sector; })
      .sort(function (a, b) { return b.rangeNm - a.rangeNm; });
  };
})();
