// 12 flyable planes across 4 classes, each with real handling numbers.
FL.data.planes = [
  ["Mothwing", "trainer", 42, 1.25, 0.8], ["Paper Kite", "trainer", 38, 1.35, 0.7], ["Sparrowhawk", "trainer", 48, 1.15, 0.9],
  ["Ledger Mule", "cargo", 55, 0.8, 1.3], ["Barrelback", "cargo", 60, 0.75, 1.45], ["Oxcart", "cargo", 52, 0.85, 1.2],
  ["Storm Petrel", "racer", 86, 1.5, 0.75], ["Glass Dart", "racer", 95, 1.65, 0.65], ["Vesper Swift", "racer", 90, 1.55, 0.7],
  ["Front Runner", "storm", 70, 1.2, 1.05], ["Gust Ledger", "storm", 66, 1.3, 1.0], ["Eye Wall", "storm", 74, 1.15, 1.15],
].map((p, i) => ({
  id: "pl" + i, name: p[0], cls: p[1], cruise: p[2], agility: p[3], stability: p[4],
  stall: Math.round(p[2] * 0.45), ceiling: 2600 + i * 160, hue: (i * 47) % 360,
  blurb: p[1] === "trainer" ? "Forgiving in a crosswind." : p[1] === "cargo" ? "Carries the contract, shrugs at gusts."
    : p[1] === "racer" ? "Fast through the gate, twitchy on final." : "Built to ride a front, not fight it.",
}));
