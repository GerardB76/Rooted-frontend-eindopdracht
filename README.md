# Rooted | Frontend-eindopdracht NOVI

Rooted helpt bezoekers kennismaken met systemisch werk. Een lezer kan bijvoorbeeld op de blog zoeken naar een artikel over familie, doorklikken naar het bijbehorende boek en dat na inloggen bewaren.

## Inhoud

- [Functionaliteiten](#functionaliteiten)
- [Installatie](#installatie)
- [Testgebruikers](#testgebruikers)
- [De applicatie uitproberen](#de-applicatie-uitproberen)
- [Techniek en projectstructuur](#techniek-en-projectstructuur)
- [Overige commando's](#overige-commandos)
- [Problemen oplossen](#problemen-oplossen)
- [Beeldbronnen](#beeldbronnen)

## Functionaliteiten

- **Account** — Registreren, inloggen en uitloggen via de NOVI Dynamic API.
- **Blog** — Artikelen zoeken op titel of introductie, op thema filteren en lezen.
- **Shop** — Boeken bekijken met omslag, auteur, prijs en een uitgebreide bespreking.
- **Favorieten** — Boeken bewaren en verwijderen via het hartje of Mijn account.

Ingelogde lezers kunnen ook een tarievenoverzicht als pdf openen en downloaden. De shop biedt geen betaalfunctie.

## Installatie

Gebruik Node.js 24 met npm 11. Open de map met `package.json` in WebStorm en start een terminal in die map.

1. Installeer de pakketten met de versies uit `package-lock.json`.

   ```shell
   npm ci
   ```

2. **Stel NOVI in.** Gebruik voor de beoordeling de apart verstrekte `.env.local` in de hoofdmap. Heb je een eigen oefenproject, kopieer dan `.env.example` naar `.env.local` en vul achter `NOVI_PROJECT_ID=` het project-ID in. Houd dit bestand buiten Git.
3. **Controleer de oefendata.** Gebruik `npm run check:novi`. Bij een gevuld Rooted-project verwacht je vier artikelen, drie boeken, negen citaten en drie workshops. Volg bij een leeg project de [instructies voor de NOVI-startconfiguratie](api/LEESMIJ.md#startgegevens-laden). Opnieuw uploaden kan bestaande gegevens vervangen.
4. **Voor de tarievenfunctie** plaats je de apart verstrekte pdf als `private/rooted-tarieven.pdf`. De map `private` staat naast `src`. De openbare repository bevat dit bestand niet.
5. Start de ontwikkelserver.

   ```shell
   npm run dev
   ```

6. Open het adres uit de terminal, doorgaans [http://localhost:5173](http://localhost:5173). Laat de terminal open tijdens het testen. Stop met **Ctrl+C**.

Zonder NOVI-instellingen toont Rooted lokale voorbeeldinhoud. Voor accounts, favorieten en de tarieven-pdf zijn de NOVI-koppeling en de ontwikkelserver nodig.

## Testgebruikers

Gebruik de twee fictieve lezers uit de [tabel met oefenaccounts](api/LEESMIJ.md#oefenaccounts). Begin met **Lezer 1**. Na inloggen vanuit het menu opent **Mijn account**. Bij verversen van de pagina of na een uur moet je opnieuw inloggen.

**Gebruik alleen fictieve gegevens.** De website toont iedere lezer zijn eigen boeken. Via de algemene NOVI-lijst kunnen ingelogde lezers ook de favorieten van andere lezers zien. De oefendatabase kan worden gereset.

## De applicatie uitproberen

### Blog en boek

Kies **Blog**, zoek op `ouders` en open het artikel over zorgen voor je ouders. Volg de boeklink naar *Vonken van verlangen*. Onder **Verder lezen op Rooted** vind je de teruglink. Op het blogoverzicht wist een themakeuze de vorige zoekopdracht.

### Favorieten

1. Klik uitgelogd op een hartje in de Shop. Log in als Lezer 1. Je komt terug bij het boek.
2. Klik op een leeg hartje en wacht op de bevestiging. Open **Mijn account** en controleer de titel.
3. Log uit en opnieuw in met dezelfde lezer. Controleer of het boek er nog staat en verwijder het toegevoegde boek.

### Registratie

Kies **Inloggen** en daarna **Maak een account aan**. Gebruik een nieuw fictief adres op het domein `rooted.example` en een uniek oefenwachtwoord. Na registratie probeert Rooted automatisch in te loggen. Als de verbinding wegvalt, probeer dan eerst met dezelfde gegevens in te loggen voordat je de registratie herhaalt.

### Tarieven

Kies op Home **Bekijk tarieven** en log in. Probeer **Bekijk pdf in nieuw tabblad** en **Download pdf**. Dezelfde pagina is bereikbaar via **Mijn account**. Zonder lokaal bestand verschijnt een melding. De server controleert via NOVI of de lezer toegang heeft voordat hij de pdf terugstuurt.

## Techniek en projectstructuur

De applicatie gebruikt JavaScript, React 18, React Router 7 en zelfgeschreven CSS met Flexbox. React Context deelt de inlogstatus en favorieten. Axios verzorgt de netwerkverzoeken. Vite 8 start de ontwikkelserver en maakt de bouwversie.

| Onderdeel | Inhoud |
| --- | --- |
| [src](src/) | `main.jsx` start React. `App.jsx` koppelt webadressen aan pagina's. |
| [api](api/) | [Startgegevens](api/rooted-startconfig.json), rollen en [API-instructies](api/LEESMIJ.md). |
| [server](server/) | De toegangscontrole voor de tarieven-pdf. |
| [vite.config.js](vite.config.js) | Koppeling tussen de lokale ontwikkelserver en NOVI. |
| [scripts](scripts/) | Controles met de NOVI-oefenomgeving. |
| [tests](tests/) | Lokale tests met nagebootste antwoorden. |

## Overige commando's

Voer deze uit vanuit de hoofdmap. De drie NOVI-controles gebruiken `.env.local` en wijzigen geen records.

| Commando | Resultaat |
| --- | --- |
| `node --test tests/*.test.js` | Test registratie, favorieten en de tarievenroute zonder NOVI te benaderen. |
| `npm run check:novi` | Vergelijkt vier openbare collecties met het startbestand. |
| `npm run check:routes` | Controleert artikel- en boekdetails en documentrechten zonder en met inlog. |
| `npm run check:favorites` | Vergelijkt de leesrechten van twee oefenlezers. De bekende afwijking kan afsluitcode 1 opleveren. |
| `npm run build` | Maakt de statische versie in `dist`. |
| `npm run preview` | Toont de statische versie na het bouwen. De lokale NOVI-doorgifte en de pdf-route zijn hierin uitgeschakeld. |

## Problemen oplossen

- **Lokale inhoud in plaats van NOVI-gegevens** — Controleer de naam en locatie van `.env.local` en herstart `npm run dev`. Bij `ENOTFOUND` kon de computer het serveradres niet vinden.
- **Certificaatfout bij installatie op Windows** — Laat Node 24 de vertrouwde systeemcertificaten gebruiken. Voer in dezelfde PowerShell-terminal het volgende uit.

  ```powershell
  $env:NODE_USE_SYSTEM_CA = '1'
  npm ci
  ```

## Beeldbronnen

- [Twee kopjes koffie, shche_ team](https://unsplash.com/photos/two-cups-of-coffee-on-a-table-Z5Xq4egaTGo), Unsplash.
- [Telefoon en koffie op een houten tafel, Karolina Grabowska](https://www.pexels.com/photo/mobile-phone-apple-coffee-on-the-wooden-table-6455/), Pexels.
