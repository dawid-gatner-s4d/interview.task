# Zadanie rekrutacyjne - Test Automation Engineer

To repozytorium to wycinek naszego frameworka testów automatycznych opartego o Cypress.
Zawiera kilka testów UI aplikacji e-commerce oraz jeden zestaw testów API.

## Struktura

```
cypress/
  e2e/TEST/            specy (Ecom - UI, Services - API)
  elements/pages/      Page Objecty (metody akcji i walidacji)
  elements/helpers/    funkcje pomocnicze
  fixtures/Ecom/       selektory (pliki *Const.js)
  fixtures/testData/   dane testowe
  fixtures/API/        endpointy API
  support/             globalna konfiguracja Cypress
cypress.config.js      konfiguracja uruchomienia
```

Konwencje, które stosujemy w zespole:

- Page Objecty są osobne dla każdej platformy, metody zaczynają się od `press*`, `select*`, `type*`, `validate*` itp.,
  logują swoje działanie przez `cy.log()` i zwracają `this` (łańcuchowanie wywołań).
- Selektory trzymamy w plikach `*Const.js`, dane w plikach `testData`, adresy endpointów w `fixtures/API`.
- Każdy test ma w nazwie identyfikator zgłoszenia w formacie `[S4D-XXXXX]`.
- Sekrety nie trafiają do repozytorium.

## Zadanie

Przejrzyj kod tak, jakbyś robił code review pull requesta od kolegi z zespołu.

1. Co jest zrobione dobrze? Które rozwiązania warto zachować i dlaczego?
2. Jakie problemy widzisz? Dla każdego powiedz:
   - gdzie jest (plik / metoda),
   - dlaczego to problem (np. niestabilność testów, fałszywie zielone testy, utrzymanie, bezpieczeństwo),
   - jak byś to poprawił.
3. Które z problemów naprawiłbyś w pierwszej kolejności?

Wszystkie testy w tej wersji przechodzą. To nie znaczy, że są poprawne.

## Uruchomienie (opcjonalnie)

```
npm install
npm run cy:open
```
