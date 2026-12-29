# Rooted | NOVI Dynamic API

[Terug naar de installatiehandleiding](../README.md#de-applicatie-draaien)

Het bestand [rooted-startconfig.json](rooted-startconfig.json) beschrijft de collecties en toegangsrechten (`collections`), de oefenaccounts (`users`) en de begininhoud (`data`). De docent ontvangt het project-ID in `.env` naast `package.json`. Tijdens het ontwikkelen kun je ook `.env.local` gebruiken. Gebruik één van beide bestanden.

## Extra controles

Voer deze commando's na installatie uit in de map met `package.json`. Ze wijzigen geen gegevens.

| Commando | Wat controleer je? |
| --- | --- |
| `npm run check:novi` | Komen de artikelen, boeken, citaten en workshops overeen met het startbestand? |
| `npm run check:routes` | Kun je de artikelen en boeken ophalen en is de documentinformatie alleen na inloggen beschikbaar? |
| `npm run check:favorites` | Welke favorieten kunnen beide oefenlezers zien? Zie de [bekende beperking](#favorieten). |

## Startgegevens laden

**Controleer eerst of het project al gevuld is.** Voer na installatie `npm run check:novi` uit in de hoofdmap. Komen de vier lijsten overeen, dan is opnieuw uploaden overbodig. Een verbindingsfout zegt niets over de inhoud van het project.

1. Open voor een leeg oefenproject de [NOVI-omgeving](https://novi-backend-api-wgsgz.ondigitalocean.app/) en vul het bijbehorende project-ID in.
2. Selecteer `api/rooted-startconfig.json` en upload het bestand. Doe dit alleen als bestaande gegevens vervangen mogen worden.
3. Controleer het resultaat met `npm run check:novi`. Open eventueel Swagger UI, de testpagina van NOVI, om afzonderlijke aanvragen te bekijken.
4. Controleer met `npm run check:routes` de vier artikelen, drie boeken en toegang tot de documentinformatie. Deze controle gebruikt het account van Lezer 1.

## Oefenaccounts

Gebruik voor de website Lezer 1 of Lezer 2. Het beheerdersaccount is uitsluitend bedoeld voor beheer van de oefendata. De adressen en wachtwoorden zijn fictief.

| Rol | E-mailadres | Oefenwachtwoord |
| --- | --- | --- |
| Beheerder | `beheer@rooted.example` | `RootedOefenBeheer1!` |
| Lezer 1 | `lezer1@rooted.example` | `RootedOefenLezer1!` |
| Lezer 2 | `lezer2@rooted.example` | `RootedOefenLezer2!` |

## Collecties en toegang

| Collectie | Begininhoud | Gebruik |
| --- | --- | --- |
| `blogs` | Vier artikelen | Het veld `slug` verbindt de tekst met het webadres en de lokale foto. |
| `books` | Drie boeken | NOVI levert onder meer titel, auteur, prijs en uitgavejaar. De omslagen en uitgebreide beschrijvingen staan lokaal. |
| `quotes` | Negen citaten | De homepage gebruikt de volgorde, bron en eventuele vertaalvermelding. |
| `workshops` | Drie voorbeelden | De Shop toont het aanbod met lokale foto's. |
| `favorites` | Eén boek per oefenlezer | Een favoriet verbindt `userId` met `bookId`. |
| `documents` | Eén documentbeschrijving | De lokale server levert de tarieven-pdf na een toegangscontrole. |

De eerste vier collecties zijn openbaar leesbaar. Alleen beheerders kunnen die inhoud aanpassen. De inlog en registratie gebruiken de gebruikersfuncties van NOVI.

### Favorieten

De website haalt via `GET /api/users/{id}/favorites` de lijst op van de ingelogde lezer. Toevoegen gebeurt via `POST /api/favorites` en verwijderen via `DELETE /api/favorites/{id}`. Bij verwijderen verwijst het nummer naar de favoriet.

**Bekende beperking** — De algemene route `GET /api/favorites` gaf ingelogde oefenlezers ook inzage in elkaars favorieten. Gebruik alleen fictieve gegevens. Met `npm run check:favorites` vergelijk je drie leesroutes voor beide lezers. Bij afwijkingen toont het script ‘controleren’. Het verandert geen favorieten.

### Tarieven

De browser stuurt het inlogbewijs naar `GET /api/tarieven.pdf` op de lokale ontwikkelserver. Die vraagt bij NOVI de lijst `GET /api/documents` op. Alleen bij toegang tot document 1 met type `pdf` en `onlyForCustomers: true` leest de server `private/rooted-tarieven.pdf`. De voorbeeldtitel in NOVI is een oudere aanduiding. De pdf zelf wordt apart meegeleverd.

Na een geslaagde inlog kun je de download [via de website testen](../README.md#testgebruikers). Een rechtstreeks bezoek aan de downloadroute zonder inlogbewijs hoort status 401 te geven.

## NOVI-documentatie

- [Collecties](https://novi-backend-api-wgsgz.ondigitalocean.app/documentation/3-Collecties)
- [Velden](https://novi-backend-api-wgsgz.ondigitalocean.app/documentation/4-Velden)
- [Afbeeldingen](https://novi-backend-api-wgsgz.ondigitalocean.app/documentation/5-Afbeeldingen)
- [Data toevoegen](https://novi-backend-api-wgsgz.ondigitalocean.app/documentation/6-Data%20toevoegen)
- [volledige bibliotheekvoorbeeld](https://novi-backend-api-wgsgz.ondigitalocean.app/documentation/20-Voorbeelden/2-Bibliotheek)
