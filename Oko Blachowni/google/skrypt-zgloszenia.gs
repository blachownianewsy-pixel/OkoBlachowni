/**
 * Oko Blachowni – odbieranie zgłoszeń z okna „Wyślij informację”.
 * Wklej cały ten plik w Rozszerzenia > Apps Script arkusza Google (instrukcja: google/INSTRUKCJA.md).
 * Każde zgłoszenie: nowy wiersz w zakładce „Zgłoszenia” + mail na adres poniżej.
 */
const EMAIL = 'blachownianewsy@gmail.com';
const ZAKLADKA = 'Zgłoszenia';
const STREFA = 'Europe/Warsaw';

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.www) return odpowiedz({ ok: true }); // pułapka na boty spamujące
    const temat = String(d.temat || '').trim().slice(0, 200);
    const opis = String(d.opis || '').trim().slice(0, 20000);
    if (!temat || !opis) return odpowiedz({ ok: false, blad: 'puste' });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const arkusz = SpreadsheetApp.getActiveSpreadsheet();
      let sh = arkusz.getSheetByName(ZAKLADKA);
      if (!sh) sh = arkusz.insertSheet(ZAKLADKA);
      if (sh.getLastRow() === 0) {
        sh.appendRow(['Data', 'Godzina', 'Temat', 'Opis', 'Status']);
        sh.setFrozenRows(1);
        sh.getRange('A1:E1').setFontWeight('bold');
        sh.setColumnWidth(3, 260);
        sh.setColumnWidth(4, 520);
      }
      const teraz = new Date();
      sh.appendRow([
        Utilities.formatDate(teraz, STREFA, 'dd.MM.yyyy'),
        Utilities.formatDate(teraz, STREFA, 'HH:mm:ss'),
        bezpieczne(temat),
        bezpieczne(opis),
        'nowe'
      ]);
      sh.getRange(sh.getLastRow(), 4).setWrap(true);
    } finally {
      lock.releaseLock();
    }

    MailApp.sendEmail({
      to: EMAIL,
      subject: 'Oko Blachowni – zgłoszenie: ' + temat,
      body: 'Temat: ' + temat + '\n\n' + opis + '\n\n---\nWszystkie zgłoszenia: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
    });
    return odpowiedz({ ok: true });
  } catch (err) {
    return odpowiedz({ ok: false, blad: String(err) });
  }
}

// Otwarcie adresu w przeglądarce pokazuje, że skrypt działa.
function doGet() {
  return ContentService.createTextOutput('Oko Blachowni: odbieranie zgłoszeń działa.');
}

// Tekst zaczynający się od = + - @ arkusz potraktowałby jak formułę.
function bezpieczne(t) {
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function odpowiedz(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
