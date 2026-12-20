// STORM LEDGER — 47 Fuel Burn Planning
// Burn rates and reserve rules for planning storm-lane sorties.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.fuelBurnPlanning = [
    { id: "idle-taxi", phase: "Taxi and warm-up", burnLph: 18, throttlePct: 15, tip: "Lean aggressively; radials foul plugs idling rich." },
    { id: "takeoff", phase: "Takeoff climb", burnLph: 145, throttlePct: 100, tip: "Full rich, cowl flaps open, climb through the shear fast." },
    { id: "cruise-calm", phase: "Cruise, calm lane", burnLph: 72, throttlePct: 65, tip: "Lean to peak, trim nose-down, let the ledger balance." },
    { id: "cruise-storm", phase: "Cruise, storm lane", burnLph: 96, throttlePct: 78, tip: "Extra power buys penetration; budget headwind honestly." },
    { id: "ring-climb", phase: "Ring-gate climb", burnLph: 118, throttlePct: 88, tip: "Flip climbs spike burn; enter rings with speed in hand." },
    { id: "descent", phase: "Descent to pier", burnLph: 34, throttlePct: 30, tip: "Carb heat on early; cold shock cracks cylinders." },
    { id: "holding", phase: "Holding over field", burnLph: 58, throttlePct: 55, tip: "Orbit wide of the cell, keep the strip in sight." },
    { id: "go-around", phase: "Go-around reserve", burnLph: 132, throttlePct: 95, tip: "Never plan to land on go-around fuel. Ever." },
    { id: "diversion", phase: "Diversion leg", burnLph: 84, throttlePct: 70, tip: "Nearest dry strip beats the scheduled pier in a gale." },
    { id: "final-reserve", phase: "Final reserve", burnLph: 66, throttlePct: 60, tip: "Thirty minutes untouched, or the sortie does not launch." }
  ];

  FL.sys.fuelForPhase = function (plan, hours) {
    if (!plan || !hours) return 0;
    return Math.ceil(plan.burnLph * hours);
  };
  FL.sys.reserveOk = function (fuelLiters, burnLph, reserveMinutes) {
    return fuelLiters >= burnLph * (reserveMinutes / 60);
  };
})();
