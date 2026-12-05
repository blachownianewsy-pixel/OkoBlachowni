/*
  OKO BLACHOWNI – WSZYSTKIE TREŚCI STRONY
  =======================================
  Tu są artykuły i ustawienia.
  Nowy artykuł = nowy blok { ... } na górze listy ARTYKULY.
  Wzór i opis pól: plik JAK-EDYTOWAC.md
*/

window.USTAWIENIA = {
  nazwa: "Oko Blachowni",
  podtytul: "Wiadomości z naszego osiedla, pisane przez sąsiadów",
  email: "blachownianewsy@gmail.com",
  /* Adres skryptu Google do zgłoszeń (google/INSTRUKCJA.md). Pusty = zgłoszenia zapisują się lokalnie w folderze Zgłoszenia. */
  formularzGoogle: "https://script.google.com/macros/s/AKfycbyUgUpAqFAIGPGb6ezxgskBJnDIJ_W8iH0K0MMVwcud7u47eJw-SQIHxyg6Krg9WVlJMg/exec",
  kategorie: ["Inwestycje", "Ogłoszenia"],
  /* Kategorie, które pokazują stronę „W budowie”. Usuń nazwę z listy, żeby pokazać artykuły. */
  wBudowie: ["Inwestycje", "Ogłoszenia"]
};

window.ARTYKULY = [
  {
    id: "witamy",
    tytul: "Witamy w Oku Blachowni",
    kategoria: "Ogłoszenia",
    data: "2026-12-05T13:00",
    autor: "Redakcja",
    wyrozniony: true,
    lead: "Niezależne wiadomości z Blachowni, krótko i konkretnie. Piszemy o tym, co zmienia się na osiedlu i kogo to dotyczy. Masz temat? Kliknij „Wyślij informację”.",
    zdjecia: [],
    tresc: []
  }
];
