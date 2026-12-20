// Boot: verify counts, load ledger, route to cover or a staged shot.
(function () {
  FL.checkCounts();
  FL.ledger.load();
  const shot = new URLSearchParams(location.search).get("shot");
  if (shot) FL.shot(shot);
  else FL.app.show("cover");
})();
