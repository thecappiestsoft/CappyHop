# CappyHop

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyHop na CappySoft.pl](https://cappysoft.pl/2026/12/22/cappyhop/)

Ćwiczenia od 1 do 15 minut przed rzutnikiem dla przedszkola i klas 1–3. Kapibara pokazuje ruch, klasa go powtarza i napędza to, co dzieje się na ekranie. **Aplikacja czeka na pierwszą próbę w klasie.**

**Aplikacja: https://app.cappysoft.pl/CappyHop/**

## Jak uruchomić

Otwórz `index.html` w przeglądarce. Nic nie trzeba instalować, internet nie jest potrzebny.

## Co jest w środku

- **Rozgrzewka** 1, 3, 5, 10 lub 15 minut, spokojna, w sam raz albo energiczna. Za każdym razem ma inny układ, a na końcu są dwa spokojne oddechy.
- **Ruchy**: 23 ruchy, każdy z własną sceną. Można zagrać jeden albo ułożyć własny zestaw.
- **Program**: 15 poziomów i losowe drogi. Klasa układa karty ruchów, wykonuje program i poprawia błędy. Są pętle i praca w dwóch drużynach.
- **Zabawy**: Taniec, Stop!, Kapi mówi i Kostka ruchu.
- **Kapi słucha**: Fontanna, Echo, Burza i Ciii… Tylko te zabawy mogą używać mikrofonu, a można grać także bez niego. Mierzona jest sama głośność w pamięci komputera: nic nie jest nagrywane, zapisywane ani wysyłane.
- **Wyciszenie** 1, 2 lub 3 minuty: oddech, przeciąganie, drzemka.
- **Ubierz kapibarę** i **drzewko klasy**, na którym za każdą ukończoną zabawę rośnie mandarynka. Zapis zostaje tylko w tej przeglądarce.

Wszystko działa na stojąco i na siedząco, po polsku i angielsku.

## Klawisze nauczyciela

| Klawisz | Działanie |
| --- | --- |
| spacja, Page Down | dalej |
| Page Up | powtórz ruch, a zaraz po starcie: poprzedni |
| B | brawo, mocniej! |
| C | cisza i spokojny oddech, drugi raz: powrót |
| P | pauza |
| ↑ ↓ | tempo |
| F | pełny ekran |
| Esc | wyjście |
| 1–7, Backspace, Enter | w Programie: dodaj kartę, usuń, start |

## Testy

`node tools/test.js` sprawdza ruchy, zegar, układanie rozgrzewek, poziomy Programu i mierzenie dźwięku. `node tools/przegladarka.js` przechodzi aplikację w Chrome. `node tools/arkusz.js` i `node tools/zabawy.js` rysują klatki scen i zabaw do `tools/out`.

Plan dalszych prac: [PLAN.md](PLAN.md). Licencja MIT. © 2026 CappySoft.pl

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyHop/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
