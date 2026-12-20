// Sortie board: 24 sorties grouped by region, grades and locks from ledger.
FL.ui.board = function (root) {
  const L = FL.ledger;
  let html = FL.app.header("Sortie board", "pick a front to ride") + '<div class="board">';
  FL.data.regions.forEach((reg) => {
    html += '<h2 class="region">' + reg.name + ' <span>' + reg.note + '</span></h2><div class="sorties">';
    FL.data.sorties.filter((s) => s.region === reg.id).forEach((s) => {
      const from = FL.data.fields.find((x) => x.id === s.from);
      const to = FL.data.fields.find((x) => x.id === s.to);
      const locked = s.n >= L.unlocked;
      const grade = L.grades[s.id];
      html += '<div class="sortie' + (locked ? " locked" : "") + '">' +
        '<div class="s-name">' + (s.n + 1) + ". " + s.name.split("—")[1].trim() +
        (grade ? ' <b class="grade g' + grade.grade + '">' + grade.grade + "</b>" : "") + "</div>" +
        '<div class="s-route">' + from.code + " " + from.name + " → " + to.code + " " + to.name + "</div>" +
        '<div class="s-meta">' + s.gates + " forecast gates · par " + s.parSec + "s · wind ×" + s.windMul.toFixed(2) +
        " · " + to.surface + " strip " + to.runwayM + " m</div>" +
        '<div class="s-contracts">' + FL.data.contracts.filter((c) => c.sortie === s.n)
          .map((c) => c.clauseName + " " + c.pay + "c").join(" · ") + "</div>" +
        (locked ? '<button disabled>✕ Land the previous sortie to unlock</button>'
          : '<button class="fly" data-sortie="' + s.n + '"' + (s.n === Math.min(L.unlocked - 1, 23) ? " data-next" : "") + ">➤ Fly this front</button>") +
        "</div>";
    });
    html += "</div>";
  });
  html += '</div><div class="actions"><button class="big ghost" id="back">← Cover</button>' +
    '<button class="big ghost" id="hangar2">⚙ Hangar</button></div>' + FL.app.countsBar();
  root.innerHTML = html;
  root.querySelectorAll("[data-sortie]").forEach((b) => b.onclick = () => {
    FL.audio.ensure();
    FL.app.sortieN = +b.dataset.sortie;
    FL.app.show("flight");
  });
  root.querySelector("#back").onclick = () => FL.app.show("cover");
  root.querySelector("#hangar2").onclick = () => FL.app.show("hangar");
};
