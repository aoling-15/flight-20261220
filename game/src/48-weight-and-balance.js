// STORM LEDGER — 48 Weight and Balance
// Loading stations and center-of-gravity guidance for mail aircraft.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.weightAndBalance = [
    { id: "pilot", station: "Pilot seat", armM: 1.05, maxKg: 110, note: "Pilot plus storm gear; parachute counts, pride does not." },
    { id: "observer", station: "Observer seat", armM: 1.35, maxKg: 100, note: "Second crew steadies cargo and calls ring entries." },
    { id: "forward-hold", station: "Forward mail hold", armM: 0.72, maxKg: 180, note: "Heavy ledgers forward keep the nose authoritative." },
    { id: "aft-hold", station: "Aft mail hold", armM: 2.15, maxKg: 140, note: "Light parcels only; aft weight invites spin entry." },
    { id: "wing-lockers", station: "Wing lockers", armM: 1.25, maxKg: 60, note: "Split evenly port and starboard, always." },
    { id: "fuel-main", station: "Main fuel tank", armM: 1.18, maxKg: 320, note: "Near the CG, so burn barely moves the balance." },
    { id: "fuel-aux", station: "Auxiliary tank", armM: 1.85, maxKg: 120, note: "Burn aux first on long storm lanes." },
    { id: "ballast", station: "Ballast tray", armM: 0.55, maxKg: 50, note: "Lead shot for light-mail days; log every plate." },
    { id: "emergency-kit", station: "Emergency kit", armM: 1.6, maxKg: 25, note: "Raft, flares, and dry socks. Non-negotiable." },
    { id: "tow-bar", station: "External pod", armM: 1.45, maxKg: 90, note: "Draggy but roomy; mind flip clearance in rings." }
  ];

  FL.sys.centerOfGravity = function (loads) {
    var moment = 0, weight = 0;
    (loads || []).forEach(function (load) {
      moment += load.kg * load.armM;
      weight += load.kg;
    });
    return weight ? Math.round((moment / weight) * 1000) / 1000 : 0;
  };
})();
