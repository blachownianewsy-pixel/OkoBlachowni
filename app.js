/* Oko Blachowni – skrypt strony.
   Strony są gotowym HTML-em (generuje je build.py z dane/artykuly.js).
   Ten skrypt dodaje tylko interakcje: galerię, komentarze i okno „Wyślij informację”. */
(function () {
  var GOOGLE = document.body.dataset.google || '';
  var MIESIACE_PELNE = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (z) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[z];
    });
  }
  function dataPelna(d) { return d.getDate() + ' ' + MIESIACE_PELNE[d.getMonth()] + ' ' + d.getFullYear(); }
  function kiedy(s) {
    var d = new Date(s), min = Math.round((new Date() - d) / 60000);
    if (isNaN(d)) return '';
    if (min < 1) return 'przed chwilą';
    if (min < 60) return min + ' min temu';
    if (min < 24 * 60) return Math.floor(min / 60) + ' godz. temu';
    if (min < 48 * 60) return 'wczoraj';
    return dataPelna(d) + ', ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  /* Dzisiejsza data w pasku u góry */
  var DNI = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
  [].forEach.call(document.querySelectorAll('[data-dzis]'), function (el) {
    var d = new Date(); el.textContent = DNI[d.getDay()] + ', ' + d.getDate() + ' ' + MIESIACE_PELNE[d.getMonth()];
  });

  /* Galeria zdjęć w artykule */
  function galeria() {
    var duze = document.getElementById('duze');
    if (!duze) return;
    var podpis = document.getElementById('podpis');
    var przyciski = [].slice.call(document.querySelectorAll('.miniatury button'));
    przyciski.forEach(function (b) {
      b.addEventListener('click', function () {
        duze.srcset = b.dataset.srcset || ''; duze.src = b.dataset.src; duze.alt = b.dataset.alt;
        if (podpis) podpis.textContent = b.dataset.podpis;
        przyciski.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
  }

  /* Komentarze pod artykułem – skrypt Google (zakładka „Komentarze” w arkuszu) */
  function komentarze() {
    var sekcja = document.getElementById('komentarze');
    if (!sekcja) return;
    var id = sekcja.dataset.id;
    var lista = sekcja.querySelector('.kom-lista'), forma = sekcja.querySelector('.kom-forma');
    var kom = sekcja.querySelector('.kom-komunikat'), przycisk = forma.querySelector('[type=submit]');
    var dane = [];
    function rysuj() {
      lista.innerHTML = dane.map(function (k) {
        return '<article class="kom"><div class="kom-glowa"><b>' + esc(k.podpis) + '</b><span>' + esc(kiedy(k.data)) + '</span></div><p>' + esc(k.tresc) + '</p></article>';
      }).join('');
    }
    if (!GOOGLE) { forma.hidden = true; return; }
    fetch(GOOGLE + '?komentarze=' + encodeURIComponent(id) + '&t=' + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (o) { dane = (o && o.komentarze) || []; rysuj(); })
      .catch(function () {});
    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      var podpis = forma.podpis.value.trim(), tresc = forma.tresc.value.trim();
      if (!podpis || !tresc) { kom.textContent = 'Wpisz podpis i treść komentarza.'; kom.className = 'okno-komunikat kom-komunikat blad'; (podpis ? forma.tresc : forma.podpis).focus(); return; }
      przycisk.disabled = true; kom.className = 'okno-komunikat kom-komunikat'; kom.textContent = 'Wysyłanie…';
      fetch(GOOGLE, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ typ: 'komentarz', artykul: id, podpis: podpis, tresc: tresc, www: forma.www.value }) })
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

  /* Okno „Wyślij informację” – zgłoszenia trafiają do arkusza Google (albo lokalnie do folderu Zgłoszenia) */
  function oknoZgloszenia() {
    var dlg = document.createElement('dialog');
    dlg.className = 'okno';
    dlg.setAttribute('aria-labelledby', 'okno-tytul');
    dlg.innerHTML = '<form class="okno-forma" novalidate>' +
      '<h2 id="okno-tytul">Wyślij informację</h2>' +
      '<p class="okno-opis">Napisz, co się dzieje na osiedlu. Sprawdzimy i opiszemy.</p>' +
      '<label for="z-temat">Temat</label><input id="z-temat" name="temat" maxlength="200" required>' +
      '<input name="www" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">' +
      '<label for="z-opis">Opis</label><textarea id="z-opis" name="opis" rows="5" required></textarea>' +
      (GOOGLE ? '<span class="z-etykieta">Zdjęcia (opcjonalnie, do 5)</span>' +
        '<div class="z-zdjecia"><input id="z-pliki" type="file" accept="image/*" multiple class="ukryty">' +
        '<label class="z-dodaj" for="z-pliki"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Dodaj zdjęcia</label></div>' : '') +
      '<p class="okno-komunikat" role="status" aria-live="polite"></p>' +
      '<div class="okno-przyciski"><button type="button" class="przycisk-obrys" data-zamknij>Anuluj</button>' +
      '<button type="submit" class="przycisk-pelny">Wyślij</button></div></form>';
    document.body.appendChild(dlg);
    var forma = dlg.querySelector('form'), kom = dlg.querySelector('.okno-komunikat'), wyslij = dlg.querySelector('[type=submit]');
    var zdjecia = [], MAKS = 5;
    var pole = dlg.querySelector('#z-pliki'), pojemnik = dlg.querySelector('.z-zdjecia');
    function rysujZdjecia() {
      [].forEach.call(pojemnik.querySelectorAll('.z-miniatura'), function (el) { el.remove(); });
      zdjecia.forEach(function (z, i) {
        var d = document.createElement('div'); d.className = 'z-miniatura';
        d.innerHTML = '<img alt=""><button type="button" aria-label="Usuń zdjęcie ' + (i + 1) + '">×</button>';
        d.querySelector('img').src = z.podglad;
        d.querySelector('button').addEventListener('click', function () { zdjecia.splice(i, 1); rysujZdjecia(); });
        pojemnik.insertBefore(d, pojemnik.querySelector('.z-dodaj'));
      });
      pojemnik.querySelector('.z-dodaj').hidden = zdjecia.length >= MAKS;
    }
    // Zmniejsza zdjęcie do 1600 px i zapisuje jako JPEG – szybciej się wysyła
    function zmniejsz(plik) {
      return createImageBitmap(plik, { imageOrientation: 'from-image' }).then(function (bm) {
        var sk = Math.min(1, 1600 / Math.max(bm.width, bm.height));
        var c = document.createElement('canvas'); c.width = Math.round(bm.width * sk); c.height = Math.round(bm.height * sk);
        c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
        var url = c.toDataURL('image/jpeg', 0.82);
        return { podglad: url, typ: 'image/jpeg', dane: url.split(',')[1] };
      });
    }
    if (pole) pole.addEventListener('change', function () {
      var pliki = [].slice.call(pole.files).filter(function (f) { return /^image\//.test(f.type); }).slice(0, MAKS - zdjecia.length);
      pole.value = '';
      if (!pliki.length) return;
      pokazKomunikat('Przygotowuję zdjęcia…');
      Promise.all(pliki.map(function (f) { return zmniejsz(f).catch(function () { return null; }); })).then(function (wyn) {
        var zle = wyn.filter(function (x) { return !x; }).length;
        zdjecia = zdjecia.concat(wyn.filter(Boolean)); rysujZdjecia();
        pokazKomunikat(zle ? 'Nie udało się wczytać ' + zle + ' zdjęć. Spróbuj formatu JPG.' : '', !!zle);
      });
    });
    function pokazKomunikat(t, blad) { kom.textContent = t; kom.className = 'okno-komunikat' + (blad ? ' blad' : (t && /Dziękujemy/.test(t) ? ' sukces' : '')); }
    dlg.querySelector('[data-zamknij]').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      var temat = forma.temat.value.trim(), opis = forma.opis.value.trim();
      if (!temat || !opis) { pokazKomunikat('Uzupełnij temat i opis.', true); (temat ? forma.opis : forma.temat).focus(); return; }
      wyslij.disabled = true; pokazKomunikat(zdjecia.length ? 'Wysyłanie zdjęć… To może potrwać kilka sekund.' : 'Wysyłanie…');
      var dane = JSON.stringify({ temat: temat, opis: opis, www: forma.www.value, zdjecia: zdjecia.map(function (z) { return { typ: z.typ, dane: z.dane }; }) });
      var wysylka = GOOGLE
        ? fetch(GOOGLE, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: dane }).then(function () { return { ok: true }; })
        : fetch('/api/zgloszenie', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: dane }).then(function (r) { return r.ok ? r.json() : Promise.reject(); });
      wysylka
        .then(function (o) {
          if (!o || !o.ok) throw 0;
          forma.reset(); zdjecia = []; if (pole) rysujZdjecia(); pokazKomunikat('Wysłano. Dziękujemy!');
          setTimeout(function () { if (dlg.open) dlg.close(); }, 1800);
        })
        .catch(function () { pokazKomunikat('Nie udało się wysłać. Sprawdź połączenie z internetem i spróbuj ponownie.', true); })
        .then(function () { wyslij.disabled = false; });
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-zglos]')) { kom.textContent = ''; dlg.showModal(); forma.temat.focus(); }
    });
  }

  /* Względny czas przy artykułach („2 godz. temu”) – w HTML jest pełna data dla Google */
  [].forEach.call(document.querySelectorAll('time[data-wzgledny]'), function (t) {
    var w = kiedy(t.getAttribute('datetime'));
    if (/temu|chwilą|wczoraj/.test(w)) t.textContent = w;
  });

  galeria();
  komentarze();
  oknoZgloszenia();
})();
