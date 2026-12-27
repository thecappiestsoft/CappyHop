# Dostępność – CappyHop

Cel: WCAG 2.2, poziom AA. Wzorzec: cappy-a11y v1.
Ostatni przegląd: 2026-12-27 (axe-core w Chrome, klawiatura sprawdzona skryptem, szerokość 320 px czyli powiększenie 400%, zwiększone odstępy tekstu, ograniczony ruch, czytanie kodu).
Czytnik ekranu (NVDA) i test ręczny: jeszcze nie wykonane.

Błędy WCAG w axe przed i po poprawkach: 36 → 0. Liczone łącznie na wszystkich sprawdzonych ekranach, po polsku i angielsku, przy 1280 i 320 px. Test automatyczny wykrywa tylko część problemów.

## Spełnione

- [x] Język strony zmienia się razem z przełącznikiem PL/EN (3.1.1)
- [x] Link „Przejdź do treści”, `<main>`, nagłówek główny i tytuł strony z nazwą ekranu (1.3.1, 2.4.1, 2.4.2)
- [x] Po przerysowaniu ekranu fokus klawiatury zostaje na miejscu, a po zmianie ekranu przechodzi na treść (2.4.3)
- [x] Kontrast tekstu co najmniej 4,5 : 1 na sprawdzonych ekranach (1.4.3)
- [x] Szerokość 320 px (powiększenie 400%) i zwiększone odstępy tekstu bez przewijania strony w bok (1.4.10, 1.4.12)
- [x] Wybór zabaw, program z kart i sterowanie zabawą działają z klawiatury (2.1.1)
- [x] Skróty literowe można wyłączyć w Ustawieniach (2.1.4)
- [x] Zabawę można zatrzymać, zwolnić i powtórzyć ruch (2.2.1, 2.2.2)
- [x] Nazwa każdego ruchu jest ogłaszana i może ją czytać głos z komputera (4.1.3)
- [x] „Mniej efektów” w Ustawieniach albo w systemie uspokaja obraz (2.3.3)
- [x] Każdą zabawę na dźwięk można prowadzić bez mikrofonu

## Do zrobienia

- [ ] Test z NVDA i ręczny test klawiaturą.

## Znane ograniczenia

- Kapibara pokazuje ruch rysunkiem. Czytnik podaje nazwę ruchu, ale nie opisuje jego wykonania krok po kroku.
- Jeśli dziecko nie może wykonać ruchu, nauczyciel dobiera jego zamiennik; aplikacja ma też wersję na siedząco.

## Zgłaszanie problemów

Problemy z dostępnością: zakładka Issues w tym repozytorium albo kontakt przez cappysoft.pl.
