(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var data = window.DCAS;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var eur = function (n) { return String(n) + ' €'; };

  /* Avant, tout était sur une seule page : les anciens liens mènent à la bonne page */
  if (/(^|\/)(index\.html|autres-services\.html)?$/.test(location.pathname) && location.hash.length > 1 && !document.getElementById(location.hash.slice(1))) {
    var ANCIENS = { modules: 'bots.html', packs: 'packs.html', composeur: 'composer.html', panier: 'composer.html', comment: 'aide.html#comment', livraison: 'aide.html#livraison', token: 'aide.html#token', hebergement: 'aide.html#hebergement' };
    var cle = location.hash.slice(1);
    var vers = ANCIENS[cle] || (data.modules[cle.slice(2)] && cle.indexOf('m-') === 0 && data.modules[cle.slice(2)].page);
    if (vers) location.replace(vers);
  }

  // Lien direct : la police arrive après le premier affichage et change la hauteur des textes. On vise alors de nouveau la bonne position,
  // sauf si le visiteur a déjà bougé ou s'il recharge la page.
  var cible = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  var arrivee = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (cible && document.fonts && (!arrivee || arrivee.type === 'navigate')) {
    var bouge = false;
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (type) {
      addEventListener(type, function () { bouge = true; }, { passive: true, once: true });
    });
    void document.body.offsetHeight;
    document.fonts.ready.then(function () { if (!bouge) cible.scrollIntoView(); });
  }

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

  /* Catalogue : une tranche de prix à la fois. Un rayon ou un mot cherche dans toutes. L’adresse suit. */
  var rayons = $('[data-rayons]');
  if (rayons) (function () {
    var boutons = $$('[data-rayon]');
    var onglets = $$('[data-tranche]');
    var ordre = $('[data-ordre]');
    var cherche = $('[data-cherche]');
    var suite = $('[data-suite]');
    var fiches = $$('.bot');
    var groupes = $$('.rayon');
    var simple = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    var existe = function (liste, nom, valeur) { return liste.some(function (b) { return b.getAttribute(nom) === valeur; }); };
    fiches.forEach(function (f) { f.mots = simple(f.getAttribute('data-mots')); f.prix = Number(f.getAttribute('data-prix')); });
    var rayon, tranche;
    var premiere = function () { return groupes[ordre.value === 'bas' ? groupes.length - 1 : 0].id; };
    var lire = function () {
      var lu = new URLSearchParams(location.search);
      ordre.value = lu.get('ordre') === 'bas' ? 'bas' : 'haut';
      cherche.value = lu.get('mot') || '';
      rayon = existe(boutons, 'data-rayon', lu.get('rayon')) ? lu.get('rayon') : '';
      tranche = lu.get('prix') === 'tous' || rayon || cherche.value ? '' : (existe(onglets, 'data-tranche', lu.get('prix')) ? lu.get('prix') : premiere());
    };
    /* Les cartes visibles glissent vers leur nouvelle place, les autres se fondent */
    var nommer = function () {
      fiches.forEach(function (f, i) {
        var b = f.getBoundingClientRect();
        f.style.viewTransitionName = b.width && b.bottom > -100 && b.top < window.innerHeight + 100 ? 'bot-' + i : '';
      });
    };
    var fondu = function (faire) {
      if (reduce || !document.startViewTransition) { faire(); return; }
      nommer();
      document.startViewTransition(function () { faire(); nommer(); }).finished.then(function () {
        fiches.forEach(function (f) { f.style.viewTransitionName = ''; });
      });
    };
    var trier = function () {
      var sens = ordre.value === 'bas' ? 1 : -1;
      (sens === 1 ? groupes.slice().reverse() : groupes).forEach(function (g) {
        rayons.appendChild(g);
        var grille = g.querySelector('.grille');
        fiches.filter(function (f) { return grille.contains(f); }).sort(function (a, b) { return sens * (a.prix - b.prix); }).forEach(function (f) { grille.appendChild(f); });
      });
    };
    var montrer = function (etape) {
      var mots = simple(cherche.value).split(/\s+/).filter(Boolean);
      var n = 0;
      fiches.forEach(function (f) {
        var ok = (!rayon || f.getAttribute('data-cat') === rayon) && mots.every(function (m) { return f.mots.indexOf(m) !== -1; }) && (!tranche || f.closest('.rayon').id === tranche);
        f.hidden = !ok;
        if (ok) n++;
      });
      groupes.forEach(function (g) { g.hidden = !g.querySelector('.bot:not([hidden])'); });
      boutons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-rayon') === rayon ? 'true' : 'false'); });
      onglets.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tranche') === tranche ? 'true' : 'false'); });
      $('[data-compte]').textContent = n + (n > 1 ? ' bots' : ' bot');
      $('.mod-empty').style.display = n ? 'none' : 'block';
      var rang = ordre.value === 'bas' ? groupes.slice().reverse() : groupes;
      var apres = tranche && rang[rang.map(function (g) { return g.id; }).indexOf(tranche) + 1];
      suite.hidden = !apres;
      if (apres) { suite.textContent = 'Page suivante : ' + apres.querySelector('h2').textContent.replace('De', 'de'); suite.vers = apres.id; }
      var monte = ordre.value === 'bas';
      ordre.classList.toggle('monte', monte);
      $('[data-ordre-texte]').textContent = monte ? 'Du moins cher au plus cher' : 'Du plus cher au moins cher';
      if (etape === 'lire') return;
      var q = new URLSearchParams();
      if (rayon) q.set('rayon', rayon);
      if (tranche !== premiere() && !rayon && !mots.length) q.set('prix', tranche || 'tous');
      if (ordre.value === 'bas') q.set('ordre', 'bas');
      if (cherche.value.trim()) q.set('mot', cherche.value.trim());
      try {
        var adresse = location.pathname + (q.toString() ? '?' + q : '') + location.hash;
        if (etape === 'nouvelle' && adresse !== location.pathname + location.search + location.hash) history.pushState({}, '', adresse);
        else history.replaceState(history.state, '', adresse);
      } catch (e) { /* ouvert depuis un fichier */ }
    };
    /* Changer de page de prix ou de rayon compte comme une étape : Retour y ramène, à la même hauteur */
    var etape = function (changer, haut) {
      try { history.replaceState({ y: window.scrollY }, ''); } catch (e) { /* ouvert depuis un fichier */ }
      changer();
      fondu(function () {
        montrer('nouvelle');
        if (haut) $('.tranches').scrollIntoView({ behavior: 'instant' });
      });
    };
    boutons.forEach(function (b) { b.addEventListener('click', function () { etape(function () { rayon = b.getAttribute('data-rayon'); tranche = rayon || cherche.value ? '' : premiere(); }); }); });
    onglets.forEach(function (b) { b.addEventListener('click', function () { etape(function () { tranche = b.getAttribute('data-tranche'); }); }); });
    suite.addEventListener('click', function () { etape(function () { tranche = suite.vers; }, true); });
    cherche.addEventListener('input', function () { tranche = rayon || cherche.value.trim() ? '' : premiere(); montrer(); });
    ordre.addEventListener('click', function () {
      ordre.value = ordre.value === 'bas' ? 'haut' : 'bas';
      ordre.classList.toggle('monte', ordre.value === 'bas');
      fondu(function () { trier(); montrer(); });
    });
    $('[data-tout]').addEventListener('click', function () { etape(function () { rayon = ''; tranche = ''; cherche.value = ''; }); });
    window.addEventListener('popstate', function (e) {
      lire();
      trier();
      montrer('lire');
      if (e.state && e.state.y !== undefined) window.scrollTo({ top: e.state.y, behavior: 'instant' });
    });
    lire();
    if (ordre.value === 'bas') trier();
    montrer();
  })();

  /* Panier */
  var prices = {};
  Object.keys(data.modules).forEach(function (id) { prices[id] = data.modules[id].price; });
  var packs = data.packs.concat(data.tpacks);
  /* Le panier suit le visiteur d’une page à l’autre, et s’efface quand il ferme l’onglet */
  var readCart = function () {
    try {
      var ids = JSON.parse(sessionStorage.getItem('dcas-panier')) || [];
      return ids.filter(function (id, i) { return data.modules[id] && ids.indexOf(id) === i; });
    } catch (e) { return []; }
  };
  var saveCart = function () {
    try { sessionStorage.setItem('dcas-panier', JSON.stringify(selected)); } catch (e) { /* navigation privée */ }
  };
  var selected = readCart();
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

  /* Un thème se vend à part : il ne compte ni dans les packs, ni dans la réduction */
  var isSolo = function (id) { return !!data.modules[id].solo; };
  var isModule = function (id) { return !isSolo(id); };
  var addUp = function (ids) { return ids.reduce(function (s, id) { return s + prices[id]; }, 0); };
  var countText = function (all) {
    var n = all.filter(isModule).length, t = all.length - n, parts = [];
    if (n) parts.push(n + (n > 1 ? ' bots' : ' bot'));
    if (t) parts.push(t + (t > 1 ? ' thèmes' : ' thème'));
    return parts.join(' + ');
  };

  var taux = Math.round(data.libreDisc * 100), remise = taux + ' %';
  var priceFor = function (all) {
    var ids = all.filter(isModule);
    var extra = addUp(all.filter(isSolo));
    var sum = addUp(ids);
    var matched = packs.filter(function (p) {
      return p.modules.length === ids.length && p.modules.every(function (m) { return ids.indexOf(m) !== -1; });
    })[0];
    var total = matched ? matched.price : (ids.length >= data.libreMin ? Math.floor(sum * (100 - taux) / 100) : sum); /* à l’euro du dessous : jamais moins que la réduction promise */
    var full = sum + extra, saved = full - total - extra;
    return { full: full, saved: saved, etiquette: saved > 0 ? (matched ? 'Prix pack' : '−' + remise) : '', total: total + extra, pack: matched || null };
  };

  /* Le total glisse vers sa nouvelle valeur : réponse directe à l'ajout ou au retrait */
  var tweenTotal = function (to) {
    var el = $('[data-cart-total]');
    if (!el) return;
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

  /* Rappel du panier : visible dès qu’un module est choisi, tant que le vrai panier est hors de l’écran */
  var bar = $('.bar');
  var cartSeen = false;
  var showBar = function () {
    var on = selected.length > 0 && !cartSeen;
    bar.hidden = !on;
    toast.classList.toggle('up', on);
  };
  if ('IntersectionObserver' in window && $('.cart')) {
    new IntersectionObserver(function (entries) { cartSeen = entries[entries.length - 1].isIntersecting; showBar(); }).observe($('.cart'));
  }

  var list = $('[data-cart-list]');
  var refresh = function () {
    saveCart();
    var r = priceFor(selected);
    var n = selected.filter(isModule).length;
    if (list) remplir(r, n);
    $$('[data-cart-badge]').forEach(function (b) { b.hidden = !selected.length; b.textContent = selected.length; });
    var barText = $('[data-bar-text]');
    var barCount = document.createElement('span');
    barCount.className = 'bar-n';
    barCount.textContent = countText(selected) + ', ';
    barText.replaceChildren(barCount, eur(r.total));
    barText.classList.toggle('reduit', !!r.etiquette);
    if (r.etiquette) {
      var off = document.createElement('b');
      off.className = 'promo';
      off.textContent = r.etiquette;
      barText.append(' ', off);
    }
    showBar();
    $$('.add').forEach(function (b) {
      var on = selected.indexOf(b.getAttribute('data-id')) !== -1;
      b.classList.toggle('on', on);
      (b.querySelector('span') || b).textContent = on ? 'Ajouté' : (b.classList.contains('add-grand') ? 'Ajouter au panier' : 'Ajouter');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('[data-pick]').forEach(function (cb) {
      cb.checked = selected.indexOf(cb.getAttribute('data-pick')) !== -1;
    });
  };

  var remplir = function (r, n) {
    $('[data-cart-count]').textContent = countText(selected) || 'Ton panier est vide';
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
      var off = document.createElement('button');
      off.type = 'button';
      off.className = 'cart-off';
      off.textContent = '×';
      off.setAttribute('aria-label', 'Retirer ' + data.modules[id].name);
      off.addEventListener('click', function () { toggleModule(id); ($('.cart-off') || $('[data-copy]')).focus({ preventScroll: true }); });
      row.appendChild(amount);
      row.appendChild(off);
      list.appendChild(row);
    });
    tweenTotal(r.total);
    var promo = r.saved > 0;
    $('[data-cart-total]').classList.toggle('promo', promo);
    $('[data-cart-full]').hidden = $('[data-cart-saved]').hidden = !promo;
    $('[data-cart-full]').lastElementChild.textContent = eur(r.full);
    $('[data-cart-saved]').firstElementChild.textContent = r.etiquette;
    $('[data-cart-saved]').lastElementChild.textContent = 'Tu économises ' + eur(r.saved);
    var note;
    if (n === 0 && selected.length) note = 'Les thèmes se vendent à part : ils ne comptent ni dans les packs, ni dans la réduction.';
    else if (n === 0) note = 'Dès 5 bots, tu as −' + remise + ' sur tous tes bots.';
    else if (r.pack) note = 'Tes ' + n + ' bots forment le ' + r.pack.name + ' : tu paies le prix du pack.';
    else if (n >= 5) note = 'Pack Libre : −' + remise + ' sur tes bots, arrondi à l’euro du dessous.';
    else note = 'Encore ' + (5 - n) + ' bot' + (5 - n > 1 ? 's' : '') + ' pour avoir −' + remise + ' sur tous tes bots.';
    $('[data-cart-note]').textContent = note;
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
      selected = pack.modules.concat(selected.filter(isSolo));
      refresh();
      notify(pack.name + ' ajouté au panier.');
    });
  });
  if ($('[data-clear]')) $('[data-clear]').addEventListener('click', function () { selected = []; refresh(); });

  /* Copier le message de commande */
  if ($('[data-copy]')) $('[data-copy]').addEventListener('click', function () {
    if (!selected.length) { notify('Ajoute d’abord quelque chose au panier.'); return; }
    var r = priceFor(selected);
    var lines = ['Bonjour, je voudrais commander :', ''];
    selected.forEach(function (id) { lines.push('• ' + data.modules[id].name); });
    lines.push('', 'Total : ' + eur(r.total) + (r.saved > 0 ? ' au lieu de ' + eur(r.full) + (r.pack ? '' : ', −' + remise) : '') + (r.pack ? ' (' + r.pack.name + (selected.some(isSolo) ? ' + ' + countText(selected.filter(isSolo)) : '') + ')' : ''));
    var text = lines.join('\n');
    var ok = function () { notify('Message copié. Envoie-le à @sir_ocksyne sur Discord.'); };
    var secours = function () {
      var zone = document.createElement('textarea');
      zone.value = text;
      zone.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.appendChild(zone);
      zone.select();
      var copie = false;
      try { copie = document.execCommand('copy'); } catch (e) { /* refusé */ }
      zone.remove();
      if (copie) ok(); else notify('La copie est bloquée. Écris directement à @sir_ocksyne sur Discord.');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, secours);
    else secours();
  });

  /* Accueil : ce qu’on peut prendre avec une somme donnée */
  var etal = $('[data-etal]');
  if (etal) (function () {
    var choix = JSON.parse($('#etals').textContent);
    var boutons = $$('[data-somme]');
    var ici = choix[2];
    var ligne = function (nom, prix) {
      var d = document.createElement('div'); d.className = 'build-row' + (prix ? '' : ' plus');
      if (prix) { var p = document.createElement('span'); p.className = 'dot'; p.setAttribute('aria-hidden', 'true'); d.appendChild(p); }
      var t = document.createElement('span'); t.textContent = nom; d.appendChild(t);
      if (prix) { var e = document.createElement('em'); e.textContent = eur(prix); d.appendChild(e); }
      return d;
    };
    boutons.forEach(function (b, i) {
      b.addEventListener('click', function () {
        ici = choix[i];
        boutons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var zone = $('[data-etal-lignes]');
        zone.textContent = '';
        ici.montre.forEach(function (m) { zone.appendChild(ligne(m[0], m[1])); });
        if (ici.reste) zone.appendChild(ligne('et ' + ici.reste + ' autres bots'));
        $('[data-etal-total]').textContent = eur(ici.somme);
        $('[data-etal-note]').textContent = ici.pack ? ici.pack + ', ' + ici.ids.length + ' bots au lieu de ' + eur(ici.valeur) : 'Par exemple, ' + ici.ids.length + ' bots';
      });
    });
    $('[data-etal-prendre]').addEventListener('click', function () {
      selected = ici.pack ? ici.ids.concat(selected.filter(isSolo)) : selected.concat(ici.ids.filter(function (id) { return selected.indexOf(id) === -1; }));
      refresh();
      notify((ici.pack || 'Sélection') + (ici.pack ? ' ajouté au panier.' : ' ajoutée au panier.'));
    });
  })();

  shownTotal = priceFor(selected).total;
  refresh();
  /* Bouton Retour : la page revient telle quelle, on relit le panier */
  window.addEventListener('pageshow', function (e) { if (e.persisted) { selected = readCart(); refresh(); } });
})();

