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
  wBudowie: ["Ogłoszenia"]
};

window.ARTYKULY = [
  {
    id: "koszykowka-na-kostce",
    tytul: "Koszykówka na kostce brukowej? To pieniądze wyrzucone w błoto.",
    kategoria: "Inwestycje",
    opinia: true,
    data: "2026-12-05T15:10",
    autor: "Krzysztof Newsman",
    tlo: "zdjecia/kosz-noc.webp",
    wyrozniony: true,
    lead: "Przy ul. Grabowej ma powstać boisko do koszykówki z wiatą, na kostce brukowej, z budżetu obywatelskiego. Dobrze, że będzie boisko. Źle, że na nawierzchni, na której nikt rozsądny w kosza nie gra.",
    zdjecia: [
      { plik: "zdjecia/boisko-grabowa-1.webp", podpis: "Plac budowy boiska przy ul. Grabowej.", autor: "Oko Blachowni" },
      { plik: "zdjecia/boisko-grabowa-2.webp", podpis: "Teren pod boisko, w tle hala.", autor: "Oko Blachowni" },
      { plik: "zdjecia/boisko-grabowa-3.webp", podpis: "Podbudowa z kruszywa pod przyszłą nawierzchnię.", autor: "Oko Blachowni" }
    ],
    tresc: [
      "Gmina rozpoczęła 4 listopada postępowanie w sprawie lokalizacji boiska przy ul. Grabowej. Pomysł jest dobry: młodzież z osiedla potrzebuje miejsca do gry. Diabeł tkwi jednak w nawierzchni.",
      "Kostka brukowa jest stworzona do chodników, parkingów i podjazdów, a nie do sportu. Fugi między kostkami sprawiają, że piłka odbija się nierówno, a każdy kozioł to loteria. Z czasem kostka osiada i robią się uskoki, o które łatwo skręcić kostkę – tym razem tę w nodze.",
      "Do tego beton praktycznie nie amortyzuje. Koszykówka to skoki i lądowania, setki razy w czasie jednego meczu. Profesjonalne nawierzchnie sportowe, jak poliuretan czy tartan, projektuje się właśnie po to, żeby przejęły część tego uderzenia. Kostka przenosi je prosto na kolana i kręgosłup.",
      { naglowek: "Mieszkańcy widzą to samo" },
      "W komentarzach pod informacją o inwestycji pytania same się nasuwają: czy ktoś decydujący o projekcie grał kiedyś w kosza na kostce? Mieszkańcy piszą o stawach i kręgosłupie, proponują asfalt albo tartan. Zwolennicy kostki mówią, że jest tania i łatwo odśnieżyć. Tylko że boisko nie jest od odśnieżania, tylko od gry.",
      { cytat: "„Lepiej zrobić boisko raz, a porządnie, niż za kilka lat płacić za przeróbkę.”" },
      "Prace już ruszyły: teren jest wykopany, a na miejscu leży podbudowa z kruszywa. Samej nawierzchni jeszcze nie ma, więc wciąż jest czas, żeby ją zmienić. Apelujemy do gminy: niech to będzie asfalt albo nawierzchnia sportowa.",
      "Jeśli masz zdanie w tej sprawie, napisz do nas przez „Wyślij informację”."
    ],
    zrodla: [
      { nazwa: "Informacja o inwestycji i komentarze mieszkańców: gminablachownia.pl – „Będzie boisko do koszykówki przy ul. Grabowej w Blachowni” (12.11.2026)", url: "https://gminablachownia.pl/wiadomosci/bedzie-boisko-do-koszykowki-przy-ul-grabowej-w-blachowni/" },
      { nazwa: "Zastosowanie kostki brukowej (drogi, parkingi, chodniki): specyfikacja techniczna „Nawierzchnie z kostki betonowej”, BIP Płock", url: "https://nowybip.plock.eu/zp/5349/Dokumentacja - Nowoczesne boiska/11 SST/06 Nawierzchnie z kostki betonowej ciągów komunikacyjnych.pdf" },
      { nazwa: "Kostka a asfalt do gry w koszykówkę: cenauslug.pl – „Asfalt czy kostka brukowa? Techniczne porównanie nawierzchni”", url: "https://cenauslug.pl/poradniki/asfalt-czy-kostka-brukowa-techniczne-porownanie-nawierzchni-i-analiza-oplacalnosci" },
      { nazwa: "Amortyzacja nawierzchni poliuretanowych: wymagania techniczne boiska wielofunkcyjnego (ITWL)", url: "https://itwl.platformazakupowa.pl/file/get_new/2a70e0a1ec7a3386dcdfb7aa4dc63c6a.pdf" },
      { nazwa: "Zdjęcia: Oko Blachowni, plac budowy przy ul. Grabowej, 5 grudnia 2026" }
    ]
  }
];
