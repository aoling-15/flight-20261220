// STORM LEDGER — 46 Engine and Prop Notes
// Workshop lore and tuning notes for storm-mail powerplants.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.engineAndPropNotes = [
    { id: "radial-9", engine: "Nine-Cylinder Radial", hp: 450, prop: "Two-blade wood", note: "Torquey at low revs; magnetos hate sleet, keep cowls warm." },
    { id: "inline-6", engine: "Inline Six Courier", hp: 320, prop: "Metal variable-pitch", note: "Smooth cruise, narrow nose cuts rain drag beautifully." },
    { id: "twin-flat", engine: "Twin Flat-Fours", hp: 380, prop: "Counter-rotating pair", note: "Cancels flip torque; one engine still brings the mail home." },
    { id: "rotary-gyro", engine: "Rotary Gyro Special", hp: 260, prop: "Fixed scimitar", note: "Whole engine spins; blip throttle to tame left yaw." },
    { id: "turbine-pup", engine: "Turbine Pup", hp: 620, prop: "Five-blade composite", note: "Drinks fuel, ignores altitude, whines like a kettle." },
    { id: "diesel-ledger", engine: "Diesel Ledger Motor", hp: 290, prop: "Three-blade slow-turn", note: "Sips fuel on long lanes; cold starts need patience." },
    { id: "supercharged-v", engine: "Supercharged Vee", hp: 710, prop: "Four-blade paddle", note: "Storm-front climbs at full boost, watch cylinder temps." },
    { id: "electric-aux", engine: "Electric Aux Assist", hp: 90, prop: "Folding pusher", note: "Silent boost for ring gates; batteries fade in cold." },
    { id: "boxer-haul", engine: "Boxer Haulmaster", hp: 410, prop: "Wide-chord two-blade", note: "Low vibration keeps fragile parcels and pilots intact." },
    { id: "steam-aero", engine: "Steam Aero Experimental", hp: 340, prop: "Contra-rotating wood", note: "Boiler lag punishes panic throttle; plan climbs early." }
  ];

  FL.sys.powerToWeightHint = function (note, weightKg) {
    if (!note || !weightKg) return 0;
    return Math.round((note.hp / weightKg) * 1000) / 1000;
  };
})();
