// STORM LEDGER — 49 Landing Grade Rubric
// How tower judges grade each storm-mail arrival, criterion by criterion.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.landingGradeRubric = [
    { id: "touchdown-point", criterion: "Touchdown point", weight: 25, excellent: "On the painted ledger line", poor: "Long, floating past the pier sheds" },
    { id: "sink-rate", criterion: "Sink rate", weight: 20, excellent: "Under 120 fpm, a sigh not a thump", poor: "Over 500 fpm, gear groaning" },
    { id: "centerline", criterion: "Centerline tracking", weight: 15, excellent: "Nosewheel kisses the stripe", poor: "Drifting toward the windsock" },
    { id: "airspeed", criterion: "Threshold speed", weight: 15, excellent: "Within 3 knots of target", poor: "Hot and ballooning in ground effect" },
    { id: "flare", criterion: "Flare timing", weight: 10, excellent: "One smooth round-out", poor: "Double flare or none at all" },
    { id: "crosswind", criterion: "Crosswind correction", weight: 10, excellent: "Wing down, no side-load", poor: "Crabbed touchdown, tires screaming" },
    { id: "rollout", criterion: "Rollout control", weight: 5, excellent: "Straight, gentle braking", poor: "Weaving, brakes smoking" },
    { id: "cargo-state", criterion: "Cargo condition", weight: 10, excellent: "Seals intact, ledgers dry", poor: "Parcels shifted, ink everywhere" },
    { id: "comms", criterion: "Tower communication", weight: 5, excellent: "Crisp calls, readbacks exact", poor: "Silent until the chocks are in" },
    { id: "style", criterion: "Storm style", weight: 5, excellent: "Calm hands in ugly weather", poor: "Visible panic on short final" }
  ];

  FL.sys.rubricMaxScore = function (rubric) {
    return (rubric || []).reduce(function (sum, row) { return sum + row.weight; }, 0);
  };
})();
