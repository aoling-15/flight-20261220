// STORM LEDGER — 62 Emergency Procedures
// Checklist summaries for the failures that matter most.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.emergencyProcedures = [
    { id: "engine-out", title: "Engine Failure", steps: 6, firstAction: "Best glide speed", urgency: 5 },
    { id: "fire", title: "Engine Fire", steps: 5, firstAction: "Fuel off, mixture cut", urgency: 5 },
    { id: "spin", title: "Spin Recovery", steps: 4, firstAction: "Throttle idle, rudder opposite", urgency: 5 },
    { id: "icing", title: "Severe Icing", steps: 5, firstAction: "Exit icing conditions", urgency: 4 },
    { id: "electrical", title: "Electrical Failure", steps: 6, firstAction: "Master off, load shed", urgency: 3 },
    { id: "vacuum", title: "Vacuum Failure", steps: 4, firstAction: "Partial panel scan", urgency: 3 },
    { id: "gear", title: "Gear Unsafe", steps: 7, firstAction: "Recycle gear, check bulbs", urgency: 3 },
    { id: "birdstrike", title: "Bird Strike", steps: 4, firstAction: "Assess damage, land soon", urgency: 4 },
    { id: "ditching", title: "Ditching", steps: 8, firstAction: "Squawk 7700, brief occupants", urgency: 5 },
    { id: "forced", title: "Forced Landing", steps: 7, firstAction: "Pick field into wind", urgency: 5 },
    { id: "hypoxia", title: "Hypoxia", steps: 3, firstAction: "Oxygen on, descend", urgency: 4 },
    { id: "door", title: "Door Open In Flight", steps: 3, firstAction: "Slow down, land normally", urgency: 2 }
  ];
  // Pure helper: procedures at or above an urgency threshold.
  FL.sys.urgentProcedures = function (minUrgency) {
    return FL.data.emergencyProcedures.filter(function (p) {
      return p.urgency >= minUrgency;
    });
  };
})();
