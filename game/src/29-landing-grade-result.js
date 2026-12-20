// Result screen: graded landing breakdown, contract payouts, next step.
FL.ui.result = function (root) {
  const { f, landing, settle } = FL.app.lastResult;
  const next = Math.min(23, f.sortie.n + 1);
  root.innerHTML =
    FL.app.header("Ledger entry — " + f.sortie.name, f.plane.name) +
    '<div class="result"><div class="big-grade g' + landing.grade + '">' + landing.grade + "</div>" +
    '<div class="r-word">' + landing.word + "</div>" +
    '<table class="ledger-table">' +
    "<tr><td>Sink rate</td><td>" + landing.sink + " m/s</td><td>" + landing.sinkScore + " / 40</td></tr>" +
    "<tr><td>Centreline offset</td><td>" + landing.centre + "</td><td>" + landing.centreScore + " / 30</td></tr>" +
    "<tr><td>Touchdown speed</td><td>" + landing.speed + " m/s</td><td>" + landing.speedScore + " / 30</td></tr>" +
    "<tr><td>Gates threaded</td><td>" + f.hits + " ✓ / " + f.misses + " ✗</td><td>" + settle.gatePay + "c</td></tr>" +
    "<tr><td>Contracts kept (" + settle.done.length + "/4)</td><td>" +
      (settle.done.map((c) => c.clauseName).join(", ") || "none this time") + "</td><td>" + settle.contractPay + "c</td></tr>" +
    "<tr><td>Landing grade pay</td><td>" + landing.total + " pts</td><td>" + settle.gradePay + "c</td></tr>" +
    '<tr class="total"><td>Credited to ledger</td><td></td><td>+' + settle.total + "c · balance " + FL.ledger.coins + "c</td></tr>" +
    "</table>" +
    '<div class="r-log">' + f.log.slice(-6).map((l) => "<div>· " + l + "</div>").join("") + "</div></div>" +
    '<div class="actions"><button class="big" data-next id="nextSortie">➤ Next sortie: ' +
      FL.data.sorties[next].name + '</button>' +
    '<button class="big ghost" id="again">↻ Refly this front</button>' +
    '<button class="big ghost" id="toHangar3">⚙ Spend in hangar</button>' +
    '<button class="big ghost" id="toBoard3">▤ Sortie board</button></div>' + FL.app.countsBar();
  root.querySelector("#nextSortie").onclick = () => { FL.app.sortieN = next; FL.app.show("flight"); };
  root.querySelector("#again").onclick = () => FL.app.show("flight");
  root.querySelector("#toHangar3").onclick = () => FL.app.show("hangar");
  root.querySelector("#toBoard3").onclick = () => FL.app.show("board");
};
