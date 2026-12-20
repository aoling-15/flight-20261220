// STORM LEDGER — 61 Radio Call Signs
// Courier call signs and phraseology for the ledger routes.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.radioCallSigns = [
    { callSign: "Kestrel Post", prefix: "KST", role: "Mail courier", priority: 2 },
    { callSign: "Storm Ledger", prefix: "SLG", role: "Weather scout", priority: 3 },
    { callSign: "Anvil Runner", prefix: "ANV", role: "Heavy freight", priority: 1 },
    { callSign: "Vesperine Air", prefix: "VSP", role: "Passenger charter", priority: 2 },
    { callSign: "Gloaming Rescue", prefix: "GLR", role: "Search and rescue", priority: 5 },
    { callSign: "Thorn Patrol", prefix: "THP", role: "Border patrol", priority: 3 },
    { callSign: "Salt Flat Express", prefix: "SFE", role: "Express cargo", priority: 2 },
    { callSign: "Harbor Light", prefix: "HBL", role: "Coastal shuttle", priority: 1 },
    { callSign: "Pinnacle Survey", prefix: "PIN", role: "Mapping survey", priority: 1 },
    { callSign: "Marrow Medic", prefix: "MRM", role: "Air ambulance", priority: 5 },
    { callSign: "Orbital Relay", prefix: "ORB", role: "Comms relay", priority: 4 }
  ];
  // Pure helper: build a full call sign with a flight number.
  FL.sys.fullCallSign = function (prefix, flightNumber) {
    for (var i = 0; i < FL.data.radioCallSigns.length; i++) {
      var c = FL.data.radioCallSigns[i];
      if (c.prefix === prefix) return c.callSign + " " + flightNumber;
    }
    return prefix + " " + flightNumber;
  };
})();
