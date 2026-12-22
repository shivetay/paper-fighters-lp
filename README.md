# Paper Square Fighters: strona gry

Landing page, polityka prywatności, regulamin, usuwanie konta i kontakt, po angielsku i po polsku.
Statyczny HTML bez zależności: `build.mjs` składa strony z `src/` do `dist/`.

| Strona | EN | PL |
|---|---|---|
| Strona główna | `/` | `/pl` |
| Polityka prywatności | `/privacy` | `/pl/privacy` |
| Regulamin | `/terms` | `/pl/terms` |
| Usuwanie konta | `/delete-account` | `/pl/delete-account` |
| Kontakt | `/contact` | `/pl/contact` |

## Dane wydawcy (`.env`, poza gitem)

| Nazwa | Wartość |
|---|---|
| `LEGAL_CONTROLLER_NAME` | wydawca gry i administrator danych |
| `LEGAL_CONTROLLER_ADDRESS` | adres korespondencyjny |
| `LEGAL_CONTACT_EMAIL` | e-mail kontaktowy |
| `ADMOB_PUBLISHER_ID` | `pub-…` z AdMob; dopiero z nią powstaje `/app-ads.txt` |

Bez trzech pierwszych build się nie uda. Wartości ze spacjami wpisuj w cudzysłowie.

## Wdrożenie

Strona stoi na VPS gry pod `https://paperfighters.com`. Z repo gry, w Git Bash:

```bash
PSF_VPS=root@adres deploy/deploy.sh site
```

Skrypt buduje to repo i podmienia pliki na serwerze. Nagłówki i adresy bez `.html` ustawia `deploy/caddy/Caddyfile`
w repo gry. Tę samą domenę wpisz jako stronę dewelopera w Google Play, bo tam AdMob szuka `app-ads.txt`.

## Podgląd lokalny

`npm run build`, potem dowolny serwer plików na `dist/`.

Gdy gra zaczyna zapisywać nowe dane albo wysyłać je do nowej usługi, popraw `src/legal.mjs` w obu językach
i datę `EFFECTIVE` w `build.mjs`.

Font Patrick Hand: licencja OFL w `src/static/fonts/OFL.txt`.
