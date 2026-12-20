// STORM LEDGER — 81 save slot metadata: slot schema, fields, and labels.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.saveSlotMetadata = [
    { slot: 1, key: "stormLedger.slot1", label: "Ledger One", kind: "manual", maxContracts: 36, version: 3, checksum: true },
    { slot: 2, key: "stormLedger.slot2", label: "Ledger Two", kind: "manual", maxContracts: 36, version: 3, checksum: true },
    { slot: 3, key: "stormLedger.slot3", label: "Ledger Three", kind: "manual", maxContracts: 36, version: 3, checksum: true },
    { slot: 4, key: "stormLedger.auto", label: "Autosave", kind: "auto", maxContracts: 36, version: 3, checksum: true },
    { slot: 5, key: "stormLedger.quick", label: "Quick Save", kind: "quick", maxContracts: 36, version: 3, checksum: false },
    { slot: 6, key: "stormLedger.checkpoint", label: "Front Checkpoint", kind: "checkpoint", maxContracts: 36, version: 3, checksum: true },
    { slot: 7, key: "stormLedger.settings", label: "Settings", kind: "settings", maxContracts: 0, version: 2, checksum: false },
    { slot: 8, key: "stormLedger.records", label: "Flight Records", kind: "records", maxContracts: 0, version: 2, checksum: true },
    { slot: 9, key: "stormLedger.backup", label: "Backup Ledger", kind: "backup", maxContracts: 36, version: 3, checksum: true },
    { slot: 10, key: "stormLedger.ghost", label: "Best Ghost", kind: "ghost", maxContracts: 0, version: 1, checksum: false }
  ];
  FL.sys.saveSlotByKey = function (key) {
    var list = FL.data.saveSlotMetadata;
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return null;
  };
})();
