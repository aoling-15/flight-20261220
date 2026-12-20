// Shot director: ?shot=cover|flight|final|hangar|codex stages the busiest
// true state deterministically for screenshots (1280x480 stage crops).
FL.shot = function (name) {
  const root = FL.app.el("app");
  if (name === "hangar") { FL.app.show("hangar"); return; }
  if (name === "codex") { FL.app.show("codex"); return; }
  if (name === "board") { FL.app.show("board"); return; }
  const sortie = FL.data.sorties[name === "final" ? 14 : 10];
  const f = FL.sys.newFlight(sortie, FL.data.planes[9], { agility: 0.2, stability: 0.25, cruise: 8, gear: 0.36, range: 0.3 });
  if (name === "final") {
    f.gateIdx = f.plan.gates.length; f.hits = f.plan.gates.length - 1; f.misses = 1;
    f.plan.gates.forEach((g, i) => { g.state = i === 3 ? "missed" : "hit"; });
    f.phase = "final"; f.dist = f.plan.totalDist - 780; f.alt = 150; f.x = 0.08;
    f.speed = 46; f.pitch = -0.08; f.roll = 0.06; f.heading = 94; f.t = 132; f.vspeed = -2.1;
    f.log = ["Gate threaded (Rotor Curl, forecast held)", "Final: centre her, sink under 2.5 m/s"];
  } else {
    f.gateIdx = 2; f.hits = 2; f.dist = f.plan.gates[2].dist - 620;
    f.alt = f.plan.gates[2].alt + 30; f.x = f.plan.gates[2].x - 0.18;
    f.roll = 0.2; f.pitch = 0.12; f.speed = 74; f.heading = 102; f.t = 48; f.vspeed = 3.4;
    f.windNow = { x: f.plan.gates[2].windX * 0.6, y: f.plan.gates[2].windY * 0.6 };
    f.log = ["Gate 1 threaded (Gust Wall, forecast held)", "Gate 2 threaded (Thermal Column, forecast held)"];
  }
  root.innerHTML = FL.app.header(sortie.name, f.plane.name) +
    '<canvas id="stage" width="1280" height="720" class="stage"></canvas>' + FL.app.countsBar();
  FL.render.scene(root.querySelector("#stage"), f, 3.2);
};
