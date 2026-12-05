/* Oko Blachowni – skrypt strony. Treści są w dane/artykuly.js, tu ich nie zmieniaj. */
(function () {
  var U = window.USTAWIENIA || {};
  var LISTA = (window.ARTYKULY || []).slice().sort(function (a, b) {
    return new Date(b.data) - new Date(a.data);
  });
    var MIESIACE_PELNE = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
  var DNI = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
  var params = new URLSearchParams(location.search);

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (z) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[z];
    });
  }
  function dataPelna(d) {
    return d.getDate() + ' ' + MIESIACE_PELNE[d.getMonth()] + ' ' + d.getFullYear();
  }
  function kiedy(s) {
    var d = new Date(s), teraz = new Date(), min = Math.round((teraz - d) / 60000);
    if (isNaN(d)) return '';
    if (min < 1) return 'przed chwilą';
    if (min < 60) return min + ' min temu';
    if (min < 24 * 60) return Math.floor(min / 60) + ' godz. temu';
    if (min < 48 * 60) return 'wczoraj';
    if (min < 7 * 24 * 60) return Math.floor(min / 1440) + ' dni temu';
    return dataPelna(d);
  }
  function etykieta(a) { return esc(a.kategoria) + (a.opinia ? ' <span class="opinia">Opinia</span>' : ''); }
  function link(a) { return 'artykul.html#' + encodeURIComponent(a.id); }
  function zdjecie(a, klasa) {
    var z = a.zdjecia && a.zdjecia[0];
    if (!z) return '';
    return '<img class="zdjecie ' + (klasa || '') + '" src="' + esc(z.plik) + '" alt="' + esc(z.podpis || a.tytul) + '" loading="lazy">';
  }
  var OKO = '<svg width="44" height="28" viewBox="0 0 44 28" aria-hidden="true"><path d="M2 14C8 4 16 1 22 1s14 3 20 13c-6 10-14 13-20 13S8 24 2 14Z" fill="none" stroke="#121212" stroke-width="2.5"/><circle cx="22" cy="14" r="7" fill="#1B4F8A"/><circle cx="22" cy="14" r="2.5" fill="#fff"/></svg>';

  function naglowek(aktywna) {
    var d = new Date();
    var menu = '<a href="index.html"' + (!aktywna ? ' aria-current="page"' : '') + '>Najnowsze</a>' +
      (U.kategorie || []).map(function (k) {
        return '<a href="index.html?kategoria=' + encodeURIComponent(k) + '"' + (k === aktywna ? ' aria-current="page"' : '') + '>' + esc(k) + '</a>';
      }).join('');
    return '<header class="kontener">' +
      '<div class="pasek"><span class="data">' + DNI[d.getDay()] + ', ' + dataPelna(d) + '</span></div>' +
      '<div class="winieta"><a href="index.html">' + OKO + '<h1>' + esc(U.nazwa) + '</h1></a><p>' + esc(U.podtytul) + '</p></div>' +
      '<nav class="menu" aria-label="Kategorie">' + menu + '</nav></header>';
  }
  function stopka() {
    return '<footer class="stopka">' + esc(U.nazwa) + ' – lokalny serwis mieszkańców.</footer>';
  }
  function wpis(a) {
    return '<article class="wpis">' + zdjecie(a) + '<div><span class="kategoria">' + etykieta(a) + '</span>' +
      '<h3><a href="' + link(a) + '">' + esc(a.tytul) + '</a></h3><span class="meta">' + kiedy(a.data) + '</span></div></article>';
  }
  function bocznaKolumna() {
    var polecane = LISTA.filter(function (a) { return a.polecany; }).slice(0, 5);
    return '<aside class="boczna-kolumna">' +
      (polecane.length ? '<section><h2 class="sekcja-tytul">Polecamy</h2><ol class="popularne">' +
        polecane.map(function (a) { return '<li><a href="' + link(a) + '">' + esc(a.tytul) + '</a></li>'; }).join('') + '</ol></section>' : '') +
      '<section class="ramka"><h2>Coś się dzieje na osiedlu?</h2><p>Napisz do nas albo wyślij zdjęcie. Sprawdzimy i opiszemy.</p>' +
      '<button type="button" class="przycisk-obrys" data-zglos>Wyślij informację</button></section>' +
      '</aside>';
  }

  var BARIERKA = '<svg class="barierka" viewBox="0 0 240 170" role="img" aria-label="Barierka budowlana">' +
    '<defs><pattern id="pasy" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="28" fill="#F2B705"/><rect x="14" width="14" height="28" fill="#121212"/></pattern></defs>' +
    '<rect x="44" y="70" width="10" height="92" fill="#121212"/><rect x="186" y="70" width="10" height="92" fill="#121212"/>' +
    '<rect x="30" y="158" width="38" height="8" fill="#121212"/><rect x="172" y="158" width="38" height="8" fill="#121212"/>' +
    '<rect x="20" y="62" width="200" height="40" rx="3" fill="url(#pasy)" stroke="#121212" stroke-width="3"/>' +
    '<rect x="20" y="112" width="200" height="24" rx="3" fill="url(#pasy)" stroke="#121212" stroke-width="3"/>' +
    '<path d="M76 34C90 16 105 10 120 10s30 6 44 24c-14 18-29 24-44 24s-30-6-44-24Z" fill="#fff" stroke="#121212" stroke-width="4"/>' +
    '<circle cx="120" cy="34" r="12" fill="#1B4F8A"/><circle cx="120" cy="34" r="4.5" fill="#fff"/></svg>';

  function wBudowie(kat) {
    document.title = kat + ' – ' + U.nazwa;
    document.body.innerHTML = naglowek(kat) +
      '<main class="kontener"><section class="budowa">' + BARIERKA +
      '<h2>W budowie</h2><p>Sekcja „' + esc(kat) + '” jest w przygotowaniu. Zajrzyj wkrótce.</p>' +
      '<a class="przycisk-obrys" href="index.html">Wróć na stronę główną</a></section></main>' + stopka();
  }

  function stronaGlowna() {
    var kat = params.get('kategoria');
    if (kat && (U.wBudowie || []).indexOf(kat) !== -1) return wBudowie(kat);
    if (!kat && !LISTA.length) {
      document.title = U.nazwa;
      document.body.innerHTML = naglowek() +
        '<main class="kontener"><section class="budowa">' + BARIERKA +
        '<h2>Pierwsze artykuły już wkrótce</h2><p>Startuje lokalny serwis z wiadomościami z naszego osiedla. Będziemy pisać o tym, co się dzieje w Blachowni.</p>' +
        '<button type="button" class="przycisk-pelny" data-zglos>Wyślij informację</button></section></main>' + stopka();
      return;
    }
    var lista = kat ? LISTA.filter(function (a) { return a.kategoria === kat; }) : LISTA;
    var html = naglowek(kat);
    if (!kat && lista.length) {
      var glowny = lista.filter(function (a) { return a.wyrozniony; })[0] || lista[0];
      var reszta = lista.filter(function (a) { return a !== glowny; });
      var boczne = reszta.slice(0, 3);
      html += '<main class="kontener"><div class="czolowka' + (boczne.length ? '' : ' pojedyncza') + '">' +
        '<article class="glowny">' + zdjecie(glowny) + '<span class="kategoria">' + etykieta(glowny) + '</span>' +
        '<h2><a href="' + link(glowny) + '">' + esc(glowny.tytul) + '</a></h2><p>' + esc(glowny.lead) + '</p>' +
        '<span class="meta">' + esc(glowny.autor) + ', ' + kiedy(glowny.data) + '</span></article>' +
        (boczne.length ? '<div class="boczne">' : '') + boczne.map(function (a, i) {
          return '<article class="boczny">' + (i === 0 ? zdjecie(a) : '') + '<span class="kategoria">' + etykieta(a) + '</span>' +
            '<h3><a href="' + link(a) + '">' + esc(a.tytul) + '</a></h3><span class="meta">' + kiedy(a.data) + '</span></article>';
        }).join('') + (boczne.length ? '</div>' : '') + '</div>';
      lista = reszta.slice(3);
    } else {
      html += '<main class="kontener">';
    }
    html += '<div class="dol"><section><h2 class="sekcja-tytul">' + (kat ? esc(kat) : 'Najnowsze') + '</h2>' +
      (lista.length ? lista.map(wpis).join('') : '<p class="pusto">' + (kat ? 'W tej kategorii nie ma jeszcze artykułów.' : 'Starsze artykuły pojawią się tutaj.') + '</p>') +
      '</section>' + bocznaKolumna() + '</div></main>' + stopka();
    document.title = (kat ? kat + ' – ' : '') + U.nazwa;
    document.body.innerHTML = html;
  }

  function stronaArtykulu() {
    var a = LISTA.filter(function (x) { return x.id === (params.get('id') || decodeURIComponent(location.hash.slice(1))); })[0];
    if (!a) {
      document.body.innerHTML = naglowek() + '<main class="kontener"><p class="pusto">Nie ma takiego artykułu. <a href="index.html">Wróć na stronę główną</a>.</p></main>' + stopka();
      return;
    }
    var d = new Date(a.data);
    var z = a.zdjecia || [];
    var tresc = (a.tresc || []).map(function (el) {
      if (typeof el === 'string') return '<p>' + esc(el) + '</p>';
      if (el.naglowek) return '<h2>' + esc(el.naglowek) + '</h2>';
      if (el.cytat) return '<blockquote>' + esc(el.cytat) + (el.kto ? '<footer class="podpis">' + esc(el.kto) + '</footer>' : '') + '</blockquote>';
      return '';
    }).join('');
    if (a.zrodla && a.zrodla.length) {
      tresc += '<div class="zrodla"><b>Źródła</b><ul>' + a.zrodla.map(function (z) {
        return '<li>' + (z.url ? '<a href="' + esc(encodeURI(z.url)) + '" target="_blank" rel="noopener">' + esc(z.nazwa) + '</a>' : esc(z.nazwa)) + '</li>';
      }).join('') + '</ul></div>';
    }
    if (a.skrot) {
      tresc += '<div class="skrot"><b>W skrócie</b><dl>' + Object.keys(a.skrot).map(function (k) {
        return '<dt>' + esc(k) + '</dt><dd>' + esc(a.skrot[k]) + '</dd>';
      }).join('') + '</dl></div>';
    }
    var galeria = '';
    if (z.length) {
      galeria = '<figure class="galeria"><img id="duze" class="zdjecie" src="' + esc(z[0].plik) + '" alt="' + esc(z[0].podpis || a.tytul) + '">' +
        '<div class="miniatury">' + (z.length > 1 ? z.map(function (f, i) {
          return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Pokaż zdjęcie ' + (i + 1) + '"><img src="' + esc(f.plik) + '" alt=""></button>';
        }).join('') : '') + '<figcaption class="podpis" id="podpis"></figcaption></div></figure>';
    }
    var inne = LISTA.filter(function (x) { return x !== a; }).slice(0, 3);
    document.title = a.tytul + ' – ' + U.nazwa;
    document.body.innerHTML = naglowek(a.kategoria) +
      '<main><article><div class="artykul-glowa"><span class="kategoria"><a href="index.html?kategoria=' + encodeURIComponent(a.kategoria) + '">' + esc(a.kategoria) + '</a>' + (a.opinia ? ' <span class="opinia">Opinia</span>' : '') + '</span>' +
      '<h1>' + esc(a.tytul) + '</h1><p class="lead">' + esc(a.lead) + '</p>' +
      '<div class="autor"><div><b>' + esc(a.autor) + '</b><br><span>' + dataPelna(d) + ', ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + '</span></div></div></div>' +
      galeria + '<div class="tresc">' + tresc + '</div></article>' +
      '<section class="komentarze" id="komentarze"><h2 class="sekcja-tytul">Komentarze</h2>' +
      '<div class="kom-lista" aria-live="polite"><p class="pusto">Wczytywanie komentarzy…</p></div>' +
      '<form class="kom-forma" novalidate><h3>Dodaj komentarz</h3>' +
      '<label for="k-podpis">Podpis</label><input id="k-podpis" name="podpis" maxlength="40" autocomplete="nickname" placeholder="Imię lub pseudonim" required>' +
      '<input name="www" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">' +
      '<label for="k-tresc">Komentarz</label><textarea id="k-tresc" name="tresc" rows="4" maxlength="2000" required></textarea>' +
      '<p class="kom-zasady">Komentarze są publiczne. Nie podawaj danych osobowych. Wpisy obraźliwe i wulgarne usuwamy.</p>' +
      '<p class="okno-komunikat kom-komunikat" role="status" aria-live="polite"></p>' +
      '<button type="submit" class="przycisk-pelny">Dodaj komentarz</button></form></section>' +
      (inne.length ? '<section class="wiecej"><h2 class="sekcja-tytul">Czytaj także</h2>' + inne.map(wpis).join('') + '</section>' : '') +
      '</main>' + stopka();

    komentarze(a.id);
    if (z.length) {
      var duze = document.getElementById('duze'), podpis = document.getElementById('podpis');
      var pokaz = function (i) {
        duze.src = z[i].plik; duze.alt = z[i].podpis || a.tytul;
        podpis.textContent = (z.length > 1 ? 'Zdjęcie ' + (i + 1) + ' z ' + z.length + '. ' : '') + (z[i].podpis || '') + (z[i].autor ? ' Fot. ' + z[i].autor + '.' : '');
        document.querySelectorAll('.miniatury button').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.i === i)); });
      };
      document.querySelectorAll('.miniatury button').forEach(function (b) { b.addEventListener('click', function () { pokaz(+b.dataset.i); }); });
      pokaz(0);
    }
  }

  /* Komentarze pod artykułem – zapisywane przez skrypt Google (zakładka „Komentarze” w arkuszu) */
  function kiedyKom(s) {
    var d = new Date(s);
    if (isNaN(d)) return '';
    var w = kiedy(s);
    return /temu|chwilą|wczoraj/.test(w) ? w : dataPelna(d) + ', ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function komentarze(id) {
    var lista = document.querySelector('.kom-lista'), forma = document.querySelector('.kom-forma');
    var kom = document.querySelector('.kom-komunikat'), przycisk = forma.querySelector('[type=submit]');
    var dane = [];
    function rysuj() {
      lista.innerHTML = dane.length ? dane.map(function (k) {
        return '<article class="kom"><div class="kom-glowa"><b>' + esc(k.podpis) + '</b><span>' + esc(kiedyKom(k.data)) + '</span></div><p>' + esc(k.tresc) + '</p></article>';
      }).join('') : '<p class="pusto">Nie ma jeszcze komentarzy. Napisz pierwszy.</p>';
    }
    if (!U.formularzGoogle) { lista.innerHTML = '<p class="pusto">Komentarze są chwilowo niedostępne.</p>'; forma.hidden = true; return; }
    fetch(U.formularzGoogle + '?komentarze=' + encodeURIComponent(id) + '&t=' + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (o) { dane = (o && o.komentarze) || []; rysuj(); })
      .catch(function () { lista.innerHTML = '<p class="pusto">Nie udało się wczytać komentarzy. Odśwież stronę.</p>'; });
    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      var podpis = forma.podpis.value.trim(), tresc = forma.tresc.value.trim();
      if (!podpis || !tresc) { kom.textContent = 'Wpisz podpis i treść komentarza.'; kom.className = 'okno-komunikat kom-komunikat blad'; (podpis ? forma.tresc : forma.podpis).focus(); return; }
      przycisk.disabled = true; kom.className = 'okno-komunikat kom-komunikat'; kom.textContent = 'Wysyłanie…';
      fetch(U.formularzGoogle, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ typ: 'komentarz', artykul: id, podpis: podpis, tresc: tresc, www: forma.www.value }) })
        .then(function (r) { return r.json(); })
        .then(function (o) {
          if (!o || !o.ok) throw 0;
          dane.push(o.komentarz || { data: new Date().toISOString(), podpis: podpis, tresc: tresc });
          rysuj(); forma.tresc.value = '';
          kom.className = 'okno-komunikat kom-komunikat sukces'; kom.textContent = 'Dodano komentarz. Dziękujemy!';
        })
        .catch(function () { kom.className = 'okno-komunikat kom-komunikat blad'; kom.textContent = 'Nie udało się dodać komentarza. Spróbuj ponownie za chwilę.'; })
        .then(function () { przycisk.disabled = false; });
    });
  }

  /* Okno "Wyślij informację" – zgłoszenia zapisuje serwer (uruchom-strone.bat) do folderu Zgłoszenia */
  function oknoZgloszenia() {
    var dlg = document.createElement('dialog');
    dlg.className = 'okno';
    dlg.setAttribute('aria-labelledby', 'okno-tytul');
    dlg.innerHTML = '<form class="okno-forma" novalidate>' +
      '<h2 id="okno-tytul">Wyślij informację</h2>' +
      '<p class="okno-opis">Napisz, co się dzieje na osiedlu. Sprawdzimy i opiszemy.</p>' +
      '<label for="z-temat">Temat</label><input id="z-temat" name="temat" maxlength="200" required>' +
      '<input name="www" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">' +
      '<label for="z-opis">Opis</label><textarea id="z-opis" name="opis" rows="6" required></textarea>' +
      '<p class="okno-komunikat" role="status" aria-live="polite"></p>' +
      '<div class="okno-przyciski"><button type="button" class="przycisk-obrys" data-zamknij>Anuluj</button>' +
      '<button type="submit" class="przycisk-pelny">Wyślij</button></div></form>';
    document.body.appendChild(dlg);
    var forma = dlg.querySelector('form'), kom = dlg.querySelector('.okno-komunikat'), wyslij = dlg.querySelector('[type=submit]');
    function pokazKomunikat(t, blad) { kom.textContent = t; kom.className = 'okno-komunikat' + (blad ? ' blad' : ' sukces'); }
    dlg.querySelector('[data-zamknij]').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      var temat = forma.temat.value.trim(), opis = forma.opis.value.trim();
      if (!temat || !opis) { pokazKomunikat('Uzupełnij temat i opis.', true); (temat ? forma.opis : forma.temat).focus(); return; }
      wyslij.disabled = true; pokazKomunikat('Wysyłanie…');
      var dane = JSON.stringify({ temat: temat, opis: opis, www: forma.www.value });
      var wysylka = U.formularzGoogle
        // Google: bez odczytu odpowiedzi (inaczej przeglądarka blokuje), błąd sieci = niewysłane
        ? fetch(U.formularzGoogle, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: dane }).then(function () { return { ok: true }; })
        : fetch('/api/zgloszenie', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: dane }).then(function (r) { return r.ok ? r.json() : Promise.reject(); });
      wysylka
        .then(function (o) {
          if (!o || !o.ok) throw 0;
          forma.reset(); pokazKomunikat('Wysłano. Dziękujemy!');
          setTimeout(function () { if (dlg.open) dlg.close(); }, 1800);
        })
        .catch(function () { pokazKomunikat(U.formularzGoogle ? 'Nie udało się wysłać. Sprawdź połączenie z internetem i spróbuj ponownie.' : (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === 'file:' ? 'Nie udało się wysłać. Zgłoszenia działają, gdy strona jest uruchomiona plikiem uruchom-strone.bat.' : 'Wysyłanie zgłoszeń jest chwilowo niedostępne. Spróbuj później.'), true); })
        .then(function () { wyslij.disabled = false; });
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-zglos]')) { kom.textContent = ''; dlg.showModal(); forma.temat.focus(); }
    });
  }

  if (document.body.dataset.strona === 'artykul') { stronaArtykulu(); window.addEventListener('hashchange', function () { stronaArtykulu(); scrollTo(0, 0); }); } else stronaGlowna();
  oknoZgloszenia();
})();
