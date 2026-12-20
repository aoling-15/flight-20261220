// 96 contracts: 24 sorties x 4 contract clauses. Cargo, clause, payout.
(function () {
  const cargo = ["mail sacks", "vaccine crates", "lighthouse oil", "survey film", "seed grain", "radio valves",
    "wedding cake", "ice blocks", "chart tubes", "spare props", "storm glass", "rescue flares"];
  const clauses = [
    { id: "ontime", name: "On the minute", rule: "Beat the ledger time" },
    { id: "gentle", name: "Glass cargo", rule: "Land with sink under 2.5 m/s" },
    { id: "low", name: "Under the wire", rule: "Cross 3 gates below 300 m" },
    { id: "clean", name: "Clean ledger", rule: "No gate missed, no stall" },
  ];
  FL.data.contracts = [];
  for (let s = 0; s < 24; s++) {
    clauses.forEach((c, ci) => {
      FL.data.contracts.push({
        id: "ct" + s + "-" + ci, sortie: s, clause: c.id, clauseName: c.name, rule: c.rule,
        cargo: cargo[(s * 5 + ci * 3) % 12], pay: 40 + ((s * 37 + ci * 53) % 220),
      });
    });
  }
  FL.data.clauses = clauses;
})();
