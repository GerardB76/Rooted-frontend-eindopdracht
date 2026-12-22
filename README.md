# Frontend-eindopdracht over systemisch werk

Rooted is een webapplicatie in ontwikkeling over systemisch werk. De homepage introduceert het aanbod. Op Blog kunnen bezoekers vier artikelen lezen.

## Inhoud

- [Projectidee](#projectidee)
- [Wegwijzer](#wegwijzer)
- [Installatiehandleiding in voorbereiding](#installatiehandleiding-in-voorbereiding)

## Projectidee

De vier kernfunctionaliteiten zijn registratie/inloggen, blogs vinden en lezen, boeken bekijken en favoriete boeken beheren. Tarieven downloaden blijft een aanvullende functie. De basis gebruikt JavaScript, React en Vite met eigen CSS. React Router regelt Home, Blog en Shop, met een eigen webadres voor elk artikel en boek. De lokale ontwikkelversie vraagt boeken, artikelen, workshops, citaten en na inloggen tariefinformatie op. Registratie, inloggen en favorieten verlopen via NOVI met Axios. Na gewone inlog opent Mijn account en deelt React Context de inlogstatus met het hoofdmenu.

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

### Een oefenaccount aanmaken

1. Start met `npm run dev` en een ingesteld NOVI-project. Kies **Inloggen → Maak een account aan**.
2. Gebruik een nieuw fictief adres op het domein `rooted.example`. Vul twee keer hetzelfde unieke oefenwachtwoord in. Gebruik geen persoonlijke gegevens. De oefenomgeving kan worden gereset.
3. Kies **Account aanmaken**. Rooted vraagt NOVI een lezer aan te maken en logt daarna automatisch in. Je ziet Mijn account, het gekozen boek of de tarievenpagina, afhankelijk van je vertrekpunt.
4. Kies **Uitloggen** en log met dezelfde gegevens weer in. Bij een onderbroken registratie probeer je eerst in te loggen. NOVI gaf bij een herhaald verzoek met dezelfde gegevens opnieuw een succesantwoord.

De lokale tests met nagebootste registratieantwoorden draaien met `node --test tests/register.test.js`. Ze maken geen accounts aan.

### Favorieten uitproberen met oefengegevens

**Gebruik alleen fictieve gegevens.** Rooted toont de boeken van de ingelogde lezer. Via de algemene NOVI-lijst kunnen andere ingelogde lezers ook jouw favorieten zien. De oefendatabase kan worden gereset.

1. Start met `npm run dev` en het ingestelde NOVI-project. Klik uitgelogd op het hartje bij een boek in de Shop.
2. Log in met een oefenaccount. Je komt terug bij het boek. Klik op een leeg hartje en wacht op de bevestiging.
3. Open **Mijn account**. Controleer de titel, vernieuw de pagina en log weer in met hetzelfde account. Het boek hoort nog in de lijst te staan.
4. Open het boek via de titel en klik op het gevulde hartje, of kies **Verwijderen** in Mijn account. Controleer of het boek uit de lijst verdwijnt.

Test de favorieten zonder de database te wijzigen met `node --test tests/favorites.test.js`. Deze tests gebruiken nagebootste antwoorden.

Met `npm run check:favorites` controleer je de leesrechten bij NOVI vanuit de projectmap. Gebruik de startconfiguratie met de twee fictieve lezers en hun startboeken. De controle logt beide lezers in en vergelijkt per lezer drie lijsten. Er worden geen favorieten gewijzigd. Bij een afwijking verschijnt ‘controleren’ en eindigt de opdracht met code 1. De website gebruikt de werkende route met het eigen gebruikersnummer. De controle onderzoekt ook de twee andere routes, die op 21 december 2026 afwijkende resultaten gaven. Zie [API-controles](docs/api-controles.md).

### Workshops controleren

Open de Shop met `npm run dev` en een ingesteld project-ID. In de netwerkweergave van de browser zie je `GET /novi/api/workshops`. Vite geeft dat door aan `/api/workshops`. Een bezoeker hoeft hiervoor niet in te loggen. Vergelijk bij status 200 de drie omschrijvingen met de collectie workshops in `api/rooted-startconfig.json`. De foto's en het type blijven lokaal. De Shop meldt het als de oude voorbeeldteksten of ontbrekende gegevens worden vervangen door lokale teksten. Het aanpassen van het lokale startbestand wijzigt bestaande NOVI-gegevens niet.

### Openbare NOVI-gegevens vergelijken

Voer `npm run check:novi` uit in een terminal in de projectmap met de bestaande .env.local. De website hoeft hiervoor niet te draaien. Deze controle leest alleen boeken, workshops, citaten en blogs en vergelijkt ze op nummer met het lokale startbestand. Het lokale bestand bevat vier volledige artikelen en negen gekozen citaten. Na de upload op 15 december 2026 kwamen alle 19 openbare items overeen. De extra regel bij citaten vergelijkt met de homepage. ENOTFOUND betekent dat de computer het serveradres niet kon vinden. Er is dan geen inhoudelijke vergelijking gemaakt.

### Citaten op Home controleren

Start met `npm run dev` en het ingestelde project-ID. Open in Chrome via F12 de tab Network, kies Fetch/XHR en vernieuw Home. Controleer de aanvraag `/novi/api/quotes` op status 200 en negen citaten onder Response. Controleer ook dat de laadmelding verdwijnt zonder waarschuwing. Bij ontbrekende of onbruikbare gegevens gebruikt de carrousel de lokale versie van het betreffende citaat. Bij een netwerkfout blijven alle lokale citaten beschikbaar. De productieversie gebruikt voorlopig de lokale lijst.

### Artikelen, boeken en tarieven controleren

De NOVI-doorgifte werkt tijdens `npm run dev` met een ingesteld project-ID. De productieversie gebruikt lokale inhoud en heeft nog geen eigen doorgifte voor inloggen of afgeschermde documenten.

- Open Home en kies Alle artikelen. Beide pagina’s delen de lijst van `GET /api/blogs`. Zoek met Enter op een deel van de titel of introductie. Een themakeuze wist de zoekopdracht. Met vier artikelen is de knop voor meer resultaten verborgen.
- Open een artikel. Rooted gebruikt `GET /api/blogs/{id}` voor de volledige tekst. De artikeladressen en afbeeldingen blijven lokaal gekoppeld via de slug. De pagina ondersteunt de opmaak van de vier huidige artikelen.
- Ga vanuit een artikel naar het boek of open een boekadres rechtstreeks. Rooted vraagt één boek op via `GET /api/books/{id}`. Na doorklikken vanuit een volledig geladen Shop kan Rooted de lijst hergebruiken. NOVI levert titel, auteur, introductie, prijs en uitgavejaar. De uitgebreide bespreking, omslag, ISBN en overige uitgeversgegevens blijven lokaal.
- Kies **Bekijk tarieven** op Home of volg de tarievenlink in **Mijn account**. Na inloggen opent `/tarieven`. Kies **Bekijk pdf in nieuw tabblad** of **Download pdf**.

Gebruik `npm run check:routes` in een aparte terminal om de vier artikel- en drie boekdetails met de startgegevens te vergelijken. De controle verwacht een weigering voor documenten zonder inlog. Daarna logt hij eenmalig in met het fictieve account Lezer 1 uit het startbestand om de documentinformatie te lezen. Het commando wijzigt geen records en toont geen inloggegevens. Het stopt bij een verbindingsfout. Gebruik `npm run check:novi` voor de vier openbare lijsten.

### Tarieven-pdf installeren en testen

1. Gebruik het NOVI-project uit de installatie hierboven. Het eerste record van `documents` moet een pdf zijn met `onlyForCustomers: true`. Het bestaande startbestand voldoet. De voorbeeldtitel bij NOVI is nog een oude aanduiding.
2. Plaats de apart meegeleverde pdf in de map `private` naast `src`, met de naam `rooted-tarieven.pdf`. Deze map blijft buiten Git. Zonder bestand toont de pagina na inloggen een melding.
3. Start `npm run dev`. De servercode in `server/ratesPdf.js` draait mee met Vite. Hiervoor is geen tweede installatie nodig. De statische bouwversie biedt deze download niet.
4. Open uitgelogd `/tarieven` en log in met een oefenaccount. Controleer de twee knoppen en de link vanuit Mijn account. Na verversen is opnieuw inloggen nodig.
5. Open rechtstreeks `/api/tarieven.pdf` in de adresbalk. Zonder inlogbewijs in de aanvraag verwacht je een weigering (401). Ook `/private/rooted-tarieven.pdf` mag het bestand niet tonen. Voer `node --test tests/rates.test.js` uit voor lokale controles met nagebootste NOVI-antwoorden.

De pagina stuurt het inlogbewijs mee naar de lokale server. Die vraagt NOVI om de documentenlijst en leest de pdf alleen na toestemming voor het juiste document. De bedragen zijn de openbare voorbeeldtarieven uit de FAQ. De download is afgeschermd. Een al opgeslagen kopie blijft op het apparaat van de lezer.