/* Captures de l’anti-doublons : les flèches avancent d’un écran */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var row = root.querySelector('.proof-row');
    var prev = root.querySelector('[data-prev]');
    var next = root.querySelector('[data-next]');
    var show = function () {
      prev.disabled = row.scrollLeft < 8;
      next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8;
    };
    var go = function (dir) { row.scrollBy({ left: dir * row.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' }); };
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    row.addEventListener('scroll', show, { passive: true });
    row.addEventListener('load', show, true);
    window.addEventListener('resize', show);
    show();
  });
})();

/* Capture en grand, sans quitter la page. Sur téléphone, le lien s’ouvre normalement pour pouvoir zoomer avec les doigts. */
(function () {
  if (!window.HTMLDialogElement) return;
  var box = document.createElement('dialog');
  box.className = 'zoom';
  box.setAttribute('aria-label', 'Capture en grand');
  box.innerHTML = '<img alt=""><div class="zoom-foot"><p></p><div class="zoom-nav"><button type="button" data-dir="-1" aria-label="Capture précédente">←</button><button type="button" data-dir="1" aria-label="Capture suivante">→</button><button type="button" data-close>Fermer</button></div></div>';
  document.body.appendChild(box);
  var img = box.querySelector('img');
  var text = box.querySelector('p');
  var moves = box.querySelectorAll('[data-dir]');
  var links = [];
  var at = 0;
  var fit = function () {
    if (!img.naturalWidth) return;
    var k = Math.min(1.6, window.innerWidth * 0.92 / img.naturalWidth, window.innerHeight * 0.8 / img.naturalHeight);
    img.style.width = Math.round(img.naturalWidth * k) + 'px';
  };
  var show = function (i) {
    at = (i + links.length) % links.length;
    var thumb = links[at].querySelector('img');
    img.src = links[at].href;
    img.alt = thumb.alt;
    text.textContent = thumb.alt;
    moves.forEach(function (b) { b.hidden = links.length < 2; });
    fit();
  };
  img.addEventListener('load', fit);
  window.addEventListener('resize', fit);
  document.querySelectorAll('.proof').forEach(function (proof) {
    var own = Array.prototype.slice.call(proof.querySelectorAll('a'));
    own.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || window.matchMedia('(max-width:760px)').matches) return;
        e.preventDefault();
        links = own;
        show(i);
        box.showModal();
      });
    });
  });
  moves.forEach(function (b) { b.addEventListener('click', function () { show(at + Number(b.getAttribute('data-dir'))); }); });
  box.querySelector('[data-close]').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  box.addEventListener('keydown', function (e) {
    if (links.length < 2) return;
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
})();
