// 41-contract-cargo-manifests.js — What the contracts actually carry: mail classes,
// weights, handling flags and the odd cargo that makes storm routes worth flying.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.contractCargoManifests = [
  { id: 'cargo-01', contract: 'North Relay Post', item: 'sealed letter sacks', weightKg: 84, pieces: 6, handling: 'keep dry', fragile: false, note: 'Wax seals crack in deep cold; stow near the heater.' },
  { id: 'cargo-02', contract: 'Clinic Run', item: 'vaccine cold boxes', weightKg: 36, pieces: 4, handling: 'keep 2-8C', fragile: true, note: 'Ice packs rated 9 h; front delays eat the margin.' },
  { id: 'cargo-03', contract: 'Lighthouse Stores', item: 'lamp oil drums', weightKg: 160, pieces: 8, handling: 'hazard: flammable', fragile: false, note: 'No passengers on oil runs, company rule since 1962.' },
  { id: 'cargo-04', contract: 'Assay Office', item: 'ore sample crates', weightKg: 210, pieces: 10, handling: 'heavy, low in hold', fragile: false, note: 'Dense as sin; check balance before the gravel strip.' },
  { id: 'cargo-05', contract: 'Island School', item: 'textbooks and chalk', weightKg: 58, pieces: 5, handling: 'keep dry', fragile: false, note: 'Kids meet the plane; carry sweets in the door pocket.' },
  { id: 'cargo-06', contract: 'Weather Bureau', item: 'radiosonde balloons', weightKg: 22, pieces: 3, handling: 'no sharp edges', fragile: true, note: 'Latex hates frost; cabin stowage only.' },
  { id: 'cargo-07', contract: 'Fishery Co-op', item: 'iced catch boxes', weightKg: 190, pieces: 12, handling: 'drain before loading', fragile: false, note: 'Meltwater slosh shifts trim; drain twice.' },
  { id: 'cargo-08', contract: 'Court Circuit', item: 'legal record chests', weightKg: 47, pieces: 2, handling: 'sealed, signature chain', fragile: false, note: 'Every handoff signed; the ledger is the cargo.' },
  { id: 'cargo-09', contract: 'Radio Relay', item: 'valve spares and batteries', weightKg: 73, pieces: 7, handling: 'upright, vented', fragile: true, note: 'Acid batteries ride in the vented bay only.' },
  { id: 'cargo-10', contract: 'Wedding Post', item: 'dress, rings, cake tin', weightKg: 14, pieces: 3, handling: 'cabin, hand carry', fragile: true, note: 'Highest emotional payload per kilo on the network.' },
];
FL.sys.manifestWeightKg = function (ids) {
  return FL.data.contractCargoManifests
    .filter(function (c) { return ids.indexOf(c.id) !== -1; })
    .reduce(function (sum, c) { return sum + c.weightKg; }, 0);
};
