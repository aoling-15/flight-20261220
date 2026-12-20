// 48 storm fronts: 8 front kinds x 6 regions. Each kind bends the wind a
// different way; the forecast panel prints the exact vector in advance.
FL.data.frontKinds = [
  { id: "gust", name: "Gust Wall", push: 1.0, lift: 0.2, note: "A shove sideways at the gate." },
  { id: "thermal", name: "Thermal Column", push: 0.2, lift: 1.0, note: "Free altitude if you centre it." },
  { id: "downdraft", name: "Downdraft Sheet", push: 0.3, lift: -1.0, note: "The sky presses down. Add power." },
  { id: "shear", name: "Wind Shear", push: 0.8, lift: -0.5, note: "Speed bleeds as you cross." },
  { id: "rotor", name: "Rotor Curl", push: 0.6, lift: 0.6, note: "Rolls you toward the ridge." },
  { id: "tail", name: "Tailwind River", push: 0.1, lift: 0.1, note: "A river of air going your way." },
  { id: "head", name: "Headwind Gate", push: 0.4, lift: 0.0, note: "Slow going, honest flying." },
  { id: "eye", name: "Eye Calm", push: 0.0, lift: 0.0, note: "Still air inside the storm." },
];
FL.data.fronts = [];
FL.data.regions.forEach((reg) => {
  FL.data.frontKinds.forEach((k) => {
    FL.data.fronts.push({ id: reg.id + "-" + k.id, region: reg.id, kind: k.id, name: reg.name.split(" ")[0] + " " + k.name });
  });
});
