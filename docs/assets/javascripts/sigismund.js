(function () {
  const armies = {'sons-of-sigismund':'sigismund','esoteric-cabal':'thousand-sons','heralds-of-decay':'death-guard','blood-angels':'blood-angels'};
  const army = location.pathname.split('/').find(x => armies[x]);
  if (army) { document.body.dataset.army = armies[army]; if (army === 'sons-of-sigismund') document.body.setAttribute('data-sigismund',''); }
})();
