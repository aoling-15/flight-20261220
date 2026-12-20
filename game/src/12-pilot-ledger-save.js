// Pilot ledger: coins, unlocked sorties, fitted refits, lifetime stats.
FL.ledger = {
  coins: 120, unlocked: 1, planeId: "pl0", fitted: {}, grades: {}, best: {},
  stats: { gates: 0, sorties: 0, greased: 0, contracts: 0, fronts: 0, lowGates: 0, eyeCalms: 0,
    thermals: 0, refits: 0, planesFlown: 1, fieldsLanded: 0, coinsEarned: 0 },
  planesSeen: { pl0: 1 }, fieldsSeen: {},
  load() {
    try {
      const raw = localStorage.getItem("storm-ledger-v1");
      if (raw) Object.assign(this, JSON.parse(raw));
    } catch (e) { /* fresh ledger */ }
  },
  save() {
    try { localStorage.setItem("storm-ledger-v1", JSON.stringify(this)); } catch (e) { /* private mode */ }
  },
};
