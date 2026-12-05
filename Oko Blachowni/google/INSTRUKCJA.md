# Zgłoszenia do arkusza Google – podłączenie (ok. 5 minut)

Po podłączeniu każde zgłoszenie z okna „Wyślij informację”:
- trafia jako nowy wiersz do arkusza (Data, Godzina, Temat, Opis, Status),
- przychodzi mailem na **blachownianewsy@gmail.com**.

Działa to tak samo lokalnie, jak i po wrzuceniu strony na GitHub Pages.

## Krok 1. Arkusz
1. Zaloguj się na **blachownianewsy@gmail.com** i wejdź na https://sheets.new
2. Nazwij arkusz np. **Oko Blachowni – zgłoszenia**.

## Krok 2. Skrypt
1. W arkuszu: menu **Rozszerzenia → Apps Script**.
2. Usuń wszystko, co jest w edytorze, i wklej całą zawartość pliku `skrypt-zgloszenia.gs` z tego folderu.
3. Kliknij ikonę dyskietki (Zapisz). Projekt możesz nazwać „Oko Blachowni”.

## Krok 3. Publikacja
1. Kliknij niebieski przycisk **Wdróż → Nowe wdrożenie**.
2. Przy „Wybierz typ” kliknij zębatkę i wybierz **Aplikacja internetowa**.
3. Ustaw:
   - **Wykonaj jako:** Ja (blachownianewsy@gmail.com)
   - **Kto ma dostęp:** **Każdy**
4. Kliknij **Wdróż**.
5. Google poprosi o uprawnienia: **Autoryzuj dostęp**, wybierz swoje konto. Jeśli pojawi się ekran „Google nie zweryfikował tej aplikacji”, kliknij **Zaawansowane → Przejdź do Oko Blachowni (niebezpieczne)** → **Zezwól**. To normalne dla własnych skryptów: skrypt zapisuje tylko do tego arkusza i wysyła maile na Twój adres.
6. Skopiuj **adres URL aplikacji internetowej** (zaczyna się od `https://script.google.com/macros/s/` i kończy na `/exec`).

## Krok 4. Wklej adres
Wyślij ten adres Claude w czacie. Claude wpisze go do `dane/artykuly.js` (pole `formularzGoogle`).

Sprawdzenie: otwórz ten adres w przeglądarce. Powinien pojawić się napis „Oko Blachowni: odbieranie zgłoszeń działa.”

## Zmiany w skrypcie później
Po każdej zmianie kodu: **Wdróż → Zarządzaj wdrożeniami → ołówek → Wersja: Nowa wersja → Wdróż**. Adres zostaje ten sam.
