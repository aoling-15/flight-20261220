// 33-field-briefs-north-fields.js — Northern storm-mail airfields: tundra strips,
// aurora approaches, ice fog traps and the quirks dispatchers warn new couriers about.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.northFieldBriefs = [
  { id: 'north-01', name: 'Kestrel Hollow', region: 'North', runwayM: 820, surface: 'packed snow', elevationM: 412, hazard: 'ice fog at dawn', note: 'Lantern row bends left; trust the green pair, not the white.' },
  { id: 'north-02', name: 'Vostok Relay', region: 'North', runwayM: 1040, surface: 'gravel', elevationM: 690, hazard: 'katabatic gusts', note: 'Wind pours off the ridge in 40-second pulses after 16:00.' },
  { id: 'north-03', name: 'Aurora Flats', region: 'North', runwayM: 760, surface: 'frozen lake', elevationM: 188, hazard: 'pressure cracks', note: 'Cracks sing before they shift; land long, taxi slow.' },
  { id: 'north-04', name: 'Marrow Creek', region: 'North', runwayM: 910, surface: 'dirt', elevationM: 355, hazard: 'moose on strip', note: 'Herd crosses at dusk toward the salt lick east of threshold.' },
  { id: 'north-05', name: 'Sable Pine', region: 'North', runwayM: 680, surface: 'grass', elevationM: 520, hazard: 'tree-line turbulence', note: 'Short final through a notch; carry +5 kt until the pines.' },
  { id: 'north-06', name: 'Ironbark Post', region: 'North', runwayM: 1180, surface: 'asphalt', elevationM: 240, hazard: 'black ice patches', note: 'Braking is fine except the shaded third past the hangars.' },
  { id: 'north-07', name: 'Hollow Star', region: 'North', runwayM: 730, surface: 'packed snow', elevationM: 905, hazard: 'whiteout drift', note: 'Blowing snow erases the centreline; follow the drum markers.' },
  { id: 'north-08', name: 'Ternwatch', region: 'North', runwayM: 860, surface: 'gravel', elevationM: 96, hazard: 'bird flocks', note: 'Terns lift as one sheet when engines spool; climb straight.' },
  { id: 'north-09', name: 'Grimshaw Yard', region: 'North', runwayM: 990, surface: 'dirt', elevationM: 610, hazard: 'frost heave bumps', note: 'Two humps at midfield; touch down before or after, never on.' },
  { id: 'north-10', name: 'Last Lantern', region: 'North', runwayM: 640, surface: 'frozen lake', elevationM: 150, hazard: 'thin ice south end', note: 'Use only the north 500 m; the rest is a skating pond.' },
];
FL.sys.northFieldById = function (id) {
  return FL.data.northFieldBriefs.find(function (f) { return f.id === id; }) || null;
};
