// STORM LEDGER — 65 Seasonal Storm Calendar
// Twelve months of named fronts that shape routes and pay multipliers.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.seasonalStormCalendar = [
    { month: 1, name: "Iron Frost", season: "winter", intensity: 4, payMultiplier: 1.4, effect: "icing", note: "Rime on every rivet." },
    { month: 2, name: "Widow's Gale", season: "winter", intensity: 5, payMultiplier: 1.6, effect: "headwind", note: "Towers fly black ribbons." },
    { month: 3, name: "Thaw Squalls", season: "spring", intensity: 3, payMultiplier: 1.2, effect: "rain", note: "Meltwater floods low strips." },
    { month: 4, name: "Pollen Drift", season: "spring", intensity: 1, payMultiplier: 1.0, effect: "haze", note: "Golden air, sneezing crew." },
    { month: 5, name: "First Thunder", season: "spring", intensity: 3, payMultiplier: 1.25, effect: "lightning", note: "Cells build by afternoon." },
    { month: 6, name: "Long Light", season: "summer", intensity: 1, payMultiplier: 0.95, effect: "calm", note: "Best flying of the year." },
    { month: 7, name: "Ember Heat", season: "summer", intensity: 2, payMultiplier: 1.1, effect: "thermals", note: "Climb free, land thirsty." },
    { month: 8, name: "Harvest Storms", season: "summer", intensity: 4, payMultiplier: 1.45, effect: "downburst", note: "Grain dust marks the gusts." },
    { month: 9, name: "Salt Equinox", season: "autumn", intensity: 3, payMultiplier: 1.3, effect: "crosswind", note: "Day and night trade places." },
    { month: 10, name: "Ledger Rains", season: "autumn", intensity: 3, payMultiplier: 1.3, effect: "fog", note: "Ink runs; seals matter." },
    { month: 11, name: "Howling Month", season: "autumn", intensity: 5, payMultiplier: 1.7, effect: "storm-front", note: "The shelf earns its name." },
    { month: 12, name: "Stilldark", season: "winter", intensity: 2, payMultiplier: 1.35, effect: "darkness", note: "Short days, long beacon hops." }
  ];
  FL.sys.stormForMonth = function (month) {
    var m = ((month - 1) % 12 + 12) % 12 + 1;
    return FL.data.seasonalStormCalendar[m - 1];
  };
})();
