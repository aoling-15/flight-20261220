// 39-storm-front-taxonomy.js — The named storm fronts of the mail routes: signatures,
// wind shifts, precipitation bands and what each front does to a courier's day.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.stormFrontTaxonomy = [
  { id: 'front-01', name: 'Cold Wedge', type: 'cold front', windShiftDeg: 70, precipBandKm: 40, tempDropC: 9, signature: 'shelf cloud, sharp gust line', courierRule: 'Land before it or wait 2 h; never race the gust line.' },
  { id: 'front-02', name: 'Warm Blanket', type: 'warm front', windShiftDeg: 40, precipBandKm: 220, tempDropC: -6, signature: 'high cirrus thickening to drizzle', courierRule: 'Ceilings sink slowly; file early, fly low, expect fog.' },
  { id: 'front-03', name: 'Occluded Knot', type: 'occluded front', windShiftDeg: 55, precipBandKm: 140, tempDropC: 4, signature: 'wrapped cloud spiral, mixed precip', courierRule: 'Icing layers stack; pick one altitude and commit.' },
  { id: 'front-04', name: 'Stationary Ledger', type: 'stationary front', windShiftDeg: 15, precipBandKm: 90, tempDropC: 1, signature: 'rain train along one valley', courierRule: 'Route around the ends; the middle never clears.' },
  { id: 'front-05', name: 'Dry Line Scythe', type: 'dry line', windShiftDeg: 60, precipBandKm: 12, tempDropC: 3, signature: 'dust wall, towering cumulus behind', courierRule: 'Cells fire in 30 min; cross early or not at all.' },
  { id: 'front-06', name: 'Sea Breeze Seam', type: 'sea breeze front', windShiftDeg: 90, precipBandKm: 8, tempDropC: 5, signature: 'cloud street along the coast', courierRule: 'Free lift inland, rotor at the cliff; time it.' },
  { id: 'front-07', name: 'Arctic Outbreak', type: 'cold front', windShiftDeg: 80, precipBandKm: 65, tempDropC: 16, signature: 'snow squalls in clear air', courierRule: 'Visibility zero for 10 min at a time; hold or divert.' },
  { id: 'front-08', name: 'Monsoon Surge', type: 'warm front', windShiftDeg: 35, precipBandKm: 300, tempDropC: -4, signature: 'unbroken rain shield, embedded cells', courierRule: 'Waterproof the mail twice; radios fade in rain.' },
  { id: 'front-09', name: 'Backdoor Front', type: 'cold front', windShiftDeg: 110, precipBandKm: 55, tempDropC: 7, signature: 'easterly creep, fog behind it', courierRule: 'Forecasts miss it; trust the coastal windsocks.' },
  { id: 'front-10', name: 'Trough of Vesper', type: 'trough', windShiftDeg: 45, precipBandKm: 75, tempDropC: 2, signature: 'evening line of showers', courierRule: 'Gaps between showers are the route; thread them.' },
];
FL.sys.frontsByType = function (type) {
  return FL.data.stormFrontTaxonomy.filter(function (f) { return f.type === type; });
};
