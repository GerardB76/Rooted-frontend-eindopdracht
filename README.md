# Frontend-eindopdracht over systemisch werk

Rooted is een webapplicatie in ontwikkeling over systemisch werk. De homepage introduceert het aanbod. Op Blog kunnen bezoekers vier artikelen lezen.

## Inhoud

- [Projectidee](#projectidee)
- [Wegwijzer](#wegwijzer)
- [Installatiehandleiding in voorbereiding](#installatiehandleiding-in-voorbereiding)

## Projectidee

De vier uitgewerkte kernfunctionaliteiten zijn registratie/inloggen, blogs vinden en lezen, boeken bekijken en favoriete boeken beheren. Tarieven downloaden blijft een aanvullende functie. De basis gebruikt JavaScript, React en Vite met eigen CSS. React Router regelt Home, Blog en Shop, met een eigen webadres voor elk artikel en boek. De lokale ontwikkelversie haalt boeken op en controleert inloggegevens bij NOVI via Axios. Na succesvolle inlog opent Mijn account en deelt React Context de inlogstatus met het hoofdmenu. Registreren gebruikt lokale invoercontrole.

## Wegwijzer

- Begin bij [WERKDOCUMENT.md](WERKDOCUMENT.md) voor de mapindeling, voortgang en open vragen.
- Bekijk [docs/projecteisen.md](docs/projecteisen.md) voor de opleidingseisen.
- Bekijk [docs/projectplan.md](docs/projectplan.md) voor de voorgestelde stappen.
- Bekijk [docs/sessielogboek.md](docs/sessielogboek.md) om terug te lezen wat we per sessie hebben gedaan.
- Onze samenwerkingsafspraken staan in [AGENTS.md](AGENTS.md).
- De eerste API-configuratie en uploaduitleg staan in [api/LEESMIJ.md](api/LEESMIJ.md).
- Ontvangen API-testresultaten en open controles staan in [docs/api-controles.md](docs/api-controles.md).
- De werkwijze voor Git staat in [docs/versiebeheer.md](docs/versiebeheer.md).

## Installatiehandleiding in voorbereiding

Gecontroleerde omgeving: Node.js 24.22.3 en npm 11.19.1 op Windows x64. Het project gebruikt React/React DOM 18.3.1, React Router DOM 7.18.7, Vite 8.3.8 en de React-plugin 6.3.0.

Open deze projectmap in WebStorm. Open onderaan de terminal en installeer de packages bij de eerste start:

```shell
npm install
```

Start daarna de lokale ontwikkelserver:

```shell
npm run dev
```

Open het lokale adres dat de terminal toont. Stop de server met Ctrl+C.

### NOVI gebruiken in de ontwikkelversie

1. Maak een kopie van `.env.example` met de naam `.env.local` als dat bestand nog ontbreekt. Vul achter `NOVI_PROJECT_ID=` jouw NOVI-project-ID in. Git houdt `.env.local` lokaal.
2. Laat NOVI de drie gekozen boeken in `api/rooted-startconfig.json` gebruiken. Werk de drie records van de bestaande `books`-collectie bij via Swagger, of gebruik het bestand om je oefenproject opnieuw te vullen wanneer dat leeg is. Zie de [API-uitleg](api/LEESMIJ.md).
3. Herstart `npm run dev` na het invullen van het project-ID en open **Shop**. De lokale ontwikkelserver geeft het boekverzoek door aan NOVI en voegt het project-ID toe. De site kan ook starten met de opgeslagen boekinformatie zolang de koppeling nog niet is ingevuld.

Met dezelfde NOVI-instelling kun je het [oefenaccount Lezer 1](api/LEESMIJ.md#oefenaccounts) uitproberen op **Inloggen**. Kies **Inloggen** nadat je de twee velden hebt ingevuld. Na een geslaagde inlog opent **Mijn account**. Je blijft ingelogd tijdens het navigeren binnen Rooted. Bij verversen van de pagina of na een uur log je opnieuw in.

Bij de eerste installatie trad hier een certificaatfout op. Met de vertrouwde Windows-certificaten lukte de installatie wel. Krijg je dezelfde fout, probeer dan met Node 24 in PowerShell:

```powershell
$env:NODE_USE_SYSTEM_CA = '1'
npm install
```

Deze instelling geldt voor deze terminal en gebruikt de vertrouwde systeemcertificaten; schakel de certificaatcontrole niet uit.

Overige commando's:

- `npm run build`: maakt de bouwversie in `dist`.
- `npm run preview`: toont die bouwversie lokaal, nadat je de build hebt gemaakt.

`index.html` bevat de plek voor de app. `src/main.jsx` koppelt React daaraan en toont `src/App.jsx`. De algemene opmaak staat in `src/index.css`. Onderdelen van de homepage hebben een eigen CSS-bestand.

De definitieve installatiehandleiding krijgt later onder andere een screenshot, API-configuratie en testgebruikers. Deze voorlopige README voldoet nog niet aan alle inlevereisen.

## Foto's op de homepage

- [Twee kopjes koffie, shche_ team](https://unsplash.com/photos/two-cups-of-coffee-on-a-table-Z5Xq4egaTGo), Unsplash.
- [Telefoon en koffie op een houten tafel, Karolina Grabowska](https://www.pexels.com/photo/mobile-phone-apple-coffee-on-the-wooden-table-6455/), Pexels.
