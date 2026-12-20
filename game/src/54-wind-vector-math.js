// STORM LEDGER — 54 Wind Vector Math
// Headwind, crosswind and drift cases used by the flight model.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.windVectorCases = [
    { id: "calm", windDir: 0, windKt: 0, runway: 90, note: "No correction needed" },
    { id: "head", windDir: 90, windKt: 18, runway: 90, note: "Pure headwind, short landing" },
    { id: "tail", windDir: 270, windKt: 12, runway: 90, note: "Tailwind, long rollout" },
    { id: "cross-l", windDir: 0, windKt: 20, runway: 90, note: "Left crosswind, crab right" },
    { id: "cross-r", windDir: 180, windKt: 20, runway: 90, note: "Right crosswind, crab left" },
    { id: "quarter", windDir: 45, windKt: 24, runway: 90, note: "Quartering headwind" },
    { id: "gusty", windDir: 120, windKt: 15, gustKt: 28, runway: 90, note: "Add half gust factor" },
    { id: "valley", windDir: 300, windKt: 30, runway: 270, note: "Valley channelled flow" },
    { id: "sea-breeze", windDir: 200, windKt: 14, runway: 180, note: "Afternoon onshore push" },
    { id: "katabatic", windDir: 60, windKt: 22, runway: 60, note: "Cold air draining downhill" }
  ];
  // Pure helper: split wind into headwind (+) and crosswind components.
  FL.sys.windComponents = function (windDir, windKt, runwayHeading) {
    var rad = (windDir - runwayHeading) * Math.PI / 180;
    return {
      headwind: Math.round(windKt * Math.cos(rad) * 10) / 10,
      crosswind: Math.round(windKt * Math.sin(rad) * 10) / 10
    };
  };
})();
