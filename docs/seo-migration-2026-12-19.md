# Migracja adresów SEO/GEO — 19.12.2026

Źródło decyzji: `ECOTECH_Migracja_SEO_GEO.xlsx`, pierwszy arkusz, kolumny A–D,
3717 wpisów. Numery `row` w JSON odpowiadają numerom wierszy Excela.
Arkusz pozostał niezmieniony. Cztery wskazane niżej wyjątki wynikają z odpowiedzi
użytkownika „Pomiń je”. Zmiany są lokalne — bez publikacji na Netlify lub w Sanity.

## Zakres

| Decyzja | Wpisy | Implementacja |
| --- | ---: | --- |
| 200 — zachować | 1634 | Obecna treść projektu pod starymi URL-ami. 1530 aliasów produktów oraz `/o-firmie/` i `/produkty/`. Canonical produktów wskazuje stary adres. |
| 200 — odtworzyć | 312 | 310 statycznych kopii oryginalnego HTML, jeden zachowany katalog i jeden brak treści opisany niżej. |
| 301 — przekierować | 654 | 650 aktywnych reguł z dokładnym `Location` z kolumny D; cztery pominięte. |
| 410 — usunąć | 1117 | Rzeczywista odpowiedź HTTP 410, również dla HEAD; bez przekierowania i bez wpisu w sitemapie. |

Odtworzone strony mają 504 lokalne zasoby, w tym obrazy, style, skrypty i dokumenty.
Wersja angielska używa oddzielnych zasobów WordPressa z `/en/wp-content/`.
Kopie są udostępniane pod `/legacy-assets/`, aby stare adresy plików oznaczone 410
mogły być usunięte bez uszkodzenia odtwarzanych stron. Odpowiedzi CSS/JS cache
Autoptimize z końcówką `.php` zapisano jako statyczne `.css`/`.js`.

Dwie usługi oznaczone „zachować” były dostępne na Netlify, ale nie w lokalnych
plikach: `giecie-rur-stalowych-na-goraco` i `wynajem-rur-stalowych`. Ich treść
została skopiowana z wersji testowej do kolekcji usług. `pubDate` tych lokalnych
wpisów oznacza datę importu; nie jest potwierdzeniem pierwotnej daty publikacji.

## Wyjątki i zależności

- Wiersze **1948, 1950, 1955, 1959**: pominięte zgodnie z poleceniem użytkownika.
  Były to przekierowania na siebie: `/about-the-company/`, `/contact/`,
  `/en/old-polish-pn-standards-vs-new-european-en-standards-for-steel-pipes-how-to-choose-the-correct-equivalent/`
  oraz `/en/statut/`.
- Wiersz **49**, `/en/produkty/rozpory-rurowe-systemowe/`: oryginał zwraca 404.
  Brak kopii i wpisu w sitemapie; potrzebna treść lub inny adres źródłowy.
- Wiersz **306**, `/rury-stalowe`: wariant `/rury-stalowe/` jest oznaczony
  „zachować”. Oba warianty udostępniają obecny katalog, bez zastępowania go
  kopią WordPressa.
- Wiersz **1949**, `/contact`: zgodnie z kolumną D zwraca 301 do `/contact/`.
  Cel należy do pominiętych wpisów i zwraca 404. To jedyny niepoprawny cel
  wśród 26 unikalnych celów aktywnych przekierowań. Nie wybrano innego celu
  bez decyzji użytkownika.

## Implementacja i odświeżanie

- `src/data/seo-migration.json`: decyzje z arkusza.
- `src/data/seo-migration-exceptions.json`: jawne wyjątki.
- `src/lib/seo-migration.mjs` i `src/middleware.ts`: odpowiedzi HTTP i canonical.
- `src/data/legacy-pages/`: statyczne kopie treści, bez pobierania WordPressa w czasie żądania.
- `scripts/legacy-pages-integration.mjs`: rejestracja i prerenderowanie odtworzonych URL-i.
- `scripts/import-seo-migration.py <ścieżka.xlsx>`: ponowny odczyt arkusza.
- `node scripts/import-legacy-pages.mjs`: jawne odświeżanie kopii i zasobów;
  korzysta z lokalnego cache `tmp/legacy-pages`, jeżeli istnieje. Nie uruchamia się podczas buildu.

Formularze zachowują dawny wygląd, ale korzystają z istniejącego `/api/lead`.
Test przeglądarkowy przechwytuje tę prośbę i symuluje odpowiedź; nie wysyła
wiadomości i nie potwierdza zapisu w produkcyjnym CMS. Kopia HTML nie przenosi
zaplecza WordPressa/WooCommerce, kont klientów ani jego dynamicznego sortowania.

Porównanie z oryginałem potwierdziło wcześniejsze przewijanie poziome:
`/certyfikaty/` ma szerokość dokumentu 2528 px przy oknie 1440 px, a
`/en/contact/` 2378/1440 px oraz 720/390 px. Układ odziedziczono z oryginału;
nie wykonano przy tej migracji jego przeprojektowania. Poprawiono jedynie
nieaktywne skrypty odwołujące się do nieistniejących elementów.

## Kontrola

`npm run build`, następnie (przy uruchomionym lokalnym Astro dla stron SSR):

```powershell
$env:BASE_URL='http://127.0.0.1:4322'
npm run check:seo-migration
npm run check:markdown
```

Test migracji uruchamia faktyczny zbudowany middleware Netlify nad plikami
z `dist`; strony SSR sprawdza przez lokalny HTTP bez podążania za przekierowaniami.
Kontroluje wszystkie 3712 aktywnych wpisów: 1945 × 200, 650 × 301 i 1117 × 410.
Dodatkowo porównuje zawartość główną obu wersji 1530 adresów produktów,
canonical, wykluczenia z sitemapy i obecność lokalnych zasobów.

Wynik końcowy: build i powyższe testy przeszły. Test reprezentacji Markdown
objął 3435 wygenerowanych stron. Porównanie tekstu głównego wszystkich 310
kopii z pobranymi oryginałami nie wykazało różnic. Formularz angielski
sprawdzono przy szerokościach 1440 i 390 px, bez błędów JS i brakujących zasobów,
z symulowaną odpowiedzią `/api/lead`.

To weryfikacja lokalna. Po publikacji należy powtórzyć sprawdzenie HTTP na
docelowym hostingu, w tym 410 plików, canonical i działanie formularzy z CMS.
