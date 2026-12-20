// Codex: every content table with counts computed live from the data,
// plus feat progress against lifetime stats.
FL.ui.codex = function (root) {
  const c = FL.checkCounts(), L = FL.ledger;
  const stat = (k) => L.stats[k] || 0;
  let html = FL.app.header("Codex", "counts computed from the tables, never hand-written") +
    '<div class="codex-grid">' +
    [["Sorties", c.sorties], ["Airfields", c.fields], ["Planes", c.planes], ["Storm fronts", c.fronts],
     ["Contracts", c.contracts], ["Refits", c.refits], ["Feats", c.feats], ["Forecast gates", c.gates]]
      .map(([k, v]) => '<div class="codex-num"><b>' + v + "</b><span>" + k + "</span></div>").join("") + "</div>";
  html += '<h2 class="region">8 front kinds × 6 regions = 48 storm fronts</h2><div class="codex-list">' +
    FL.data.frontKinds.map((k) => "<div><b>" + k.name + "</b> — " + k.note + "</div>").join("") + "</div>";
  html += '<h2 class="region">36 airfields</h2><div class="codex-list cols">' +
    FL.data.fields.map((x) => "<div>" + x.code + " " + x.name + " · " + x.surface + " " + x.runwayM + " m · elev " + x.elevationM + " m</div>").join("") + "</div>";
  html += '<h2 class="region">60 feats — your ledger</h2><div class="codex-list cols">' +
    FL.data.feats.map((x) => {
      const got = stat(x.stat) >= x.need;
      return '<div class="' + (got ? "got" : "") + '">' + (got ? "★ " : "☆ ") + x.name + " — " + x.stat + " " +
        Math.min(stat(x.stat), x.need) + "/" + x.need + "</div>";
    }).join("") + "</div>";
  html += '<div class="actions"><button class="big" data-next id="back3">← Cover</button>' +
    '<button class="big ghost" id="board4">▤ Sortie board</button></div>' + FL.app.countsBar();
  root.innerHTML = html;
  root.querySelector("#back3").onclick = () => FL.app.show("cover");
  root.querySelector("#board4").onclick = () => FL.app.show("board");
};
