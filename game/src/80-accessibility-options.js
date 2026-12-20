// STORM LEDGER — 80 accessibility options: toggles, sliders, defaults, groups.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.accessibilityOptions = [
    { id: "colorblindHud", label: "Colour-blind HUD palette", kind: "toggle", group: "vision", def: false, help: "Blue/orange instead of red/green" },
    { id: "hudScale", label: "HUD scale", kind: "slider", group: "vision", def: 1, min: 0.8, max: 1.6, step: 0.1, help: "Larger gauges and text" },
    { id: "highContrast", label: "High-contrast outlines", kind: "toggle", group: "vision", def: false, help: "Dark halo behind HUD text" },
    { id: "reduceShake", label: "Reduce camera shake", kind: "slider", group: "motion", def: 0, min: 0, max: 1, step: 0.25, help: "Calms turbulence motion" },
    { id: "reduceFlash", label: "Reduce lightning flash", kind: "toggle", group: "motion", def: false, help: "Softens storm strobes" },
    { id: "autoLevel", label: "Gentle auto-level", kind: "toggle", group: "control", def: false, help: "Wings ease back to level" },
    { id: "controlSensitivity", label: "Control sensitivity", kind: "slider", group: "control", def: 1, min: 0.5, max: 1.5, step: 0.1, help: "Stick response curve" },
    { id: "captions", label: "Sound captions", kind: "toggle", group: "audio", def: true, help: "Text for horns and radio" },
    { id: "monoAudio", label: "Mono audio", kind: "toggle", group: "audio", def: false, help: "No left/right panning" },
    { id: "subtitleSize", label: "Caption size", kind: "slider", group: "audio", def: 1, min: 0.8, max: 1.8, step: 0.2, help: "Caption text scale" },
    { id: "holdToConfirm", label: "Hold to confirm", kind: "toggle", group: "control", def: false, help: "Prevents accidental resets" },
    { id: "pauseOnFocusLoss", label: "Pause when tab hidden", kind: "toggle", group: "control", def: true, help: "Flight waits for you" }
  ];
  FL.sys.defaultAccessibility = function () {
    var out = {};
    FL.data.accessibilityOptions.forEach(function (o) { out[o.id] = o.def; });
    return out;
  };
})();
