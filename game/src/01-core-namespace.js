// STORM LEDGER — core namespace. Hook: every contract is a storm front you
// must ride; the wind forecast printed for the next two gates is the exact
// wind the simulation will apply when you reach them. Forecast = execution.
window.FL = {
  data: {}, sys: {}, ui: {}, render: {},
  hook: "Ride the storm front: the forecast for the next two gates is the exact wind you will meet.",
  title: "STORM LEDGER",
};
FL.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
FL.lerp = (a, b, t) => a + (b - a) * t;
FL.fmt = (n) => Math.round(n).toLocaleString("en-US");
FL.pad3 = (n) => String(Math.round(((n % 360) + 360) % 360)).padStart(3, "0");
