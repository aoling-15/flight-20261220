// STORM LEDGER — 67 Mail Sorting Hubs
// Sorting hubs where post changes planes, seals, and jurisdictions.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.mailSortingHubs = [
    { id: "hub-ledger", name: "Ledger Central", region: "Ledger Heights", capacity: 900, turnaroundHrs: 2, specialty: "audit mail", fee: 12 },
    { id: "hub-vesper", name: "Vesperine Exchange", region: "Vesperine Narrows", capacity: 650, turnaroundHrs: 3, specialty: "evening post", fee: 9 },
    { id: "hub-mirror", name: "Mirror Sound Depot", region: "Mirror Sound", capacity: 420, turnaroundHrs: 4, specialty: "fragile optics", fee: 14 },
    { id: "hub-cinder", name: "Cinder Coast Forge-Post", region: "Cinder Coast", capacity: 380, turnaroundHrs: 5, specialty: "heavy freight", fee: 16 },
    { id: "hub-pale", name: "Pale Estuary Relay", region: "Pale Estuary", capacity: 300, turnaroundHrs: 6, specialty: "fog routing", fee: 11 },
    { id: "hub-flip", name: "Flipgate Turntable", region: "Flipgate Chain", capacity: 540, turnaroundHrs: 2, specialty: "inverted cargo", fee: 18 },
    { id: "hub-howl", name: "Howling Shelf Strongroom", region: "Howling Shelf", capacity: 260, turnaroundHrs: 8, specialty: "emergency dispatch", fee: 25 },
    { id: "hub-brine", name: "Brine Flats Counting House", region: "Brine Flats", capacity: 470, turnaroundHrs: 3, specialty: "contracts", fee: 10 },
    { id: "hub-amber", name: "Amber Fields Grange Post", region: "Amber Fields", capacity: 350, turnaroundHrs: 4, specialty: "seed & catalogues", fee: 6 },
    { id: "hub-orphan", name: "Orphan Drop", region: "Unmapped Reaches", capacity: 60, turnaroundHrs: 24, specialty: "no questions", fee: 40 }
  ];
  FL.sys.fastestHub = function (minCapacity) {
    var ok = FL.data.mailSortingHubs.filter(function (h) { return h.capacity >= minCapacity; });
    ok.sort(function (a, b) { return a.turnaroundHrs - b.turnaroundHrs || a.fee - b.fee; });
    return ok.length ? ok[0] : null;
  };
})();
