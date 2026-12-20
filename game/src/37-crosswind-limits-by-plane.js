// 37-crosswind-limits-by-plane.js — Demonstrated and company crosswind limits per
// mail plane, split by dry/wet surface, so dispatch can ground the right airframe.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.crosswindLimitsByPlane = [
  { plane: 'Kestrel K-2', demonstratedKt: 17, companyDryKt: 15, companyWetKt: 11, gustAddKt: 5, note: 'Light taildragger; weathervanes hard on wet grass.' },
  { plane: 'Petrel P-4', demonstratedKt: 21, companyDryKt: 19, companyWetKt: 15, gustAddKt: 6, note: 'High wing, generous rudder; fleet crosswind champion.' },
  { plane: 'Ledger L-6', demonstratedKt: 24, companyDryKt: 22, companyWetKt: 18, gustAddKt: 7, note: 'Heavy twin shrugs off gusts, hates standing water.' },
  { plane: 'Sable S-1', demonstratedKt: 14, companyDryKt: 12, companyWetKt: 9, gustAddKt: 4, note: 'Ski variant drops another 3 kt on ice.' },
  { plane: 'Cormorant C-3', demonstratedKt: 19, companyDryKt: 17, companyWetKt: 13, gustAddKt: 5, note: 'Floatplane; water landings halve the limit.' },
  { plane: 'Vesper V-5', demonstratedKt: 22, companyDryKt: 20, companyWetKt: 16, gustAddKt: 6, note: 'Night mailer with crosswind autopilot assist.' },
  { plane: 'Grimshaw G-8', demonstratedKt: 26, companyDryKt: 24, companyWetKt: 20, gustAddKt: 8, note: 'Freight hauler; limit is cargo shift, not control.' },
  { plane: 'Tern T-2', demonstratedKt: 16, companyDryKt: 14, companyWetKt: 10, gustAddKt: 5, note: 'Narrow gear; crab early, kick straight late.' },
  { plane: 'Aurora A-7', demonstratedKt: 23, companyDryKt: 21, companyWetKt: 17, gustAddKt: 7, note: 'De-ice boots add drag but not crosswind margin.' },
  { plane: 'Marrow M-3', demonstratedKt: 18, companyDryKt: 16, companyWetKt: 12, gustAddKt: 5, note: 'Bush tires help dry, skate on wet clay.' },
];
FL.sys.crosswindLimitKt = function (plane, wet) {
  var row = FL.data.crosswindLimitsByPlane.find(function (r) { return r.plane === plane; });
  if (!row) return null;
  return wet ? row.companyWetKt : row.companyDryKt;
};
