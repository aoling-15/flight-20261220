// 6 storm regions, each with its own terrain palette and wind character.
FL.data.regions = [
  { id: "coast", name: "Gullspine Coast", terrain: "coast", sky: ["#1b3a5c", "#e8a56b"], far: "#2c4a6e", mid: "#3d6b5a", near: "#274435", wind: 1.0, note: "Sea-breeze fronts roll in off the water." },
  { id: "mesa", name: "Cinder Mesa", terrain: "mesa", sky: ["#3a2b52", "#f2b879"], far: "#6e4a5e", mid: "#9c6248", near: "#5e3a2c", wind: 1.15, note: "Thermal columns kick off the hot rock." },
  { id: "fjord", name: "Vesper Fjord", terrain: "fjord", sky: ["#14273d", "#9fc6d8"], far: "#33506e", mid: "#2e5a52", near: "#1d3a34", wind: 1.25, note: "Katabatic gusts pour down the fjord walls." },
  { id: "steppe", name: "Amber Steppe", terrain: "steppe", sky: ["#274b73", "#f6d492"], far: "#7a7a52", mid: "#a8894e", near: "#6e5a33", wind: 0.9, note: "Long clean fronts, nowhere to hide." },
  { id: "volcano", name: "Ashfall Reach", terrain: "volcano", sky: ["#2b1e33", "#e07a4e"], far: "#4e3350", mid: "#5e3a3a", near: "#33222a", wind: 1.4, note: "Ash devils spin up without warning — except the forecast." },
  { id: "polar", name: "Whiteout Shelf", terrain: "polar", sky: ["#1e3a52", "#cfe6ef"], far: "#7fa3b8", mid: "#a8c4d4", near: "#dfeaf0", wind: 1.3, note: "Blowing snow, honest instruments." },
];
