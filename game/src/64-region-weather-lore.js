// STORM LEDGER — 64 Region Weather Lore
// Local weather sayings and tendencies for each flying region.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.regionWeatherLore = [
    { region: "Vesperine Narrows", saying: "Evening bells, morning swells.", tendency: "sea-breeze", danger: "gusts", bestHour: 7 },
    { region: "Mirror Sound", saying: "Glass at dawn, teeth by noon.", tendency: "calm-then-crosswind", danger: "shear", bestHour: 6 },
    { region: "Cinder Coast", saying: "Ash rises, riders climb.", tendency: "thermals", danger: "visibility", bestHour: 10 },
    { region: "Pale Estuary", saying: "Fog keeps its own ledger.", tendency: "fog", danger: "disorientation", bestHour: 13 },
    { region: "Flipgate Chain", saying: "Count rings, not miles.", tendency: "inversion", danger: "vertigo", bestHour: 9 },
    { region: "Ledger Heights", saying: "High ink freezes first.", tendency: "cold-front", danger: "icing", bestHour: 11 },
    { region: "Howling Shelf", saying: "The shelf sings before it bites.", tendency: "storm-front", danger: "turbulence", bestHour: 5 },
    { region: "Brine Flats", saying: "Salt glare, steady air.", tendency: "dry-stable", danger: "glare", bestHour: 8 },
    { region: "Amber Fields", saying: "Harvest haze, gentle days.", tendency: "haze", danger: "birds", bestHour: 15 },
    { region: "Unmapped Reaches", saying: "No saying survives the trip.", tendency: "unknown", danger: "everything", bestHour: 12 }
  ];
  FL.sys.loreForRegion = function (region) {
    for (var i = 0; i < FL.data.regionWeatherLore.length; i++) {
      if (FL.data.regionWeatherLore[i].region === region) return FL.data.regionWeatherLore[i];
    }
    return null;
  };
})();
