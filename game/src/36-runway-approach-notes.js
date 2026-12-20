// 36-runway-approach-notes.js — Approach profiles couriers fly into storm fields:
// glide angles, decision heights, visual cues and go-around triggers per profile.
window.FL = window.FL || {}; FL.data = FL.data || {}; FL.sys = FL.sys || {};
FL.data.runwayApproachNotes = [
  { id: 'app-01', profile: 'Lantern Final', glideDeg: 3.0, decisionM: 60, cue: 'paired green lanterns', goAround: 'lanterns not paired by decision height', note: 'Standard night arrival at snow strips.' },
  { id: 'app-02', profile: 'Cliff Step-Down', glideDeg: 4.5, decisionM: 90, cue: 'white cliff notch', goAround: 'sink rate over 4 m/s below 120 m', note: 'Steep to clear rotor, flare late and firm.' },
  { id: 'app-03', profile: 'Surf Line', glideDeg: 3.2, decisionM: 45, cue: 'foam line parallel to strip', goAround: 'mist bank crossing the threshold', note: 'Use surf as a horizon when sea and sky merge.' },
  { id: 'app-04', profile: 'Valley Thread', glideDeg: 3.8, decisionM: 110, cue: 'river bend then barn roof', goAround: 'not aligned by the barn', note: 'One-way valley; commit point is the second bend.' },
  { id: 'app-05', profile: 'Upslope Arrival', glideDeg: 5.0, decisionM: 75, cue: 'strip rising to the cairn', goAround: 'none past the fence; land or roll uphill', note: 'Slope does the braking; brakes are a backup.' },
  { id: 'app-06', profile: 'Ice Sheet', glideDeg: 2.8, decisionM: 50, cue: 'drum markers converging', goAround: 'cracks audible on low pass', note: 'Shallow, flat, no flare theatrics on frozen lakes.' },
  { id: 'app-07', profile: 'Gust Funnel', glideDeg: 3.5, decisionM: 80, cue: 'windsock snapping sideways', goAround: 'two consecutive gust corrections fail', note: 'Expect the shove at midfield, not at touchdown.' },
  { id: 'app-08', profile: 'Tide Window', glideDeg: 3.0, decisionM: 40, cue: 'red floats marking channels', goAround: 'water over the centreline markers', note: 'If floats bob, the strip is already a canal.' },
  { id: 'app-09', profile: 'Shadow Final', glideDeg: 3.6, decisionM: 65, cue: 'lanterns inside ridge shadow', goAround: 'strip lost in shadow glare transition', note: 'Eyes need 20 s to adapt; slow the circuit.' },
  { id: 'app-10', profile: 'Storm Break', glideDeg: 4.0, decisionM: 100, cue: 'rain curtain edge lit by field lamps', goAround: 'curtain closes over the field', note: 'Punch through the gap, never orbit inside the cell.' },
];
FL.sys.approachByProfile = function (profile) {
  return FL.data.runwayApproachNotes.find(function (a) { return a.profile === profile; }) || null;
};
