# Poprawki do raportu błędów witryny — 20.12.2026

Źródło: `C:/Users/User/Downloads/bledy_i_niescislosci_witryny.docx`.
Zmiany lokalne w projekcie. Bez publikacji na Netlify i bez zapisu w Sanity.
Numery poniżej odpowiadają punktom dokumentu.

| Punkty | Wynik |
| --- | --- |
| 1 | Poprawiono `Sp. zo.o.` na `Sp. z o.o.` w wynajmie. Wariantów nazwy spółki nie ujednolicono bez potwierdzenia nazwy rejestrowej. |
| 2–4 | Do potwierdzenia: początek działalności i okres doświadczenia, znaczenie stanów magazynowych, funkcja autora w dacie publikacji. |
| 5 | Czas czytania wynika z liczby słów właściwego tekstu artykułu: 200 słów/min, zaokrąglenie w górę, minimum 1 min. Pomijane są skrypty i style; nie liczy się nawigacja ani spis treści. |
| 6–7 | Poprawiono składnię strony głównej, interpunkcję, odmianę EcoTechu i zapis hydroinżynieryjnej na stronie O nas (również pod aliasem O firmie). |
| 8 | Instrukcja kalkulatora rozróżnia milimetry, metry i sztuki. |
| 9 | Uporządkowano tabelę: 1016 przed 1020 mm. Wartość 219,0 mm pozostała do porównania z dokumentacją; nie zastąpiono jej automatycznie 219,1 mm. |
| 10–11 | Bez zmian wartości: pełny symbol 355MH i normy przypisane rurom bezszwowym wymagają dokumentacji materiałowej. |
| 12 | W sześciu kartach przeniesiono PN-EN 10204 z pola Norma do Dokumentacja odbiorowa oraz poprawiono krótkie opisy. Norma znika z filtra Norma na katalogu głównym. Typ dokumentu pozostaje do potwierdzenia dla partii. Dane strukturalne pobierają ten sam podział. |
| 13–17 | Bez zmian grubości ścianek. Sprzeczność nazwy z polem technicznym nie wskazuje, która wartość jest prawidłowa. |
| 18 | DN/rozmiar nominalny i średnica zewnętrzna wymagają potwierdzenia dla kart; nie wyprowadzano rzeczywistych wymiarów z nazw. |
| 19–22 | Do potwierdzenia zakresy produkcji, izolowania i dystrybucji oraz budowa oferowanych rur dwudzielnych. |
| 23 | Rozróżniono materiały od rodzajów stali w produkcji kołnierzy oraz w odtworzonej stronie `/kolnierze-rurowe/`. |
| 24 | Poprawiono rozróżnienie przyczółków i filarów. Uszkodzoną deklarację braku ograniczeń zastąpiono informacją o indywidualnym ustalaniu wymiarów przy ofercie. |
| 25 | Poprawiono zdania o kominach i zapis jednostek, zachowując istniejące wartości 219–1620 i 3200 mm. Zmiana językowa nie potwierdza zakresu technologicznego. |
| 26 | Teowniki zmieniono na dwuteowniki. Maksymalne wielkości HEA/IPE pozostały bez zmian i wymagają potwierdzenia. |
| 27 | Rozdzielono C50 od nazwy normy, poprawiono odmianę listy i symbole °C. Usunięto urwany punkt o rezystancji, bez dopisywania nieznanej wartości lub obietnicy. Zakresy temperatur i właściwy opis rezystancji wymagają potwierdzenia. |
| 28–31 | Poprawiono wskazane błędy laminowania, skupu, artykułu ISO i zdublowanego zdania o cenach. |
| 32 | Usunięto nieudokumentowaną cenę 80 gr/kg oraz powiązany przedział 70 gr–1 zł. Zastąpiono je wskazaniem danych potrzebnych do porównywania cen. |
| 33–34 | Poprawiono formę „znajdą Państwo” i łączny zapis „hydroinżynieryjnym”, również w tytule. |
| 35 | Artykuł DN/NPS jest już odtworzony. Potwierdzono lokalnie HTTP 200; zachowano właściwy odnośnik. |
| 36 | Link w spawaniu rurociągów prowadzi bezpośrednio do `/produkty/kolnierze-rurowe/`. |
| 37–38 | Trzy strony norm i sześć kategorii zastosowań zostały już odtworzone przez migrację. Potwierdzono lokalnie HTTP 200; nie usuwano działających, właściwych odnośników. |
| 39 | Obie kategorie mają już po artykule w aktualnym projekcie; potwierdzono ich obecność na stronach. Dodano warunek, aby ewentualna pusta kategoria nie była prezentowana w nawigacji kategorii. |

