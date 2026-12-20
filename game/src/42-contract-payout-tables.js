// 42-contract-payout-tables.js — What contracts pay: base rate, per-kilo and per-km
// terms, storm bonuses and late penalties that decide which jobs couriers chase.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.contractPayoutTables = [
  { contract: 'North Relay Post', baseCredits: 420, perKg: 2.4, perKm: 1.1, stormBonusPct: 35, latePenaltyPct: 10, note: 'Steady bread-and-butter route, pays on landing.' },
  { contract: 'Clinic Run', baseCredits: 680, perKg: 6.0, perKm: 1.6, stormBonusPct: 50, latePenaltyPct: 25, note: 'Cold chain clock makes every minute expensive.' },
  { contract: 'Lighthouse Stores', baseCredits: 540, perKg: 1.8, perKm: 1.3, stormBonusPct: 40, latePenaltyPct: 5, note: 'Hazard pay folded into the base rate.' },
  { contract: 'Assay Office', baseCredits: 390, perKg: 1.2, perKm: 0.9, stormBonusPct: 20, latePenaltyPct: 8, note: 'Heavy and cheap; fill the hold or skip it.' },
  { contract: 'Island School', baseCredits: 300, perKg: 2.0, perKm: 1.0, stormBonusPct: 25, latePenaltyPct: 0, note: 'No late penalty; the island understands weather.' },
  { contract: 'Weather Bureau', baseCredits: 460, perKg: 3.5, perKm: 1.4, stormBonusPct: 60, latePenaltyPct: 15, note: 'They pay best precisely when flying is worst.' },
  { contract: 'Fishery Co-op', baseCredits: 350, perKg: 1.5, perKm: 1.2, stormBonusPct: 30, latePenaltyPct: 20, note: 'Catch spoils; penalty is really the market price.' },
  { contract: 'Court Circuit', baseCredits: 720, perKg: 4.0, perKm: 1.8, stormBonusPct: 45, latePenaltyPct: 30, note: 'Paperwork must arrive before the judge does.' },
  { contract: 'Radio Relay', baseCredits: 500, perKg: 2.8, perKm: 1.5, stormBonusPct: 40, latePenaltyPct: 12, note: 'Bonus doubles if the station is off air.' },
  { contract: 'Wedding Post', baseCredits: 260, perKg: 8.0, perKm: 2.2, stormBonusPct: 75, latePenaltyPct: 0, note: 'Tiny cargo, huge gratitude, tips in cake.' },
];
FL.sys.contractPayout = function (contract, weightKg, distanceKm, storm) {
  var row = FL.data.contractPayoutTables.find(function (r) { return r.contract === contract; });
  if (!row) return null;
  var total = row.baseCredits + row.perKg * weightKg + row.perKm * distanceKm;
  if (storm) total *= 1 + row.stormBonusPct / 100;
  return Math.round(total);
};
