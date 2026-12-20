// STORM LEDGER — 50 Touchdown Scoring Bands
// Score bands mapping touchdown quality to points and pilot remarks.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.touchdownScoringBands = [
    { id: "greased", label: "Greased Ledger", minScore: 95, maxScore: 100, points: 500, remark: "The tower applauds; the mail never felt it." },
    { id: "silk", label: "Silk Arrival", minScore: 88, maxScore: 94, points: 420, remark: "Smooth enough to sign the log in ink." },
    { id: "tidy", label: "Tidy Post", minScore: 80, maxScore: 87, points: 340, remark: "Professional work in honest weather." },
    { id: "firm", label: "Firm but Fair", minScore: 70, maxScore: 79, points: 260, remark: "A definite arrival; cargo unharmed." },
    { id: "thumped", label: "Thumped", minScore: 60, maxScore: 69, points: 190, remark: "Gear earns its pay; check the seals." },
    { id: "bounced", label: "Bounced Once", minScore: 50, maxScore: 59, points: 130, remark: "Two landings for the price of one." },
    { id: "porpoised", label: "Porpoised", minScore: 40, maxScore: 49, points: 85, remark: "Nose and mains arguing down the strip." },
    { id: "arrived", label: "Arrived, Technically", minScore: 30, maxScore: 39, points: 50, remark: "Down, stopped, and mostly on the runway." },
    { id: "crater", label: "Cratered", minScore: 15, maxScore: 29, points: 20, remark: "Mechanics sigh; the ledger records damage." },
    { id: "wreck", label: "Wrecked Post", minScore: 0, maxScore: 14, points: 0, remark: "Salvage the mail first, pride later." }
  ];

  FL.sys.bandForScore = function (bands, score) {
    var found = null;
    (bands || []).forEach(function (band) {
      if (score >= band.minScore && score <= band.maxScore) found = band;
    });
    return found;
  };
})();
