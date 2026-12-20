// App shell: screen router. After every action we scroll straight to the
// control the player needs next — never back to the top, never one-screen.
FL.app = {
  screen: "cover", sortieN: 0, flight: null, raf: 0, lastTs: 0,
  el(id) { return document.getElementById(id); },
  show(name) {
    this.screen = name;
    cancelAnimationFrame(this.raf);
    const root = this.el("app");
    root.innerHTML = "";
    FL.ui[name](root);
    if (name === "cover") { window.scrollTo(0, 0); return; }
    const next = root.querySelector("[data-next]") || root.querySelector("button");
    if (next) next.scrollIntoView({ behavior: "smooth", block: "center" });
  },
  scrollNext(root) {
    const next = (root || document).querySelector("[data-next]");
    if (next) next.scrollIntoView({ behavior: "smooth", block: "center" });
  },
  plane() { return FL.data.planes.find((p) => p.id === FL.ledger.planeId) || FL.data.planes[0]; },
  mods() {
    const m = { agility: 0, stability: 0, cruise: 0, gear: 0, range: 0 };
    Object.values(FL.ledger.fitted).forEach((id) => {
      const r = FL.data.refits.find((x) => x.id === id);
      if (r) for (const k in m) m[k] += r[k] || 0;
    });
    return m;
  },
  header(title, sub) {
    return '<div class="mast"><div class="mast-title">◆ STORM LEDGER</div>' +
      '<div class="mast-hook">' + FL.hook + '</div>' +
      '<div class="mast-sub">' + title + (sub ? " · " + sub : "") + '</div>' +
      '<div class="mast-coins">● ' + FL.ledger.coins + ' coins · ' + FL.app.plane().name + '</div></div>';
  },
  countsBar() { return '<div class="counts">' + FL.countsStrip() + '</div>'; },
};
