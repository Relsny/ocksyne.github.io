(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dataEl = document.getElementById('dcas-data');
  var data = JSON.parse(dataEl.textContent);
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var eur = function (n) { return String(n) + ' €'; };

  /* Barre de navigation */
  var nav = $('.nav');
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Titres de section : une seule apparition, sans effet sur le reste */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.2 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* Filtres du catalogue */
  var filters = $$('.filter');
  var cards = $$('.mod');
  var empty = $('.mod-empty');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      var shown = 0;
      cards.forEach(function (c) {
        var ok = cat === 'all' || c.getAttribute('data-cat') === cat;
        c.classList.toggle('hidden', !ok);
        if (ok) shown++;
      });
      empty.style.display = shown ? 'none' : 'block';
    });
  });

  /* Panier */
  var prices = {};
  Object.keys(data.modules).forEach(function (id) { prices[id] = data.modules[id].price; });
  var packs = data.packs.concat(data.tpacks);
  var selected = [];
  var shownTotal = 0;
  var tweenRaf = null;
  var toast = $('.toast');
  var toastTimer = null;
  var notify = function (text) {
    toast.textContent = text;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('on'); }, 2600);
  };

  var priceFor = function (ids) {
    var sum = ids.reduce(function (s, id) { return s + prices[id]; }, 0);
    var matched = packs.filter(function (p) {
      return p.modules.length === ids.length && p.modules.every(function (m) { return ids.indexOf(m) !== -1; });
    })[0];
    var total = matched ? matched.price : (ids.length >= 5 ? Math.ceil(sum * 0.5) : sum);
    return { sum: sum, total: total, pack: matched || null };
  };

  /* Le total glisse vers sa nouvelle valeur : réponse directe à l'ajout ou au retrait */
  var tweenTotal = function (to) {
    var el = $('[data-cart-total]');
    var from = shownTotal;
    shownTotal = to;
    if (reduce || from === to) { el.textContent = eur(to); return; }
    cancelAnimationFrame(tweenRaf);
    var t0 = null, dur = 420;
    var step = function (t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = eur(Math.round(from + (to - from) * e));
      if (p < 1) tweenRaf = requestAnimationFrame(step);
    };
    tweenRaf = requestAnimationFrame(step);
  };

  var refresh = function (added) {
    var r = priceFor(selected);
    var n = selected.length;
    $('[data-cart-count]').textContent = n === 0 ? 'Aucun module choisi' : (n + (n > 1 ? ' modules' : ' module'));
    var list = $('[data-cart-list]');
    list.innerHTML = '';
    selected.forEach(function (id) {
      var row = document.createElement('div');
      row.className = 'cart-row';
      var name = document.createElement('span');
      name.textContent = data.modules[id].name;
      var amount = document.createElement('em');
      amount.style.fontStyle = 'normal';
      amount.textContent = eur(prices[id]);
      row.appendChild(name);
      row.appendChild(amount);
      list.appendChild(row);
    });
    tweenTotal(r.total);
    var note;
    if (n === 0) note = 'Ajoute 5 modules pour bénéficier du Pack Libre à −50 %.';
    else if (r.pack) note = 'Prix du ' + r.pack.name + ' (valeur ' + eur(r.sum) + ').';
    else if (n >= 5) note = 'Pack Libre : −50 % dès 5 modules (valeur ' + eur(r.sum) + ').';
    else note = 'Encore ' + (5 - n) + ' module' + (5 - n > 1 ? 's' : '') + ' pour le Pack Libre à −50 %.';
    $('[data-cart-note]').textContent = note;
    $$('.add').forEach(function (b) {
      var on = selected.indexOf(b.getAttribute('data-id')) !== -1;
      b.classList.toggle('on', on);
      b.textContent = on ? 'Ajouté' : 'Ajouter';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('[data-pick]').forEach(function (cb) {
      cb.checked = selected.indexOf(cb.getAttribute('data-pick')) !== -1;
    });
  };

  var toggleModule = function (id) {
    var at = selected.indexOf(id);
    if (at === -1) selected.push(id); else selected.splice(at, 1);
    refresh();
  };
  $$('.add').forEach(function (b) {
    b.addEventListener('click', function () { toggleModule(b.getAttribute('data-id')); });
  });
  $$('[data-pick]').forEach(function (cb) {
    cb.addEventListener('change', function () { toggleModule(cb.getAttribute('data-pick')); });
  });
  $$('[data-pack]').forEach(function (b) {
    b.addEventListener('click', function () {
      var pack = packs.filter(function (p) { return p.id === b.getAttribute('data-pack'); })[0];
      if (!pack) return;
      selected = pack.modules.slice();
      refresh();
      notify(pack.name + ' ajouté au panier.');
      $('#composeur').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });
  $('[data-clear]').addEventListener('click', function () { selected = []; refresh(); });

  /* Copier le message de commande */
  $('[data-copy]').addEventListener('click', function () {
    if (!selected.length) { notify('Choisis au moins un module.'); return; }
    var r = priceFor(selected);
    var lines = ['Bonjour, je voudrais commander :', ''];
    selected.forEach(function (id) { lines.push('• ' + data.modules[id].name); });
    lines.push('', 'Total : ' + eur(r.total) + (r.pack ? ' (' + r.pack.name + ')' : ''));
    var text = lines.join('\n');
    var done = function () { notify('Message copié. Envoie-le à @sir_ocksyne sur Discord.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
    else done();
  });

  refresh();
})();

/* Carrousel des preuves : une preuve à la fois, défilement gauche-droite */
(function () {
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var row = root.querySelector('.proof-row');
    var prev = root.querySelector('[data-prev]');
    var next = root.querySelector('[data-next]');
    var count = root.querySelector('[data-count]');
    var slides = row.children;
    var total = slides.length;
    var index = 0;

    function step() {
      if (slides.length < 2) return row.clientWidth;
      return slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
    }
    function current() {
      var s = step() || 1;
      return Math.max(0, Math.min(total - 1, Math.round(row.scrollLeft / s)));
    }
    function show() {
      count.textContent = (index + 1) + ' / ' + total;
      prev.disabled = index <= 0;
      next.disabled = index >= total - 1;
    }
    function go(i) {
      index = Math.max(0, Math.min(total - 1, i));
      row.scrollTo({ left: index * step(), behavior: 'auto' });
      show();
    }
    prev.addEventListener('click', function () { go(index - 1); });
    next.addEventListener('click', function () { go(index + 1); });
    row.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });
    row.addEventListener('scroll', function () { index = current(); show(); }, { passive: true });
    window.addEventListener('resize', function () { index = current(); show(); });
    show();
  });
})();
