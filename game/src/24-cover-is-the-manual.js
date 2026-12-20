// Cover = manual: hook, four system cards, how to fly, counts strip.
FL.ui.cover = function (root) {
  root.innerHTML =
    FL.app.header("A storm-front contract flight game", "forecast = execution") +
    '<canvas id="coverCanvas" width="1280" height="720" class="stage"></canvas>' +
    '<div class="cards">' +
    '<div class="card"><h3>◆ 1 · Read the forecast</h3><p>Every gate prints its exact wind — NEXT and THEN. The push, lift and headwind you read are the numbers the sky will apply. Plan the correction before you arrive.</p></div>' +
    '<div class="card"><h3>◎ 2 · Thread the rings</h3><p>Fly the chase view through forecast rings over coast, mesa, fjord, steppe, volcano and polar shelf. Arrow keys / WASD pitch &amp; roll, W/S or Shift/Ctrl throttle, Space boost.</p></div>' +
    '<div class="card"><h3>⚙ 3 · Refit between legs</h3><p>40 refits in 8 slots change real handling — agility, stability, cruise, gear. Spend contract coins in the hangar; pick from 12 planes in 4 classes.</p></div>' +
    '<div class="card"><h3>▼ 4 · Land for a grade</h3><p>Every sortie ends on a lit runway. Sink, centreline and touchdown speed are scored into an S–F ledger grade, and 96 contract clauses pay out on top.</p></div>' +
    '</div>' +
    '<div class="actions"><button class="big" data-next id="toBoard">▤ Open the sortie board (24 sorties)</button>' +
    '<button class="big ghost" id="toHangar">⚙ Hangar — 12 planes · 40 refits</button>' +
    '<button class="big ghost" id="toCodex">▦ Codex — every table, counted live</button></div>' +
    '<p class="hint">Keyboard: ←→ roll · ↑↓ pitch · Shift/Ctrl throttle · Space boost · L land on final · M mute. Touch buttons appear in flight. Progress saves in your browser.</p>' +
    FL.app.countsBar();
  // staged cover scene: busiest true state, deterministic
  const sortie = FL.data.sorties[10];
  const f = FL.sys.newFlight(sortie, FL.data.planes[9], FL.app.mods());
  f.dist = f.plan.gates[2].dist - 620; f.gateIdx = 2; f.hits = 2;
  f.alt = f.plan.gates[2].alt + 30; f.x = f.plan.gates[2].x - 0.18; f.roll = 0.2; f.pitch = 0.12;
  f.speed = 74; f.heading = 102; f.t = 48; f.log = ["Gate 1 threaded (Gust Wall, forecast held)", "Gate 2 threaded (Thermal Column, forecast held)"];
  FL.render.scene(root.querySelector("#coverCanvas"), f, 3.2);
  root.querySelector("#toBoard").onclick = () => { FL.audio.ensure(); FL.app.show("board"); };
  root.querySelector("#toHangar").onclick = () => FL.app.show("hangar");
  root.querySelector("#toCodex").onclick = () => FL.app.show("codex");
};