## Weryfikacja

- `npm run build` i `git diff --check` zakończone powodzeniem. Build uruchomiono ponownie po wyłączeniu serwera developerskiego, aby uniknąć kolizji ich katalogu roboczego Netlify.
- 65 lokalnych kontroli HTTP i wyrenderowanego HTML zakończonych powodzeniem: poprawione teksty, sześć kart i ich dane strukturalne, filtr norm, kolejność tabeli, strony kategorii oraz odtworzone cele odnośników.
- Sprawdzono czas czytania 28 artykułów korzystających ze wspólnego szablonu: wyniki 1, 2, 3, 4, 5 i 10 minut. Dwa pozostałe artykuły są kopiami legacy i nie używają tej etykiety.
- Nie wysyłano formularzy i nie sprawdzano rzeczywistych danych handlowych ani atestów.
- Zmiany treści dotyczą lokalnego źródła Markdown i wskazanej kopii HTML. Jeżeli hosting korzysta z `CONTENT_SOURCE=sanity`, treści wymagają osobnego przeniesienia do CMS; nie wykonano takiej operacji.

## Dane potrzebne do zakończenia pozostałych punktów

Pełna nazwa rejestrowa spółki; rok rozpoczęcia działalności; uzgodniony komunikat o zapasie magazynowym; funkcja autora; dokumentacja gatunków, norm, grubości i średnic rur; zakresy produkcji i izolowania; konstrukcja rur dwudzielnych; maksymalne profile HEA/IPE; zakresy temperatur i specyfikacja rezystancji izolacji.

## Uzupełnienie lokalne — 23.12.2026

- W laminowaniu poprawiono również trzy pominięte wystąpienia „żywiczno szklanego” na „żywiczno-szklanego” i literówkę „łaściwościom” na „właściwościom”.
- W spawaniu poprawiono zdanie na „długość odcinków rur, aby sprostać wymogom danej inwestycji”.
- W artykule o sposobach łączenia rur poprawiono drugi opis materiałów kołnierzy: polipropylen nie jest już zaliczany do metali, a dobór dotyczy materiału, nie wyłącznie rodzaju stali.
- Poprawki dotyczące dwuteowników, skupu i usunięcia ceny 80 groszy były już obecne w lokalnych plikach. Kontrola strony testowej wykazała, że nie wszystkie lokalne poprawki są tam widoczne.
- Pozostawiono bez zmian niepotwierdzone grubości ścianek i pozostałe dane techniczne wymienione powyżej.
- Zgodnie z dyspozycją użytkownika zmiany pozostają lokalne. Nie zmieniano Sanity ani nie publikowano strony. Przy `CONTENT_SOURCE=sanity` przed przyszłą publikacją trzeba przenieść poprawki do odpowiednich dokumentów CMS, a następnie przebudować stronę; sam deploy lokalnych plików Markdown nie aktualizuje CMS.
- Weryfikacja po uzupełnieniu: `npm run build` i `git diff --check` zakończyły się powodzeniem. Sześć lokalnych stron zwróciło HTTP 200; przeszło 21 kontroli obecności poprawionych i braku starych sformułowań oraz kontrola bezpośredniego linku do kołnierzy w wyrenderowanym HTML. Nie wykonywano kontroli wizualnej w przeglądarce.
