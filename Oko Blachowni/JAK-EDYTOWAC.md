# Jak edytować stronę Oko Blachowni

## Najprościej: powiedz Claude
Napisz w czacie, np.:
- „Dodaj artykuł do kategorii Inwestycje: tytuł…, lead…, treść…”
- „Do artykułu o parkingu dodaj te 3 zdjęcia” (wrzuć je wcześniej do folderu `zdjecia`)
- „Dodaj do kalendarza 18 grudnia zebranie rady osiedla”
- „Zmień e-mail kontaktowy na …”
- „Usuń przykładowe artykuły”

Claude zmieni plik `dane/artykuly.js` i zapisze go w tym folderze.

## Podgląd
Kliknij dwukrotnie **`uruchom-strone.bat`**. Otworzy się czarne okno (serwer) i przeglądarka ze stroną pod adresem http://localhost:8080/. Dopóki czarne okno jest otwarte, strona działa, a zgłoszenia z okna „Wyślij informację” zapisują się w folderze `News` (plik z datą, godziną i tematem). Aby wyłączyć stronę, zamknij czarne okno. Po każdej zmianie odśwież stronę (F5).

Możesz też kliknąć dwukrotnie `index.html`. Strona się otworzy, ale wysyłanie zgłoszeń wtedy nie zadziała.

## Co jest gdzie
| Plik / folder | Do czego |
|---|---|
| `index.html` | strona główna |
| `artykul.html` | strona pojedynczego artykułu |
| `dane/artykuly.js` | **wszystkie treści**: artykuły, kalendarz, e-mail, kategorie |
| `zdjecia/` | tu wrzucaj zdjęcia (najlepiej .jpg, do ok. 2000 px szerokości) |
| `style.css` | wygląd (kolory, fonty) |
| `app.js` | mechanika strony, nie trzeba ruszać |
| `uruchom-strone.bat`, `serwer.ps1` | lokalny serwer strony i zapis zgłoszeń |
| `News/` | zgłoszenia od czytelników (tworzy się sam) |
| `szkice/` | projekty z kanwasu |

## Wzór artykułu (dla chętnych, ręcznie)
Wklej na górze listy `window.ARTYKULY = [` w pliku `dane/artykuly.js`:

```js
{
  id: "parking-przy-przychodni",          // krótki adres, bez polskich liter i spacji
  tytul: "Nowy parking przy przychodni",
  kategoria: "Inwestycje",                 // Inwestycje albo Ogłoszenia
  data: "2026-12-06T09:30",                // rok-miesiąc-dzień T godzina:minuty
  autor: "Tomek",
  wyrozniony: true,                        // opcjonalnie: artykuł na górze strony głównej
  polecany: true,                          // opcjonalnie: trafia do ramki „Polecamy”
  lead: "Jedno-dwa zdania: co się dzieje i kogo dotyczy.",
  zdjecia: [
    { plik: "zdjecia/parking-1.jpg", podpis: "Plac przed przychodnią", autor: "Tomek" },
    { plik: "zdjecia/parking-2.jpg", podpis: "Wjazd od ulicy" }
  ],
  tresc: [
    "Pierwszy akapit.",
    "Drugi akapit.",
    { cytat: "Wypowiedź mieszkańca.", kto: "Pani Marta" },
    { naglowek: "Co dalej" },
    "Kolejny akapit."
  ],
  skrot: { "Termin": "wiosna 2027", "Koszt": "…", "Inwestor": "…" }   // opcjonalnie
},
```

Uwaga na przecinki między blokami `{ … },` i na cudzysłowy w tekście (zamiast `"` w środku tekstu używaj „polskich” cudzysłowów).

## Czego ta wersja jeszcze nie ma
- **Komentarzy czytelników.** Dodamy je przy publikacji w internecie.
- **Publikacji w internecie.** Na GitHub Pages strona będzie działać, ale zgłoszenia nie trafią do folderu `News` na Twoim komputerze. Trzeba je wtedy przełączyć na wysyłkę mailem albo do formularza (np. Formspree, Web3Forms).
