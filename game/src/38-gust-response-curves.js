// 38-gust-response-curves.js — How each mail plane answers a gust: roll onset,
// altitude excursion and recovery time, sampled for the flight-model feel curves.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.gustResponseCurves = [
  { plane: 'Kestrel K-2', gustKt: 10, rollDeg: 14, climbExcursionM: 9, recoverySec: 2.8, feel: 'snappy, honest', note: 'Telegraphs every gust through the stick.' },
  { plane: 'Kestrel K-2', gustKt: 20, rollDeg: 27, climbExcursionM: 18, recoverySec: 4.1, feel: 'busy hands', note: 'Approach speed margin matters more than strength.' },
  { plane: 'Petrel P-4', gustKt: 10, rollDeg: 9, climbExcursionM: 6, recoverySec: 2.2, feel: 'planted', note: 'Dihedral does half the correction unaided.' },
  { plane: 'Petrel P-4', gustKt: 20, rollDeg: 18, climbExcursionM: 13, recoverySec: 3.4, feel: 'firm shove', note: 'Rudder stays effective through the whole gust.' },
  { plane: 'Ledger L-6', gustKt: 10, rollDeg: 5, climbExcursionM: 4, recoverySec: 3.0, feel: 'freight train', note: 'Mass smooths small gusts into a slow wallow.' },
  { plane: 'Ledger L-6', gustKt: 25, rollDeg: 15, climbExcursionM: 16, recoverySec: 5.2, feel: 'slow giant', note: 'Corrections must start early; inertia is patient.' },
  { plane: 'Sable S-1', gustKt: 10, rollDeg: 17, climbExcursionM: 11, recoverySec: 3.1, feel: 'feather in a fan', note: 'Lightest airframe; gusts own the first second.' },
  { plane: 'Vesper V-5', gustKt: 15, rollDeg: 11, climbExcursionM: 8, recoverySec: 2.6, feel: 'damped', note: 'Autopilot assist trims roll before pilot reacts.' },
  { plane: 'Grimshaw G-8', gustKt: 20, rollDeg: 8, climbExcursionM: 7, recoverySec: 4.6, feel: 'barge-like', note: 'Barely rolls, but sinks through shear layers.' },
  { plane: 'Tern T-2', gustKt: 15, rollDeg: 16, climbExcursionM: 12, recoverySec: 3.0, feel: 'nervous', note: 'Short fuselage yaws as much as it rolls.' },
];
FL.sys.gustResponseFor = function (plane, gustKt) {
  var rows = FL.data.gustResponseCurves.filter(function (r) { return r.plane === plane; });
  if (!rows.length) return null;
  return rows.reduce(function (a, b) {
    return Math.abs(b.gustKt - gustKt) < Math.abs(a.gustKt - gustKt) ? b : a;
  });
};
