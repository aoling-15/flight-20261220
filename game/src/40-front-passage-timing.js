// 40-front-passage-timing.js — How fast fronts cross the mail network: speed,
// warning lead time, worst-weather window and the all-clear couriers wait for.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.frontPassageTiming = [
  { front: 'Cold Wedge', speedKmh: 55, warningLeadH: 6, worstWindowMin: 45, allClearH: 2.0, note: 'Gust line arrives 20 min before the rain.' },
  { front: 'Warm Blanket', speedKmh: 28, warningLeadH: 18, worstWindowMin: 360, allClearH: 8.0, note: 'No sharp edge; ceilings just keep sinking.' },
  { front: 'Occluded Knot', speedKmh: 34, warningLeadH: 12, worstWindowMin: 240, allClearH: 5.0, note: 'Second band often worse than the first.' },
  { front: 'Stationary Ledger', speedKmh: 4, warningLeadH: 24, worstWindowMin: 720, allClearH: 18.0, note: 'It parks; reroute, do not wait it out.' },
  { front: 'Dry Line Scythe', speedKmh: 42, warningLeadH: 4, worstWindowMin: 90, allClearH: 3.0, note: 'Cells explode behind the line at peak heat.' },
  { front: 'Sea Breeze Seam', speedKmh: 14, warningLeadH: 3, worstWindowMin: 60, allClearH: 1.0, note: 'Daily rhythm; set your watch by it in summer.' },
  { front: 'Arctic Outbreak', speedKmh: 68, warningLeadH: 8, worstWindowMin: 120, allClearH: 4.0, note: 'Squalls trail the front for hours in clear air.' },
  { front: 'Monsoon Surge', speedKmh: 22, warningLeadH: 36, worstWindowMin: 900, allClearH: 24.0, note: 'Multi-day event; backlog mail by priority class.' },
  { front: 'Backdoor Front', speedKmh: 18, warningLeadH: 2, worstWindowMin: 180, allClearH: 6.0, note: 'Lead time is a lie; coastal stations call it first.' },
  { front: 'Trough of Vesper', speedKmh: 38, warningLeadH: 5, worstWindowMin: 75, allClearH: 1.5, note: 'Evening showers die with the light; night is clear.' },
];
FL.sys.frontEtaHours = function (front, distanceKm) {
  var row = FL.data.frontPassageTiming.find(function (r) { return r.front === front; });
  if (!row || row.speedKmh <= 0) return null;
  return Math.round((distanceKm / row.speedKmh) * 10) / 10;
};
