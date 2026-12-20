// STORM LEDGER — 53 Forecast Ledger Glossary
// Weather terms pilots read in the ledger before each flight.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.forecastLedgerGlossary = [
    { term: "Front", code: "FROPA", meaning: "Boundary between air masses", effect: "Wind shift and squalls", risk: 3 },
    { term: "Isobar", code: "ISO", meaning: "Line of equal pressure", effect: "Tight spacing means strong wind", risk: 2 },
    { term: "Trough", code: "TROF", meaning: "Elongated low pressure", effect: "Showers along its axis", risk: 3 },
    { term: "Ridge", code: "RDG", meaning: "Elongated high pressure", effect: "Clear, stable air", risk: 1 },
    { term: "Dew Point", code: "DP", meaning: "Saturation temperature", effect: "Close to temp means fog", risk: 2 },
    { term: "Ceiling", code: "CIG", meaning: "Lowest broken cloud base", effect: "Limits visual flight", risk: 3 },
    { term: "Virga", code: "VIR", meaning: "Rain evaporating aloft", effect: "Downdrafts below cloud", risk: 3 },
    { term: "Shear", code: "WS", meaning: "Rapid wind change with height", effect: "Airspeed swings on approach", risk: 5 },
    { term: "Squall Line", code: "SQL", meaning: "Chain of thunderstorms", effect: "Impacts a whole route leg", risk: 5 },
    { term: "Inversion", code: "INV", meaning: "Warm air over cold air", effect: "Traps fog and haze", risk: 2 },
    { term: "METAR", code: "METAR", meaning: "Hourly surface observation", effect: "Ground truth at airfields", risk: 1 },
    { term: "TAF", code: "TAF", meaning: "Terminal aerodrome forecast", effect: "Expected conditions window", risk: 1 }
  ];
  // Pure helper: find a glossary entry by term or code, case-insensitive.
  FL.sys.lookupGlossary = function (query) {
    if (!query) return null;
    var q = String(query).toLowerCase();
    for (var i = 0; i < FL.data.forecastLedgerGlossary.length; i++) {
      var e = FL.data.forecastLedgerGlossary[i];
      if (e.term.toLowerCase() === q || e.code.toLowerCase() === q) return e;
    }
    return null;
  };
})();
