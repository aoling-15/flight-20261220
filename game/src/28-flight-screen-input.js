// Flight screen: canvas stage, keyboard + touch input, landing trigger.
FL.ui.flight = function (root) {
  const sortie = FL.data.sorties[FL.app.sortieN];
  const f = FL.sys.newFlight(sortie, FL.app.plane(), FL.app.mods());
  FL.app.flight = f;
  const from = FL.data.fields.find((x) => x.id === sortie.from);
  const to = FL.data.fields.find((x) => x.id === sortie.to);
  root.innerHTML =
    FL.app.header(sortie.name, from.code + " → " + to.code + " · " + f.plane.name) +
    '<canvas id="stage" width="1280" height="720" class="stage" data-next tabindex="0" aria-label="Flight view: chase camera, forecast rings, lit instruments"></canvas>' +
    '<div class="touch">' +
    '<button data-k="left">◀ roll</button><button data-k="up">▲ climb</button><button data-k="down">▼ descend</button><button data-k="right">roll ▶</button>' +
    '<button data-k="thrUp">＋ throttle</button><button data-k="thrDn">－ throttle</button>' +
    '<button id="landBtn" class="land">▼ LAND (L)</button><button id="muteBtn">♪ M</button><button id="abortBtn">← Abort</button></div>' +
    '<p class="hint">←→/AD roll · ↑↓ pitch · Shift/Ctrl throttle · Space boost · L land on final · M mute. ' +
    'The forecast panel is exact: counter the printed push before the ring.</p>' + FL.app.countsBar();
  const canvas = root.querySelector("#stage");
  canvas.focus();
  const keys = {};
  const input = { roll: 0, pitch: 0, throttle: 0 };
  const onKey = (down) => (e) => {
    if (FL.app.screen !== "flight") return;
    const k = e.key.toLowerCase();
    keys[k] = down;
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
    if (down && k === "m") FL.audio.toggleMute();
    if (down && k === "l") tryLand();
  };
  const kd = onKey(true), ku = onKey(false);
  window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
  root.querySelectorAll("[data-k]").forEach((b) => {
    const k = b.dataset.k;
    const on = (e) => { e.preventDefault(); keys[k] = true; };
    const off = () => { keys[k] = false; };
    b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off);
  });
  function tryLand() {
    if (f.phase !== "final") { f.log.push("Not on final yet — thread the rings first"); return; }
    const remain = f.plan.totalDist - f.dist;
    if (remain > 500) { f.log.push("Too far out to land: " + Math.round(remain) + " m to the strip"); return; }
    f.phase = "landed";
    FL.audio.thump();
    finish();
  }
  root.querySelector("#landBtn").onclick = tryLand;
  root.querySelector("#muteBtn").onclick = (e) => { e.target.textContent = FL.audio.toggleMute() ? "✕ M" : "♪ M"; };
  root.querySelector("#abortBtn").onclick = () => { cleanup(); FL.app.show("board"); };
  function cleanup() {
    window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku);
    cancelAnimationFrame(FL.app.raf);
  }
  function finish() {
    cleanup();
    const landing = FL.sys.gradeLanding(f);
    const settle = FL.sys.settleSortie(f, landing);
    FL.app.lastResult = { f, landing, settle };
    FL.app.show("result");
  }
  FL.app.lastTs = performance.now();
  const loop = (ts) => {
    if (FL.app.screen !== "flight") return;
    const dt = Math.min(0.05, (ts - FL.app.lastTs) / 1000 || 0.016);
    FL.app.lastTs = ts;
    input.roll = (keys["arrowright"] || keys["d"] || keys["right"] ? 1 : 0) - (keys["arrowleft"] || keys["a"] || keys["left"] ? 1 : 0);
    input.pitch = (keys["arrowup"] || keys["w"] || keys["up"] ? 1 : 0) - (keys["arrowdown"] || keys["s"] || keys["down"] ? 1 : 0);
    input.throttle = (keys["shift"] || keys["thrUp"] ? 1 : 0) - (keys["control"] || keys["thrDn"] ? 1 : 0);
    if (keys[" "]) f.throttle = Math.min(1, f.throttle + dt * 1.4);
    FL.sys.stepFlight(f, input, dt);
    if (f.phase === "final" && f.alt <= 2) { f.phase = "landed"; FL.audio.thump(); finish(); return; }
    if (f.phase === "crashed") {
      f.phase = "landed"; f.vspeed = -8; finish(); return;
    }
    if (f.dist > f.plan.totalDist + 900 && f.phase === "final") {
      f.log.push("You overflew the strip — go around next time");
      f.phase = "landed"; finish(); return;
    }
    FL.render.scene(canvas, f, ts / 1000);
    FL.app.raf = requestAnimationFrame(loop);
  };
  FL.app.raf = requestAnimationFrame(loop);
};
