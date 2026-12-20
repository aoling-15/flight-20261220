// STORM LEDGER — 69 Insurance and Repairs
// Policies and repair services that keep a bent plane (and pilot) solvent.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.insuranceAndRepairs = [
    { id: "pol-basic", kind: "policy", name: "Basic Hull Cover", premium: 80, covers: "hull 50%", excess: 100, note: "No storm clauses. Read twice." },
    { id: "pol-storm", kind: "policy", name: "Storm Front Cover", premium: 220, covers: "hull 80% + weather", excess: 150, note: "The Howling Shelf standard." },
    { id: "pol-cargo", kind: "policy", name: "Sealed Cargo Cover", premium: 140, covers: "cargo 100%", excess: 50, note: "Seals must arrive unbroken." },
    { id: "pol-orphan", kind: "policy", name: "Orphan Route Waiver", premium: 400, covers: "hull 60%, no questions", excess: 300, note: "Signed in pencil, honoured in full." },
    { id: "rep-patch", kind: "repair", name: "Canvas Patch", cost: 60, hours: 1, restores: "hull +15", note: "Ugly, honest, airborne." },
    { id: "rep-spar", kind: "repair", name: "Spar Replacement", cost: 260, hours: 6, restores: "hull +45", note: "Corin signs the spar." },
    { id: "rep-engine", kind: "repair", name: "Engine Overhaul", cost: 700, hours: 24, restores: "engine full", note: "Sounds like a new season." },
    { id: "rep-rings", kind: "repair", name: "Ring Alignment", cost: 180, hours: 4, restores: "flip stability", note: "Vertigo sold separately." },
    { id: "rep-ice", kind: "repair", name: "De-icing Rig Fit", cost: 320, hours: 8, restores: "icing immunity (season)", note: "Ledger Heights approved." },
    { id: "rep-full", kind: "repair", name: "Ledger Rebuild", cost: 1500, hours: 72, restores: "plane as new", note: "Every rivet entered in the book." }
  ];
  FL.sys.repairsWithin = function (budget, maxHours) {
    return FL.data.insuranceAndRepairs.filter(function (r) {
      return r.kind === "repair" && r.cost <= budget && r.hours <= maxHours;
    });
  };
})();
