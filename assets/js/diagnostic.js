/*!
 * diagnostic.js — autodiagnostic (page Contact, bloc repliable #diagnostic) :
 * compte les réponses « non », puis ajoute le résultat au message du formulaire de la même page.
 */
(function () {
  'use strict';
  var form = document.getElementById('diag');
  if (!form) return;
  var out = {};
  Array.prototype.forEach.call(document.querySelectorAll('[data-out]'), function (el) { out[el.getAttribute('data-out')] = el; });
  var cta = document.getElementById('diag-cta');
  var live = document.getElementById('diag-live');
  var questions = Array.prototype.slice.call(form.querySelectorAll('.diag__q'));
  var timer = 0;

  var UI = window.PSW_UI || { tick: function () {} };
  var pli = document.getElementById('diagnostic');
  var demande = document.getElementById('form-maquette');
  var resume = '';

  // Le bloc s'ouvre tout seul quand on arrive par un lien vers #diagnostic
  function ouvrirSiDemande() { if (pli && pli.tagName === 'DETAILS' && location.hash === '#diagnostic') pli.open = true; }
  ouvrirSiDemande();
  window.addEventListener('hashchange', ouvrirSiDemande);
  Array.prototype.forEach.call(document.querySelectorAll('a[href="#diagnostic"]'), function (a) {
    a.addEventListener('click', function () { if (pli && pli.tagName === 'DETAILS') pli.open = true; });
  });

  function update(e) {
    var answered = 0, bad = [];
    var before = out.score.textContent;
    questions.forEach(function (q) {
      var c = q.querySelector('input:checked');
      if (c) { answered++; if (c.value === 'non') bad.push(q.getAttribute('data-label')); }
    });
    var n = bad.length;
    out.score.textContent = String(n);
    // Le score qui change remonte en se défloutant (200 ms) : on voit qu'il a bougé
    if (e && before !== String(n)) UI.tick(out.score, e);
    out.scoreLabel.textContent = n > 1 ? 'points à revoir' : 'point à revoir';
    var verdict;
    if (!answered) verdict = 'Répondez aux questions : le résultat s\'affiche ici au fur et à mesure.';
    else if (n === 0) verdict = 'Votre site tient la route sur l\'essentiel. S\'il s\'agit surtout de le faire vivre (horaires, photos, nouveautés), la maintenance suffit peut-être.';
    else if (n <= 2) verdict = 'Quelques points freinent vos visiteurs. Une maquette gratuite vous montrera ce qu\'une refonte changerait, sans engagement.';
    else verdict = 'Une refonte vaut le coup : plusieurs points font fuir vos clients, surtout sur téléphone. Envoyez-moi le lien de votre site, je vous montre la nouvelle version.';
    if (answered && answered < questions.length) verdict += ' (' + answered + ' réponse' + (answered > 1 ? 's' : '') + ' sur ' + questions.length + '.)';
    out.verdict.textContent = verdict;
    out.list.innerHTML = '';
    bad.forEach(function (b) { var li = document.createElement('li'); li.textContent = b.charAt(0).toUpperCase() + b.slice(1); out.list.appendChild(li); });
    resume = answered ? n + ' point' + (n > 1 ? 's' : '') + ' à revoir' + (n ? ' (' + bad.join(', ') + ')' : '') : '';
    clearTimeout(timer);
    timer = setTimeout(function () { live.textContent = answered ? n + ' ' + out.scoreLabel.textContent + ' sur ' + answered + ' réponses.' : ''; }, 350);
  }
  // « Ajouter à ma demande » : le résultat va dans le message du formulaire, juste au-dessus
  cta.addEventListener('click', function (e) {
    if (!demande) return;
    e.preventDefault();
    var msg = demande.elements.message;
    if (resume) {
      var ligne = 'Résultat de mon autodiagnostic : ' + resume + '.';
      var reste = msg.value.replace(/^Résultat de mon autodiagnostic : .*\n*/, '');
      msg.value = ligne + '\n\n' + reste;
    }
    demande.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    msg.focus({ preventScroll: true });
    msg.setSelectionRange(msg.value.length, msg.value.length);
  });
  form.addEventListener('change', update);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  update();
})();
