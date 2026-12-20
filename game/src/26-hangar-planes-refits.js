// Hangar: choose among 12 planes, fit 40 refits across 8 slots.
FL.ui.hangar = function (root) {
  const L = FL.ledger, m = FL.app.mods();
  let html = FL.app.header("Hangar", "refits change real handling numbers") +
    '<h2 class="region">12 planes · 4 classes <span>current mods: agility +' + m.agility.toFixed(2) +
    " · stability +" + m.stability.toFixed(2) + " · cruise +" + m.cruise + " m/s · gear +" + m.gear.toFixed(2) + "</span></h2>" +
    '<div class="planes">';
  FL.data.planes.forEach((p) => {
    const sel = p.id === L.planeId;
    html += '<div class="plane' + (sel ? " sel" : "") + '" style="--hue:' + p.hue + '">' +
      '<div class="p-name">➤ ' + p.name + ' <span>' + p.cls + "</span></div>" +
      '<div class="p-meta">cruise ' + p.cruise + " m/s · agility " + p.agility.toFixed(2) + " · stability " +
      p.stability.toFixed(2) + " · stall " + p.stall + " m/s · ceiling " + FL.fmt(p.ceiling) + " m</div>" +
      '<div class="p-blurb">' + p.blurb + "</div>" +
      (sel ? '<button disabled data-next>✓ On the line</button>'
        : '<button data-plane="' + p.id + '">Roll her out</button>') + "</div>";
  });
  html += '</div><h2 class="region">40 refits · 8 slots × 5 grades <span>one fitted per slot, coins from contracts</span></h2>';
  FL.data.refitSlots.forEach((slot) => {
    html += '<h3 class="slot">' + slot.label + "</h3><div class=\"refits\">";
    FL.data.refits.filter((r) => r.slot === slot.id).forEach((r) => {
      const fitted = L.fitted[slot.id] === r.id;
      const eff = [r.agility && "agility +" + r.agility.toFixed(2), r.stability && "stability +" + r.stability.toFixed(2),
        r.cruise && "cruise +" + r.cruise, r.gear && "gear +" + r.gear.toFixed(2), r.range && "range +" + r.range.toFixed(2)]
        .filter(Boolean).join(" · ");
      html += '<div class="refit' + (fitted ? " sel" : "") + '"><div class="r-name">' + "★".repeat(r.grade) + " " + r.name + "</div>" +
        '<div class="r-meta">' + eff + "</div>" +
        (fitted ? "<button disabled>✓ Fitted</button>"
          : '<button data-refit="' + r.id + '"' + (L.coins < r.cost ? " disabled" : "") + ">Fit · " + r.cost + "c</button>") + "</div>";
    });
    html += "</div>";
  });
  html += '<div class="actions"><button class="big" data-next id="toBoard2">▤ To the sortie board</button>' +
    '<button class="big ghost" id="back2">← Cover</button></div>' + FL.app.countsBar();
  root.innerHTML = html;
  root.querySelectorAll("[data-plane]").forEach((b) => b.onclick = () => {
    L.planeId = b.dataset.plane; L.planesSeen[b.dataset.plane] = 1;
    L.stats.planesFlown = Object.keys(L.planesSeen).length; L.save();
    FL.ui.hangar(root); FL.app.scrollNext(root);
  });
  root.querySelectorAll("[data-refit]").forEach((b) => b.onclick = () => {
    const r = FL.data.refits.find((x) => x.id === b.dataset.refit);
    if (L.coins < r.cost) return;
    L.coins -= r.cost; L.fitted[r.slot] = r.id; L.stats.refits += 1; L.save();
    FL.audio.blip(990, 0.2, 0.07);
    FL.ui.hangar(root); FL.app.scrollNext(root);
  });
  root.querySelector("#toBoard2").onclick = () => FL.app.show("board");
  root.querySelector("#back2").onclick = () => FL.app.show("cover");
};
