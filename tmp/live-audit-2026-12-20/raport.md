# Audyt wdro?enia EcoTech ? 20.12.2026

Sprawdzana witryna: https://ecotechnew.netlify.app/
?r?d?o: C:/Users/User/Downloads/ECOTECH_Migracja_SEO_GEO.xlsx, arkusz Migracja, A1:D3718.
Arkusz zawiera wy??cznie map? adres?w i decyzje 200/301/410; nie zawiera specyfikacji nowych tekst?w SEO. Nie zmieniano arkusza ani aplikacji.

## Wynik
Nie mo?na potwierdzi? pe?nego wdro?enia. Sprawdzono 3717 adres?w bez pod??ania za przekierowaniami: 1901 odpowiedzi zgodnych z regu?? HTTP i podstawow? kontrol? zawarto?ci, 2 potwierdzone rozbie?no?ci, 1814 odpowiedzi 403 wymagaj?cych ponownej weryfikacji. Nie nale?y traktowa? 403 z tego przebiegu jako 1814 potwierdzonych b??d?w aplikacji. Pojedyncze ponowne ??dania zwraca?y 200; nast?pnie wyst?pi?y timeouty po??czenia, tak?e dla strony /en/. Pr?ba wolniejszej weryfikacji zosta?a przerwana po powtarzaj?cych si? problemach sieciowych. Przyczyna 403 nie zosta?a ustalona.

| Decyzja | Wpisy | Zgodne HTTP | Rozbie?no?ci | Niepotwierdzone 403 |
|---|---:|---:|---:|---:|
| restore | 312 | 163 | 2 | 147 |
| keep | 1634 | 20 | 0 | 1614 |
| redirect | 654 | 601 | 0 | 53 |
| gone | 1117 | 1117 | 0 | 0 |

## Potwierdzone problemy
- Wiersz 6: /en ? 301 Location: /en/; wymagane 200. To dodatkowe przekierowanie normalizuj?ce ko?cowy uko?nik.
- Wiersz 49: /en/produkty/rozpory-rurowe-systemowe/ ? 404; wymagane 200 i odtworzenie tre?ci.
- Dodatkowy test: /contact ? 301 do https://ecotechgroup.pl/contact/ zgodnie z arkuszem; /contact/ na Netlify zwraca 404. Nie sprawdzono tutaj odpowiedzi celu na domenie produkcyjnej.
- Wiersze 1948, 1950, 1955, 1959 zawieraj? przekierowania na siebie. W lokalnym pliku wyj?tk?w s? pomini?te zgodnie z wcze?niejsz? decyzj? u?ytkownika. Nie raportowa? ich automatycznie jako regresji; wymagaj? osobnego rozliczenia wzgl?dem surowego arkusza.

## Tre?? i SEO
- Tre?? g??wna 163 pobranych stron odtwarzanych jest identyczna po normalizacji bia?ych znak?w z lokalnymi kopiami legacy. To por?wnanie do lokalnych kopii, nie nowy audyt historycznej strony ?r?d?owej.
- Wszystkie 183 pobrane odpowiedzi 200 mia?y tre?? main i tytu? bez oznak 404.
- 27 stron z tej pr?by zawiera noindex i nie ma linku canonical. S? to tagi obecne r?wnie? w lokalnych kopiach; arkusz nie okre?la ich oczekiwanych warto?ci. To uwaga SEO, nie dow?d niezgodno?ci z decyzj? HTTP 200.

- Wiersz 5: https://ecotechnew.netlify.app/do-pobrania/
- Wiersz 36: https://ecotechnew.netlify.app/en/privacy-policy/
- Wiersz 57: https://ecotechnew.netlify.app/en/rura-stalowa-dwudzielna-1220-x-9/
- Wiersz 59: https://ecotechnew.netlify.app/en/rura-stalowa-dwudzielna-159-x-45/
- Wiersz 60: https://ecotechnew.netlify.app/en/rura-stalowa-dwudzielna-273-x-142/
- Wiersz 61: https://ecotechnew.netlify.app/en/rura-stalowa-dwudzielna-4064-x-11/
- Wiersz 62: https://ecotechnew.netlify.app/en/rura-stalowa-dwudzielna-508-x-142/
- Wiersz 63: https://ecotechnew.netlify.app/en/rura-stalowa-dwudzielna-610-x-71/
- Wiersz 64: https://ecotechnew.netlify.app/en/rura-stalowa-dwudzielna-720-x-88/
- Wiersz 65: https://ecotechnew.netlify.app/en/rura-stalowa-dwudzielna-920-x-9/
- Wiersz 67: https://ecotechnew.netlify.app/en/rura-stalowa-uzywana-127-x-11/
- Wiersz 68: https://ecotechnew.netlify.app/en/rura-stalowa-uzywana-159-x-9/
- Wiersz 69: https://ecotechnew.netlify.app/en/rura-stalowa-uzywana-2445-x-8/
- Wiersz 71: https://ecotechnew.netlify.app/en/rura-stalowa-uzywana-457-x-10/
- Wiersz 74: https://ecotechnew.netlify.app/en/rura-stalowa-uzywana-920-x-20/
- Wiersz 95: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-1016-x-10-precyzyjna/
- Wiersz 97: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-1143-x-11-precyzyjna/
- Wiersz 98: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-1220-x-88-konstrukcyjna/
- Wiersz 100: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-127-x-5-konstrukcyjna/
- Wiersz 101: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-1339-x-9-precyzyjna/
- Wiersz 102: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-1420-x-10-precyzyjna/
- Wiersz 104: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-2191-x-16-konstrukcyjna/
- Wiersz 105: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-2191-x-8-precyzyjna/
- Wiersz 107: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-273-x-125-konstrukcyjna/
- Wiersz 108: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-273-x-63-precyzyjna/
- Wiersz 110: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-4064-x-10-konstrukcyjna/
- Wiersz 113: https://ecotechnew.netlify.app/en/rura-stalowa-ze-szwem-wzdluznym-508-x-125-konstrukcyjna/

## Ograniczenia i dowody
- Wyniki HTTP dotycz? hosta testowego Netlify. Nag??wki Location por?wnano literalnie z kolumn? D, kt?ra wskazuje ecotechgroup.pl.
- Nie potwierdzono kompletu cel?w przekierowa?, sitemap, zasob?w graficznych ani dzia?ania formularzy. Nie wysy?ano formularzy.
- Mapa lokalna by?a zgodna z wszystkimi 3717 wpisami ?r?d?owego XLSX. Zgodno?? konfiguracji nie dowodzi wdro?enia.
- Pe?na lista: adresy.csv. Surowe wyniki: results.json. HTML pobranych stron: pliki o nazwach odpowiadaj?cych numerom wierszy.
- P??niejsze pojedyncze kontrole wykaza?y 200 dla wierszy 500, 1000 i 1900 oraz 301 dla wiersza 2100; nie wliczono ich do statystyki pe?nego przebiegu, by zachowa? jedn? sp?jn? pr?b?.

Nast?pny krok: ponowi? ograniczony do niepotwierdzonych adres?w audyt po ustabilizowaniu dost?pu, nast?pnie sprawdzi? sitemap? i cele przekierowa?.