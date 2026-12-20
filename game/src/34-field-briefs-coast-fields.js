// 34-field-briefs-coast-fields.js — Coastal storm-mail airfields: sea-cliff strips,
// tidal runways, salt-spray corrosion and approaches flown over breaking surf.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.coastFieldBriefs = [
  { id: 'coast-01', name: 'Gullspire', region: 'Coast', runwayM: 780, surface: 'asphalt', elevationM: 64, hazard: 'cliff rotor', note: 'Sink over the threshold in onshore wind; aim 100 m long.' },
  { id: 'coast-02', name: 'Tidegate', region: 'Coast', runwayM: 1120, surface: 'wet sand', elevationM: 4, hazard: 'tidal flooding', note: 'Usable 3 h either side of low water; check the tide board.' },
  { id: 'coast-03', name: 'Brinehaven', region: 'Coast', runwayM: 940, surface: 'concrete', elevationM: 18, hazard: 'salt spray on glass', note: 'Wipe screens before departure or the sun turns them white.' },
  { id: 'coast-04', name: 'Wrecklight', region: 'Coast', runwayM: 690, surface: 'grass', elevationM: 88, hazard: 'lighthouse glare', note: 'Beam sweeps the final every 12 s; shield eyes, fly instruments.' },
  { id: 'coast-05', name: 'Foamline', region: 'Coast', runwayM: 860, surface: 'gravel', elevationM: 12, hazard: 'sea mist banks', note: 'Mist sits offshore and rolls in fast; no second circuit.' },
  { id: 'coast-06', name: 'Harbour Nine', region: 'Coast', runwayM: 1240, surface: 'asphalt', elevationM: 9, hazard: 'crane swing', note: 'Dock cranes slew over the east taxiway on cargo days.' },
  { id: 'coast-07', name: 'Cinder Shoal', region: 'Coast', runwayM: 720, surface: 'crushed shell', elevationM: 6, hazard: 'soft spots after rain', note: 'Shell packs hard dry, turns to porridge after a storm.' },
  { id: 'coast-08', name: 'Stormpetrel', region: 'Coast', runwayM: 810, surface: 'dirt', elevationM: 130, hazard: 'petrel burrows', note: 'Burrowed verges collapse under wheels; stay on centreline.' },
  { id: 'coast-09', name: 'Anchorfall', region: 'Coast', runwayM: 980, surface: 'concrete', elevationM: 42, hazard: 'gust funnel', note: 'Gap in the headland funnels wind across midfield.' },
  { id: 'coast-10', name: 'Lowwater Post', region: 'Coast', runwayM: 660, surface: 'wet sand', elevationM: 2, hazard: 'channel cuts', note: 'Drainage channels cross the strip; marked with red floats.' },
];
FL.sys.coastFieldsBySurface = function (surface) {
  return FL.data.coastFieldBriefs.filter(function (f) { return f.surface === surface; });
};
