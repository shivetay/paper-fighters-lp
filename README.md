# Paper Square Fighters: strona gry

Landing page, polityka prywatności, regulamin, usuwanie konta i kontakt, po angielsku i po polsku.
Statyczny HTML bez zależności: `build.mjs` składa strony z `src/` do `dist/`, a Vercel wdraża każdy push na `main`.

| Strona | EN | PL |
|---|---|---|
| Strona główna | `/` | `/pl` |
| Polityka prywatności | `/privacy` | `/pl/privacy` |
| Regulamin | `/terms` | `/pl/terms` |
| Usuwanie konta | `/delete-account` | `/pl/delete-account` |
| Kontakt | `/contact` | `/pl/contact` |

## Zmienne środowiskowe (Vercel → Settings → Environment Variables)

| Nazwa | Wartość |
|---|---|
| `LEGAL_CONTROLLER_NAME` | wydawca gry i administrator danych |
| `LEGAL_CONTROLLER_ADDRESS` | adres korespondencyjny |
| `LEGAL_CONTACT_EMAIL` | e-mail kontaktowy |
| `ADMOB_PUBLISHER_ID` | `pub-…` z AdMob; dopiero z nią powstaje `/app-ads.txt` |

Bez trzech pierwszych build na Vercelu się nie uda. Zmiana wartości wymaga nowego wdrożenia.

## Własna domena

Dodaj ją w Vercel → Settings → Domains i zrób redeploy: adresy kanoniczne biorą się z domeny produkcyjnej projektu.
Tę samą domenę wpisz jako stronę dewelopera w Google Play, bo tam AdMob szuka `app-ads.txt`.

## Podgląd lokalny

`node build.mjs`, potem dowolny serwer plików na `dist/`.

Gdy gra zaczyna zapisywać nowe dane albo wysyłać je do nowej usługi, popraw `src/legal.mjs` w obu językach
i datę `EFFECTIVE` w `build.mjs`.

Font Patrick Hand: licencja OFL w `src/static/fonts/OFL.txt`.
