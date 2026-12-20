// STORM LEDGER — 72 Tutorial Checkpoints
// Guided first flights: each checkpoint teaches one system, in order.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.tutorialCheckpoints = [
    { step: 1, id: "tut-throttle", title: "Throttle Up", teaches: "takeoff", prompt: "Hold throttle until the strip falls away.", reward: 20 },
    { step: 2, id: "tut-climb", title: "Find Your Air", teaches: "climb & cruise", prompt: "Climb to the marked altitude band.", reward: 20 },
    { step: 3, id: "tut-ring", title: "First Flip", teaches: "flip rings", prompt: "Fly through the ring. The world will turn.", reward: 40 },
    { step: 4, id: "tut-cargo", title: "Mind the Seals", teaches: "cargo care", prompt: "Deliver without breaking the wax seal.", reward: 40 },
    { step: 5, id: "tut-wind", title: "Read the Wind", teaches: "crosswind", prompt: "Crab into the crosswind on final approach.", reward: 50 },
    { step: 6, id: "tut-front", title: "Meet a Front", teaches: "storm fronts", prompt: "Cross the squall line and keep your heading.", reward: 70 },
    { step: 7, id: "tut-hub", title: "Sorting Hubs", teaches: "hub turnaround", prompt: "Drop post at a hub and collect the next sack.", reward: 50 },
    { step: 8, id: "tut-ledger", title: "Sign the Ledger", teaches: "reputation", prompt: "Enter your name and claim your first standing.", reward: 60 },
    { step: 9, id: "tut-repair", title: "Patch & Policy", teaches: "insurance & repairs", prompt: "Buy cover, then patch the canvas you bent.", reward: 60 },
    { step: 10, id: "tut-solo", title: "Solo Post", teaches: "full sortie", prompt: "One contract, start to finish, no instructor.", reward: 120 }
  ];
  FL.sys.nextCheckpoint = function (completedSteps) {
    for (var i = 0; i < FL.data.tutorialCheckpoints.length; i++) {
      if (completedSteps.indexOf(FL.data.tutorialCheckpoints[i].step) === -1) {
        return FL.data.tutorialCheckpoints[i];
      }
    }
    return null;
  };
})();
