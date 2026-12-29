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

Pak het ZIP-bestand uit. Je kunt de broncode ook downloaden van [GitHub](https://github.com/GerardB76/Rooted-frontend-eindopdracht). Open een terminal in de map met `package.json`. In de terminal voer je de onderstaande commando's uit.

### 2. Installeer de pakketten

```shell
npm install
```

### 3. Controleer de bestanden

Voor de volledige applicatie heb je twee bestanden nodig die apart bij de opdracht worden geleverd. Ze staan niet op GitHub.

- Plaats `.env` in dezelfde map als `package.json`. In dit bestand staat de sleutel voor de NOVI Dynamic API bij `NOVI_PROJECT_ID`. Je hoeft zelf geen sleutel aan te vragen.
- Plaats `rooted-tarieven.pdf` in de map `private`. Maak deze map zo nodig aan naast `src`.

Het bestand [rooted-startconfig.json](api/rooted-startconfig.json) bevat de oefengegevens en testgebruikers. Je hoeft het alleen te uploaden als het NOVI-project leeg is. Volg dan de [instructies voor het laden van de startgegevens](api/LEESMIJ.md#startgegevens-laden). Opnieuw laden kan bestaande gegevens overschrijven.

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

De [API-handleiding](api/LEESMIJ.md#extra-controles) beschrijft de extra commando's voor het controleren van de oefengegevens en toegangsrechten.

## Testgebruikers

Kies **Inloggen** en gebruik een van de twee oefenaccounts.

| Gebruiker | E-mailadres | Wachtwoord |
| --- | --- | --- |
| Lezer 1 | `lezer1@rooted.example` | `RootedOefenLezer1!` |
| Lezer 2 | `lezer2@rooted.example` | `RootedOefenLezer2!` |

Na het inloggen opent **Mijn account**. Beide lezers kunnen via het hartje in de Shop boeken bewaren en via **Bekijk tarieven** op de homepage de pdf openen. Na het vernieuwen van de pagina moet je opnieuw inloggen.

Gebruik alleen fictieve gegevens. Via de algemene favorietenlijst van de NOVI-oefenomgeving kunnen ingelogde lezers ook de favorieten van andere lezers zien.

### Beeldbronnen

- [Twee kopjes koffie, shche_ team](https://unsplash.com/photos/two-cups-of-coffee-on-a-table-Z5Xq4egaTGo), Unsplash.
- [Telefoon en koffie op een houten tafel, Karolina Grabowska](https://www.pexels.com/photo/mobile-phone-apple-coffee-on-the-wooden-table-6455/), Pexels.
