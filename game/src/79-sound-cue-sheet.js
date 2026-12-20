// STORM LEDGER — 79 sound cue sheet: triggers, synth recipes, gain, loops.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.soundCueSheet = [
    { id: "engineIdle", trigger: "engineOn", wave: "sawtooth", baseHz: 55, gain: 0.18, loop: true, pan: 0, note: "Pitch tracks RPM" },
    { id: "windRush", trigger: "airspeed", wave: "noise", baseHz: 400, gain: 0.12, loop: true, pan: 0, note: "Filter opens with speed" },
    { id: "ringChime", trigger: "ringPass", wave: "sine", baseHz: 880, gain: 0.22, loop: false, pan: 0, note: "Two-note ledger stamp" },
    { id: "ringMiss", trigger: "ringMiss", wave: "triangle", baseHz: 220, gain: 0.14, loop: false, pan: -0.3, note: "Soft descending thud" },
    { id: "stallHorn", trigger: "stall", wave: "square", baseHz: 620, gain: 0.2, loop: true, pan: 0, note: "Pulsed while stalled" },
    { id: "touchdown", trigger: "land", wave: "noise", baseHz: 120, gain: 0.3, loop: false, pan: 0, note: "Tire chirp plus thump" },
    { id: "thunder", trigger: "lightning", wave: "noise", baseHz: 60, gain: 0.35, loop: false, pan: 0.4, note: "Delayed by distance" },
    { id: "rainCanopy", trigger: "rain", wave: "noise", baseHz: 1800, gain: 0.08, loop: true, pan: 0, note: "Pat-pat on the canopy" },
    { id: "radioSquawk", trigger: "towerCall", wave: "square", baseHz: 1200, gain: 0.06, loop: false, pan: 0.5, note: "Short squelch burst" },
    { id: "contractDone", trigger: "contractComplete", wave: "sine", baseHz: 660, gain: 0.24, loop: false, pan: 0, note: "Three rising notes" },
    { id: "coinLedger", trigger: "payout", wave: "triangle", baseHz: 1320, gain: 0.16, loop: false, pan: 0.2, note: "Stamp, then coins" },
    { id: "warningBell", trigger: "warning", wave: "sine", baseHz: 1560, gain: 0.15, loop: false, pan: -0.2, note: "Single clear bell" }
  ];
  FL.sys.cuesForTrigger = function (trigger) {
    return FL.data.soundCueSheet.filter(function (c) { return c.trigger === trigger; });
  };
})();
