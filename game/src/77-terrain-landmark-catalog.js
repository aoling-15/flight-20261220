// STORM LEDGER — 77 terrain landmark catalog: peaks, towers, and beacons.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.terrainLandmarkCatalog = [
    { id: "ledgerPeak", name: "Ledger Peak", kind: "peak", heightFt: 6840, x: -4200, z: -6800, radius: 900, beacon: "white", note: "Snow cap visible 40 nm" },
    { id: "widowSpire", name: "Widow Spire", kind: "peak", heightFt: 5920, x: 3600, z: -5400, radius: 620, beacon: "red", note: "Sheer east face, downdrafts" },
    { id: "harborLight", name: "Harbor Light", kind: "lighthouse", heightFt: 180, x: 1200, z: 6400, radius: 90, beacon: "green", note: "Two flashes every 9 s" },
    { id: "radioMast", name: "Kestrel Radio Mast", kind: "mast", heightFt: 640, x: -1800, z: 2200, radius: 60, beacon: "red", note: "Guy wires unmarked" },
    { id: "grainSilos", name: "Twin Grain Silos", kind: "silo", heightFt: 210, x: 2600, z: 900, radius: 140, beacon: "amber", note: "Best VFR checkpoint south" },
    { id: "viaduct", name: "Narrows Viaduct", kind: "bridge", heightFt: 320, x: -600, z: -2600, radius: 480, beacon: "white", note: "Deck 90 ft over the strait" },
    { id: "waterTower", name: "Milltown Water Tower", kind: "tower", heightFt: 260, x: 800, z: -900, radius: 80, beacon: "red", note: "Painted with a mail horn" },
    { id: "windFarm", name: "Gale Ridge Turbines", kind: "turbine", heightFt: 410, x: -5200, z: 1400, radius: 1100, beacon: "red", note: "Wake turbulence downwind" },
    { id: "observatory", name: "Cinder Observatory", kind: "dome", heightFt: 1180, x: 4800, z: -1600, radius: 200, beacon: "blue", note: "Dome glints at dawn" },
    { id: "smokestack", name: "Foundry Stack", kind: "stack", heightFt: 520, x: 1900, z: 3400, radius: 70, beacon: "red", note: "Smoke shows surface wind" },
    { id: "cathedral", name: "Ledger Cathedral", kind: "spire", heightFt: 340, x: -300, z: 300, radius: 110, beacon: "amber", note: "Town centre reference" },
    { id: "damWall", name: "Vesper Dam", kind: "dam", heightFt: 460, x: -3400, z: -1200, radius: 700, beacon: "white", note: "Spillway mist in spring" }
  ];
  FL.sys.landmarksTallerThan = function (feet) {
    return FL.data.terrainLandmarkCatalog.filter(function (l) { return l.heightFt > feet; });
  };
})();
