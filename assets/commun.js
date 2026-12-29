/* Barre du haut et mode clair ou sombre : utilisé par toutes les pages. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };

  /* Barre de navigation */
  var nav = $('.nav');
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Retour : la page d’avant, là où elle était. Si le visiteur arrive de l’extérieur, le lien mène à la page parente. */
  var retour = $('[data-retour]');
  var avant = function () {
    if (window.navigation && 'canGoBack' in window.navigation) return window.navigation.canGoBack;
    return history.length > 1 && document.referrer.indexOf(location.origin + '/') === 0;
  };
  var accueil = retour.hidden;
  var voirRetour = function () { if (accueil) retour.hidden = !avant(); };
  retour.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || !avant()) return;
    e.preventDefault();
    history.back();
  });
  window.addEventListener('pageshow', voirRetour);
  voirRetour();

  /* Mode clair ou sombre : le choix reste dans ce navigateur (l’en-tête de la page le relit avant l’affichage) */
  var root = document.documentElement;
  var themeBtn = $('.theme');
  var swapTimer = null;
  var showTheme = function (dark) {
    if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
    $('meta[name="theme-color"]').setAttribute('content', dark ? '#101114' : '#f2f2ef');
    themeBtn.setAttribute('aria-checked', dark ? 'true' : 'false');
    themeBtn.title = dark ? 'Passer en mode clair' : 'Passer en mode sombre';
  };
  var isDark = function () { return root.getAttribute('data-theme') === 'dark'; };
  showTheme(isDark());
  themeBtn.addEventListener('click', function () {
    var dark = !isDark();
    root.classList.add('theme-swap');
    showTheme(dark);
    clearTimeout(swapTimer);
    swapTimer = setTimeout(function () { root.classList.remove('theme-swap'); }, 560);
    try { localStorage.setItem('dcas-theme', dark ? 'dark' : 'light'); } catch (e) { /* navigation privée */ }
  });
  window.addEventListener('storage', function (e) { if (e.key === 'dcas-theme') showTheme(e.newValue === 'dark'); });

  /* Compteur de visites anonyme : +1 à l’arrivée sur le site, rien n’est enregistré chez le visiteur */
  var compter = function () {
    if (location.hostname !== 'relsny.github.io' || navigator.webdriver || !window.fetch) return;
    var entree = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || null;
    if (entree && entree.type !== 'navigate') return; /* recharger ou revenir en arrière ne compte pas */
    if (document.referrer.indexOf(location.origin + '/') === 0) return; /* passer d’une page du site à l’autre non plus */
    var jour = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Paris' });
    ['total', 'jour-' + jour].forEach(function (cle) {
      fetch('https://abacus.jasoncameron.dev/hit/dcas-site-relsny/' + cle, { credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true }).catch(function () { /* service absent : le site marche pareil */ });
    });
  };
  try { compter(); } catch (e) { /* jamais bloquant */ }
})();
