// 35-field-briefs-highland-fields.js — Highland storm-mail airfields: thin air,
// sloped strips, valley winds and one-way-in approaches couriers respect.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.highlandFieldBriefs = [
  { id: 'high-01', name: 'Cairn Summit', region: 'Highland', runwayM: 890, surface: 'gravel', elevationM: 2140, hazard: 'thin air', note: 'Density altitude bites; offload fuel before mail, never mail.' },
  { id: 'high-02', name: 'Slate Hollow', region: 'Highland', runwayM: 720, surface: 'slate chips', elevationM: 1680, hazard: 'upslope strip', note: 'Land uphill, depart downhill; no go-around past the barn.' },
  { id: 'high-03', name: 'Eagle Ledger', region: 'Highland', runwayM: 1010, surface: 'asphalt', elevationM: 1895, hazard: 'valley wind reversal', note: 'Wind flips at noon sharp; plan arrivals before the turn.' },
  { id: 'high-04', name: 'Mistral Shelf', region: 'Highland', runwayM: 760, surface: 'dirt', elevationM: 2310, hazard: 'rotor off the shelf', note: 'Turbulence band sits 60 m above threshold in north wind.' },
  { id: 'high-05', name: 'Goatpath', region: 'Highland', runwayM: 640, surface: 'grass', elevationM: 1520, hazard: 'livestock', note: 'Goats graze the strip; one low pass usually moves them.' },
  { id: 'high-06', name: 'Frostline', region: 'Highland', runwayM: 930, surface: 'gravel', elevationM: 2560, hazard: 'carburettor icing', note: 'Clear skies, wet grass, dead engine risk on long finals.' },
  { id: 'high-07', name: 'Thunder Shelf', region: 'Highland', runwayM: 1080, surface: 'concrete', elevationM: 1745, hazard: 'afternoon buildups', note: 'Cells grow over the ridge by 15:00; morning slots only.' },
  { id: 'high-08', name: 'Stonechat', region: 'Highland', runwayM: 700, surface: 'dirt', elevationM: 1980, hazard: 'downdraft on final', note: 'Carry power to the fence; the sink stops at the hedge.' },
  { id: 'high-09', name: 'High Post Nine', region: 'Highland', runwayM: 850, surface: 'asphalt', elevationM: 2215, hazard: 'snow line creep', note: 'Snowline drops 100 m a week in autumn; check plough report.' },
  { id: 'high-10', name: 'Vesper Ridge', region: 'Highland', runwayM: 790, surface: 'grass', elevationM: 1830, hazard: 'long evening shadows', note: 'Ridge shadow hides the strip from 17:30; lanterns lit early.' },
];
FL.sys.highestHighlandField = function () {
  return FL.data.highlandFieldBriefs.reduce(function (a, b) {
    return b.elevationM > a.elevationM ? b : a;
  });
};
