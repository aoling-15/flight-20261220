// STORM LEDGER — 45 Plane Handling Profiles
// How each mail plane feels in pitch, roll, stall, and storm turbulence.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.planeHandlingProfiles = [
    { id: "kestrel", plane: "Kestrel Post", pitch: 72, roll: 80, yaw: 64, stallKts: 42, turbulence: 58, trait: "Nimble flipper, twitchy in gusts." },
    { id: "albatross", plane: "Albatross Hauler", pitch: 48, roll: 44, yaw: 52, stallKts: 50, turbulence: 82, trait: "Slow, stately, shrugs off storm cores." },
    { id: "martin", plane: "Martin Scout", pitch: 84, roll: 88, yaw: 76, stallKts: 38, turbulence: 44, trait: "Featherlight; every ring flip is a dance." },
    { id: "condor", plane: "Condor Ledger", pitch: 55, roll: 50, yaw: 60, stallKts: 47, turbulence: 74, trait: "Heavy cargo keel keeps her honest inverted." },
    { id: "swift", plane: "Swift Courier", pitch: 78, roll: 74, yaw: 70, stallKts: 45, turbulence: 52, trait: "Fast roll-in, needs early flare planning." },
    { id: "petrel", plane: "Petrel Skimmer", pitch: 66, roll: 70, yaw: 82, stallKts: 40, turbulence: 62, trait: "Rudder-rich; sideslips like a gull in crosswind." },
    { id: "osprey", plane: "Osprey Twin", pitch: 60, roll: 58, yaw: 66, stallKts: 49, turbulence: 70, trait: "Twin props steady the nose through shear lines." },
    { id: "falcon", plane: "Falcon Express", pitch: 82, roll: 92, yaw: 68, stallKts: 54, turbulence: 48, trait: "Blistering roll, unforgiving slow flight." },
    { id: "heron", plane: "Heron Freighter", pitch: 44, roll: 40, yaw: 48, stallKts: 44, turbulence: 86, trait: "Barge in calm air, fortress in a gale." },
    { id: "wren", plane: "Wren Trainer", pitch: 70, roll: 66, yaw: 72, stallKts: 36, turbulence: 55, trait: "Forgiving stall, perfect first storm season." }
  ];

  FL.sys.handlingScore = function (profile) {
    if (!profile) return 0;
    var agility = (profile.pitch + profile.roll + profile.yaw) / 3;
    return Math.round(agility * 0.6 + profile.turbulence * 0.4);
  };
})();
