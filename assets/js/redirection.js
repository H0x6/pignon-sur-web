/*!
 * redirection.js — anciennes adresses du site (pages fusionnées lors de la refonte de novembre 2026).
 * Renvoie vers la nouvelle place en gardant les paramètres de l'adresse (?design=…, ?diagnostic=…)
 * et l'ancre éventuelle (faq.html#question-domaine → index.html#question-domaine).
 */
(function () {
  'use strict';
  var s = document.currentScript;
  var cible = s && s.getAttribute('data-cible');
  if (!cible) return;
  var i = cible.indexOf('#');
  var page = i < 0 ? cible : cible.slice(0, i);
  var ancre = i < 0 ? '' : cible.slice(i);
  location.replace(page + location.search + (location.hash || ancre));
})();
