// STORM LEDGER — 66 Crew and Dispatchers
// The people who load, launch, and talk you home through the fronts.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.crewAndDispatchers = [
    { id: "mara", name: "Mara Voss", role: "dispatcher", home: "Ledger Heights", trait: "unflappable", bonus: "route-risk -1", line: "Winds noted. Go when ready." },
    { id: "tobin", name: "Tobin Reed", role: "loader", home: "Amber Fields", trait: "meticulous", bonus: "cargo-damage -20%", line: "Sealed, weighed, blessed." },
    { id: "sable", name: "Sable Iwu", role: "navigator", home: "Flipgate Chain", trait: "flip-counting", bonus: "ring-bonus +10%", line: "Three flips to the tower. Trust me." },
    { id: "corin", name: "Corin Hale", role: "mechanic", home: "Cinder Coast", trait: "ash-proof", bonus: "repair-cost -15%", line: "She'll fly. She always flies." },
    { id: "wren", name: "Wren Okafor", role: "dispatcher", home: "Pale Estuary", trait: "fog-reader", bonus: "fog-penalty halved", line: "I can hear the shoreline." },
    { id: "joss", name: "Joss Marlin", role: "spotter", home: "Mirror Sound", trait: "hawk-eyed", bonus: "shear-warning early", line: "Crosswind in ninety seconds." },
    { id: "petra", name: "Petra Lind", role: "quartermaster", home: "Brine Flats", trait: "thrifty", bonus: "fuel -10%", line: "Every drop accounted for." },
    { id: "hollis", name: "Hollis Grey", role: "dispatcher", home: "Howling Shelf", trait: "storm-born", bonus: "storm-pay +15%", line: "Front's early. So are we." },
    { id: "nina", name: "Nina Castell", role: "medic", home: "Vesperine Narrows", trait: "calm-hands", bonus: "crew-fatigue -25%", line: "Breathe. Then throttle." },
    { id: "ezra", name: "Ezra Quill", role: "archivist", home: "Ledger Heights", trait: "total-recall", bonus: "codex-xp +20%", line: "It's in the ledger. Page nine." }
  ];
  FL.sys.crewByRole = function (role) {
    return FL.data.crewAndDispatchers.filter(function (c) { return c.role === role; });
  };
})();
