// Deterministic seeded RNG so forecasts, shot mode and replays agree.
FL.rng = function (seed) {
  let s = (seed >>> 0) || 1;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};
FL.pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
FL.range = (r, a, b) => a + r() * (b - a);
FL.int = (r, a, b) => Math.floor(FL.range(r, a, b + 1));
