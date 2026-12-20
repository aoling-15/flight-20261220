// STORM LEDGER — 43 Refit Workshop Catalog
// Purchasable airframe, wing, and cabin refits offered between storm-mail sorties.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.refitWorkshopCatalog = [
    { id: "spar-rib-kit", name: "Spar Rib Reinforcement Kit", slot: "wing", cost: 420, weightKg: 6, durability: 14, handling: -2, blurb: "Double ribs survive ring-flip shear without creaking." },
    { id: "canvas-dope-seal", name: "Storm-Dope Canvas Seal", slot: "skin", cost: 180, weightKg: 2, durability: 6, rainResist: 18, blurb: "Waxed dope sheds sleet and keeps mail sacks dry." },
    { id: "mail-rack-ext", name: "Extended Mail Rack", slot: "cabin", cost: 260, weightKg: 4, cargoSlots: 2, handling: -1, blurb: "Two extra ledgers of parcels, lashed behind the seat." },
    { id: "gyre-compass", name: "Gyre-Stabilized Compass", slot: "instrument", cost: 340, weightKg: 1, stability: 10, blurb: "Needle holds true through inversion and lightning static." },
    { id: "flared-skids", name: "Flared Mud Skids", slot: "gear", cost: 210, weightKg: 5, landing: 12, speed: -1, blurb: "Wide skids plane over flooded strips instead of digging in." },
    { id: "trim-servo", name: "Brass Trim Servo", slot: "control", cost: 390, weightKg: 3, handling: 9, blurb: "Fine trim corrections arrive before the gust does." },
    { id: "insulated-cowl", name: "Insulated Engine Cowl", slot: "engine", cost: 300, weightKg: 4, coldResist: 15, blurb: "Felt-lined cowl keeps oil flowing in high storm lanes." },
    { id: "ledger-locker", name: "Watertight Ledger Locker", slot: "cabin", cost: 150, weightKg: 2, cargoProtect: 20, blurb: "Sealed box for contracts that must arrive legible." },
    { id: "split-flaps", name: "Split Storm Flaps", slot: "wing", cost: 460, weightKg: 5, landing: 10, drag: 4, blurb: "Independent flaps bite crosswinds on short final." },
    { id: "signal-lanterns", name: "Pier Signal Lanterns", slot: "instrument", cost: 120, weightKg: 1, visibility: 12, blurb: "Amber lanterns mark you to tower crews in murk." }
  ];

  FL.sys.refitBySlot = function (catalog, slot) {
    return (catalog || []).filter(function (item) { return item.slot === slot; });
  };
  FL.sys.refitTotalCost = function (catalog, ids) {
    var wanted = {};
    (ids || []).forEach(function (id) { wanted[id] = true; });
    return (catalog || []).reduce(function (sum, item) {
      return wanted[item.id] ? sum + item.cost : sum;
    }, 0);
  };
})();
