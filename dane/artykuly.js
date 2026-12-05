/*
  OKO BLACHOWNI – WSZYSTKIE TREŚCI STRONY
  =======================================
  Tu są artykuły i ustawienia.
  Nowy artykuł = nowy blok { ... } na górze listy ARTYKULY.
  Wzór i opis pól: plik JAK-EDYTOWAC.md

  Artykuły z "przyklad: true" są tylko po to, żeby strona nie była pusta.
  Usuń je, gdy dodasz pierwsze prawdziwe teksty.
*/

window.USTAWIENIA = {
  nazwa: "Oko Blachowni",
  podtytul: "Wiadomości z naszego osiedla, pisane przez sąsiadów",
  email: "blachownianewsy@gmail.com",
  /* Adres skryptu Google do zgłoszeń (google/INSTRUKCJA.md). Pusty = zgłoszenia zapisują się lokalnie w folderze News. */
  formularzGoogle: "https://script.google.com/macros/s/AKfycbyUgUpAqFAIGPGb6ezxgskBJnDIJ_W8iH0K0MMVwcud7u47eJw-SQIHxyg6Krg9WVlJMg/exec",
  kategorie: ["Inwestycje", "Ogłoszenia"]
};

window.ARTYKULY = [
  {
    id: "witamy",
    tytul: "Witamy w Oku Blachowni",
    kategoria: "Ogłoszenia",
    data: "2026-12-05T13:00",
    autor: "Redakcja",
    wyrozniony: true,
    lead: "Startuje lokalny serwis z wiadomościami z naszego osiedla. Będziemy pisać o tym, co się dzieje: o inwestycjach, drogach, szkołach i wydarzeniach.",
    zdjecia: [],
    tresc: [
      "Oko Blachowni to strona tworzona przez mieszkańców dla mieszkańców. Chcemy, żeby w jednym miejscu było widać, co się zmienia na osiedlu i kogo to dotyczy.",
      "Piszemy krótko i konkretnie. Przy każdej inwestycji podajemy termin, koszt i to, gdzie można zgłaszać uwagi.",
      { naglowek: "Masz temat?" },
      "Napisz do nas i wyślij zdjęcie. Sprawdzimy i opiszemy."
    ]
  },
  {
    id: "przyklad-inwestycja",
    przyklad: true,
    tytul: "Przykład: przebudowa głównej ulicy osiedla",
    kategoria: "Inwestycje",
    data: "2026-12-04T10:40",
    autor: "Anna Kowalska",
    lead: "Tak wygląda artykuł o inwestycji: lead w dwóch zdaniach, potem treść, cytat i ramka „W skrócie”.",
    zdjecia: [],
    tresc: [
      "Pierwszy akapit rozwija lead. Tu piszesz fakty: co ogłoszono, kto jest inwestorem, ile ma to kosztować.",
      { cytat: "Miejsce na wypowiedź mieszkańca albo urzędnika." },
      { naglowek: "Co dalej" },
      "Kiedy kolejny etap i gdzie można zgłaszać uwagi."
    ],
    skrot: { "Termin": "[DATA]", "Koszt": "[KWOTA]", "Inwestor": "[NAZWA]" }
  },
  {
    id: "przyklad-autobusy",
    przyklad: true,
    tytul: "Przykład: zmiany w rozkładzie autobusów",
    kategoria: "Ogłoszenia",
    data: "2026-12-03T08:15",
    autor: "Redakcja",
    lead: "Krótka informacja praktyczna: które linie i od kiedy.",
    zdjecia: [],
    tresc: ["Treść artykułu."]
  },
  {
    id: "przyklad-opinia",
    przyklad: true,
    tytul: "Przykład: czy osiedlu potrzebny jest kolejny parking?",
    kategoria: "Inwestycje",
    data: "2026-12-02T18:00",
    autor: "Komentarz redakcji",
    lead: "Tak wygląda tekst opinii lub komentarza do inwestycji.",
    zdjecia: [],
    tresc: ["Treść komentarza."]
  }
];
