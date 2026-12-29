# Rooted – Installatiehandleiding

## Inhoudsopgave

1. [Inleiding](#inleiding)
2. [Screenshot](#screenshot)
3. [Benodigdheden](#benodigdheden)
4. [De applicatie draaien](#de-applicatie-draaien)
5. [Overige commando's](#overige-commandos)
6. [Testgebruikers](#testgebruikers)

## Inleiding

Rooted laat bezoekers kennismaken met systemisch werk. De website gaat over persoonlijke ontwikkeling, familierelaties en terugkerende gedragspatronen.

Met Rooted kun je:

- Artikelen zoeken, op thema filteren en lezen.
- Boeken, workshops en trainingen bekijken.
- Een account aanmaken, inloggen en uitloggen.
- Na het inloggen boeken bewaren als favoriet en weer verwijderen.
- Na het inloggen het tarievenoverzicht bekijken en downloaden als pdf.

## Screenshot

![Homepage van Rooted met de hoofdnavigatie, de introductie over systemisch werk en drie artikelen](screenshots/rooted-homepage.jpg)

## Benodigdheden

Je hebt [Node.js 24](https://nodejs.org/) met npm 11, een internetverbinding en een webbrowser nodig. Met npm installeer je de pakketten die Rooted gebruikt.

| Techniek | Waarvoor gebruikt Rooted deze? |
| --- | --- |
| HTML en CSS met Flexbox | De inhoud en vormgeving van de pagina's |
| JavaScript en React 18 | Interactieve onderdelen, zoals de zoekfunctie en de artikelkaarten |
| React Router 7 | Navigeren tussen pagina's |
| React Context | De inlogstatus en favorieten delen tussen pagina's |
| Axios | Gegevens ophalen en versturen |
| NOVI Dynamic API | Gebruikers, artikelen, boeken en favorieten opslaan en opvragen |
| Vite 8 | De website lokaal starten en een versie voor publicatie maken |

## De applicatie draaien

### 1. Open de projectmap

Pak het ZIP-bestand uit. Open een terminal in de map met `package.json`. In de terminal voer je de onderstaande commando's uit.

### 2. Installeer de pakketten

```shell
npm install
```

### 3. Controleer de bestanden

Plaats het meegeleverde bestand `.env.local` naast `package.json`. Het bevat het project-ID voor de NOVI Dynamic API. Je hoeft zelf geen sleutel aan te vragen.

Controleer of `rooted-tarieven.pdf` in de map `private` staat. Deze map staat naast `src`.

### 4. Start de website

```shell
npm run dev
```

Open in je browser het adres dat de terminal toont, meestal [http://localhost:5173](http://localhost:5173). Laat de terminal open. Je stopt de website met **Ctrl+C**.

**Probeer het uit.** Open **Blog**, zoek op `ouders` en open het artikel over zorgen voor je ouders. Klik op de link naar *Vonken van verlangen* om de boekbespreking te lezen.

## Overige commando's

| Commando | Wat doet het? |
| --- | --- |
| `npm run build` | Maakt een versie van de website in de map `dist`. |
| `npm run preview` | Laat je die versie na het bouwen in de browser bekijken. |

Gebruik `npm run dev` om alle functies te testen. De voorbeeldweergave via `preview` heeft geen verbinding met NOVI en kan de tarieven-pdf niet openen.

De [API-handleiding](api/LEESMIJ.md) beschrijft de extra commando's voor het controleren van de oefengegevens en toegangsrechten.

## Testgebruikers

Kies **Inloggen** en gebruik een van de twee lezers uit de [tabel met oefenaccounts](api/LEESMIJ.md#oefenaccounts).

Gebruik alleen fictieve gegevens. Via de algemene favorietenlijst van de NOVI-oefenomgeving kunnen ingelogde lezers ook de favorieten van andere lezers zien.

### Beeldbronnen

- [Twee kopjes koffie, shche_ team](https://unsplash.com/photos/two-cups-of-coffee-on-a-table-Z5Xq4egaTGo), Unsplash.
- [Telefoon en koffie op een houten tafel, Karolina Grabowska](https://www.pexels.com/photo/mobile-phone-apple-coffee-on-the-wooden-table-6455/), Pexels.
