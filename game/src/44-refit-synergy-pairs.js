// STORM LEDGER — 44 Refit Synergy Pairs
// Bonus effects when two workshop refits are fitted together.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.refitSynergyPairs = [
    { id: "syn-ribs-flaps", a: "spar-rib-kit", b: "split-flaps", name: "Rigid Wing", bonus: { handling: 6, durability: 5 }, note: "Stiff spars let split flaps work harder in shear." },
    { id: "syn-seal-locker", a: "canvas-dope-seal", b: "ledger-locker", name: "Dry Post", bonus: { cargoProtect: 15, rainResist: 8 }, note: "Sealed skin plus locker keeps every contract crisp." },
    { id: "syn-rack-locker", a: "mail-rack-ext", b: "ledger-locker", name: "Full Manifest", bonus: { cargoSlots: 1, scorePct: 5 }, note: "Organized cargo earns a manifest bonus at delivery." },
    { id: "syn-compass-servo", a: "gyre-compass", b: "trim-servo", name: "Steady Hand", bonus: { stability: 8, handling: 5 }, note: "True heading and fine trim cancel flip disorientation." },
    { id: "syn-skids-flaps", a: "flared-skids", b: "split-flaps", name: "Soft Arrival", bonus: { landing: 12 }, note: "Slow, flat approaches settle onto mud without bounce." },
    { id: "syn-cowl-seal", a: "insulated-cowl", b: "canvas-dope-seal", name: "Winterized", bonus: { coldResist: 12, durability: 4 }, note: "Warm engine, dry skin: built for sleet lanes." },
    { id: "syn-lantern-compass", a: "signal-lanterns", b: "gyre-compass", name: "Known Position", bonus: { visibility: 10, stability: 4 }, note: "Towers track you; you track the storm." },
    { id: "syn-servo-ribs", a: "trim-servo", b: "spar-rib-kit", name: "Crisp Response", bonus: { handling: 7 }, note: "Servo inputs travel through a wing that does not flex." },
    { id: "syn-skids-rack", a: "flared-skids", b: "mail-rack-ext", name: "Heavy Hauler", bonus: { cargoSlots: 1, landing: 6 }, note: "Extra parcels no longer punish short wet strips." },
    { id: "syn-lantern-locker", a: "signal-lanterns", b: "ledger-locker", name: "Priority Post", bonus: { scorePct: 6, visibility: 5 }, note: "Lit, sealed, and first off the pier every time." }
  ];

  FL.sys.activeSynergies = function (pairs, fittedIds) {
    var fitted = {};
    (fittedIds || []).forEach(function (id) { fitted[id] = true; });
    return (pairs || []).filter(function (pair) {
      return fitted[pair.a] && fitted[pair.b];
    });
  };
})();
