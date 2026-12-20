// 40 refits: 8 slots x 5 grades. Fitted between legs, they change real
// handling numbers (agility / stability / cruise / stall margin).
(function () {
  const slots = [
    ["wing", "Wing", ["Canvas Patch", "Rib Stitch", "Laminar Skin", "Gull Winglet", "Storm Spar"]],
    ["prop", "Propeller", ["Wooden Club", "Carved Pitch", "Feathering Hub", "Scimitar Blades", "Contra Pair"]],
    ["tail", "Tail", ["Bigger Rudder", "Ventral Fin", "Trim Tabs", "All-Flying Tail", "Gust Vane"]],
    ["gear", "Gear", ["Bungee Cords", "Oleo Struts", "Tundra Tyres", "Ski Set", "Float Kit"]],
    ["engine", "Engine", ["Fresh Plugs", "Turbo Ring", "Water Injection", "Radial Swap", "Storm Tune"]],
    ["instruments", "Instruments", ["Ball Compass", "Gyro Horizon", "Radar Altimeter", "Storm Scope", "Ledger Autopilot"]],
    ["frame", "Frame", ["Dope & Fabric", "Steel Tube", "Riveted Monocoque", "Carbon Spars", "Titanium Spine"]],
    ["tank", "Tank", ["Extra Jerry", "Wing Bladders", "Ferry Tank", "Drop Tank", "Self-Sealing Cell"]],
  ];
  FL.data.refits = [];
  slots.forEach(([slot, label, names]) => {
    names.forEach((name, g) => {
      FL.data.refits.push({
        id: slot + g, slot, slotLabel: label, name, grade: g + 1, cost: 30 + g * 55,
        agility: slot === "wing" || slot === "tail" ? 0.04 * (g + 1) : 0,
        stability: slot === "frame" || slot === "instruments" ? 0.05 * (g + 1) : 0,
        cruise: slot === "engine" || slot === "prop" ? 2 * (g + 1) : 0,
        gear: slot === "gear" ? 0.12 * (g + 1) : 0,
        range: slot === "tank" ? 0.1 * (g + 1) : 0,
      });
    });
  });
  FL.data.refitSlots = slots.map(([id, label]) => ({ id, label }));
})();
