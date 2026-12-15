# API-controles Rooted

Bijgewerkt: 15 december 2026. De tabel beschrijft eerdere testresultaten en nog uit te voeren controles. Gerard voerde die aanvragen in Swagger uit en Codex beoordeelde de gedeelde antwoorden. De latere Shop- en inlogcontroles staan eronder. De API is een oefenomgeving met dagelijkse reset.

**Inhoud ontvangen** betekent dat antwoordgegevens zijn gedeeld. Dat bewijst niet automatisch de HTTP-code of welke autorisatie is meegestuurd. **Geslaagd/gemeld** onderscheidt een ontvangen antwoord van alleen een gebruikersbevestiging. Er worden geen tokens of project-ID’s in dit document opgeslagen.

| Nr. | Controle | Ontvangen bewijs | Resultaat en grens |
| --- | --- | --- | --- |
| API-01 | Blogs als lijst ophalen | Alle tien blogobjecten gedeeld en met startconfiguratie vergeleken. | Inhoud klopt. Code en uitgelogde context niet apart meegeleverd. |
| API-02 | Inloggen als lezer 1 | Bij de hertest bevestigt Gerard email lezer1@rooted.example en roles user in het nieuwe inlogantwoord. Volgens Gerard ontbreekt een id in de response body. | Identiteit en rol bevestigd volgens gebruikersmelding; geen token ontvangen. De uitkomsten van de uitgevoerde favorietenhertest staan bij API-03 en API-04. |
| API-03 | Favorietenlijst als lezer 1 | Eerste controle én hertest geven volgens Gerard 200 met beide startfavorieten. Voor hertest verse login met bevestigde email lezer1@rooted.example en rol user; vervolgens nieuw token autoriseren en lijst zonder filters ophalen. | Mislukt voor eigenaarsbeperking en herhaald in hertest: userId 2 én 3 zijn leesbaar. Eerdere 403 verdween na opnieuw autoriseren; oorzaak niet bewezen. |
| API-04 | Andermans favoriet rechtstreeks ophalen | Eerste controle: Gerard meldt 200 met userId 3/bookId 2. Hertest na verse, bevestigde lezer-1-login: hetzelfde record opnieuw gedeeld voor GET /api/favorites/2; statuscode niet opnieuw meegedeeld. | Mislukt voor eigenaarsbeperking; lijst- en detailuitkomst in hertest herhaald. Vraag aan NOVI/docent blijft open. |
| API-05 | Boekenlijst zonder inloggen ophalen | Op de begeleide uitgelogde controle deelt Gerard alle drie voorbeeldboeken, passend bij de startconfiguratie. | Inhoud klopt. Statuscode niet afzonderlijk gedeeld; headers niet zelfstandig bekeken. |
| API-06 | Eén boek zonder inloggen ophalen | Gerard bevestigt code 200 met alleen Het grotere geheel bij GET /api/books/{id}, id 1, in de begeleide uitgelogde controle. | Geslaagd volgens gebruikersbevestiging; geen eigen request of headerinspectie door Codex uitgevoerd. |
| API-07 | Quotes zonder inloggen ophalen | Gerard bevestigt code 200 met drie quotevoorbeelden bij de begeleide uitgelogde GET /api/quotes. | Geslaagd volgens gebruikersbevestiging; antwoordgegevens en headers niet zelfstandig ingezien. |
| API-08 | Workshops zonder inloggen ophalen | Gerard bevestigt code 200 met drie workshopvoorbeelden bij de begeleide uitgelogde GET /api/workshops. | Geslaagd volgens gebruikersbevestiging; antwoordgegevens en headers niet zelfstandig ingezien. |
| API-09 | Volledig blogartikel rechtstreeks ophalen | Gerard bevestigt uitgelogd code 200 met Het grotere geheel zien en artikeltekst bij content voor GET /api/blogs/{id}, id 1. | Geslaagd volgens gebruikersbevestiging. Eerdere Swagger-validatiefout kwam vóór de aanvraag; na id invullen en Execute gebruiken werkte de controle. |
| API-10 | Onbekend boek ophalen | Gerard bevestigt uitgelogd 404 — Not Found voor GET /api/books/{id} met id 999. | Geslaagd volgens gebruikersbevestiging voor onbekend boek; onbekend blogartikel niet afzonderlijk getest. |
| API-11 | Documentinformatie uitgelogd en ingelogd vergelijken | Gerard meldt uitgelogd 403 en bevestigt na inloggen als lezer 1 code 200 met Tarievenoverzicht (voorbeeld; bestand volgt). | Geslaagd volgens gebruikersbevestiging voor documentinformatie. Beveiliging/download van de feitelijke PDF nog niet getest; bestand ontbreekt. |
| API-12 | Bezoekersregistratie en automatisch inloggen | Gerard meldt dat Authentication in zijn project-Swagger alleen /api/login toont; geen andere POST-regel zichtbaar. | Geen ondersteunde bezoekersregistratie bevestigd. Bij NOVI/docent navragen welke route/voorziening bedoeld is; niet concluderen dat registratie definitief onmogelijk is. Automatisch inloggen na registratie blijft afhankelijk hiervan. |
| API-13 | Favorieten toevoegen/verwijderen met eigenaarscontrole | Nog niet uitgevoerd. | Eerst de ondersteunde eigenaarinstelling afstemmen; andere records niet wijzigen om alleen leesrechten te testen. |

## Live Shop-controle op 1 december 2026

Codex vroeg via de lokale Shop `GET /api/books` op. NOVI antwoordde met status 200 en de drie gekozen boeken De kracht van het Nu, Geweldloze communicatie en Vonken van verlangen. In de browser stonden alle drie titels in de Shop en de link naar de detailpagina van Vonken van verlangen werkte. De controle betrof lezen van openbare boeken.

## Rechtstreekse inlogcontrole op 1 december 2026

`POST /api/login` met Lezer 1 gaf status 200. Het antwoord bevatte de verwachte e-mail, de rol `user` en een inlogtoken. Bij de teruggegeven gebruikersinformatie stond geen `id`. Het project-ID en inlogtoken zijn niet getoond of vastgelegd. Bij deze eerste controle was het Rooted-inlogformulier nog niet aangesloten.

## Inlogformulier in de browser op 1 december 2026

Na aansluiting van het Rooted-formulier gaf NOVI bij een verkeerd wachtwoord voor Lezer 1 status 401. Het juiste wachtwoord gaf status 200 met een inlogtoken in het veld `token`. Het formulier gaf bij beide pogingen uitleg en maakte het wachtwoordveld leeg. Een leeg formulier verstuurde geen verzoek. De tokenwaarde is niet getoond of bewaard.

Bij de vervolgtest via de gewone Rooted-inlogroute ging een geslaagde poging met status 200 naar Mijn account. Na een weigering met status 401 bleef het inlogformulier zichtbaar met de foutmelding. Het token bleef tijdens de app-sessie in React Context. De browsercontrole bevestigde dat het niet in `localStorage` of `sessionStorage` terechtkwam.

We voeren de controles één voor één uit. Een filter zoals `userId=2` is geen vervanging voor toegangscontrole door de API. De ontbrekende afscherming wordt niet als opgelost gemarkeerd door de lijst alleen in React te filteren.

Gerard geeft ook aan dat de papieren schetsen al zijn gemaakt. Foto’s/scans zijn nog niet in dit project ontvangen of beoordeeld; dit staat los van de API-controles.

## Favorieten met oefenantwoorden op 15 december 2026

De eerdere resultaten API-03 en API-04 blijven staan. De NOVI-hostnaam kon in de testomgeving niet worden opgezocht. API-13 is nog open. Geen echte favorieten gelezen of gewijzigd. In Chrome reageerde de app op nagebootste inloggegevens en lokale favorietenantwoorden. Er ging geen favorietenverzoek over het netwerk.

Vóór aansluiting bij NOVI vaststellen hoe de server het account uit de inlog bepaalt, welke velden en antwoorden nodig zijn en hoe dubbele favorieten worden voorkomen. Met twee eigen fictieve testaccounts in een afgeschermde oefenomgeving de eigenaarstoegang voor lijst, detail, aanmaken en verwijderen laten bevestigen. Daarna het bewaren en verwijderen van eigen testgegevens en opnieuw inloggen controleren. Het interne oefenveld exerciseEmail is geen NOVI-veld en geen bewijs van identiteit.

## Workshops in de Shop op 15 december 2026

De eerdere opdrachtregels in sessie 011, de toenmalige AI-logboeknotities en de collectienamen wijzen op GET /api/workshops en GET /api/quotes. De tekst bij API-07 en API-08 verduidelijkt dat de toevoeging -controle de test betrof. De lokale configuratie geeft anonieme lezers toegang tot workshops. Het project-ID is ingevuld. De nieuwe aanvraag strandde bij het opzoeken van de hostnaam (ENOTFOUND). Er was geen HTTP-antwoord. De drie beschrijvingen zijn alleen in het lokale startbestand bijgewerkt.

Vite-regels voor beide leesroutes gecontroleerd met de lokale instellingen. Chrome met nagebootste antwoorden op 1366 en 390 pixels getest. Laadmelding, aangepaste titels en teksten in omgekeerde volgorde, gedeeltelijk ongeldige lijst, lege lijst, oude voorbeeldtekst, netwerkuitval en de lokale startgegevens gecontroleerd. De browser stuurde geen project-ID mee. Een rechtstreeks geopend boek vroeg geen workshops op. Nog open is de actuele NOVI-respons vergelijken met de drie kaarten.

Gerard meldt op 15 december 2026 in Chrome status 200 voor zowel books als workshops. De ontvangen omschrijvingen zijn nog niet gedeeld. Ook bij status 200 kan de Shop voor oude voorbeeldteksten lokale teksten tonen.

Gerard deelde daarna het antwoord van workshops. Nummers 1, 2 en 3 en de titels kloppen. Alle drie de omschrijvingen wijken af van de bijgewerkte lokale startgegevens. Bij alle drie is isExample waar en begint de tekst met Voorbeeldworkshop of Voorbeeldtraining. De huidige Shop gebruikt daarom de lokale kaartteksten. De configuratie beperkt wijzigingen tot admin. Geen online records aangepast.

## Inventarisatie vóór tekstwijzigingen - 15 december 2026

- Lokaal komen titel, auteur, introductie, prijs en uitgavejaar van alle drie de boeken overeen met het startbestand. Online is de huidige boekenlijst nog niet opnieuw inhoudelijk vergeleken.
- De drie online workshopomschrijvingen wijken af van de gewenste teksten, bevestigd met het gedeelde antwoord.
- De negen gekozen citaten passen qua tekst en auteur in de velden. Het startbestand bevat drie voorbeelden. Bewaar ook de bronnen en de zeven vertaalvermeldingen bij de latere koppeling.
- Geen van de vier titels op de website staat tussen de tien voorbeeldblogs in het startbestand. De titels, intro's en thema's passen binnen de ingestelde grenzen. Alle vier hebben lokale artikelinhoud. Publicatiedatums, tekstindeling, koppeling aan foto's en boeken en definitieve inhoudslengtes nog controleren.
- npm run check:novi is een losse leescontrole voor de vier openbare lijsten. Alle vier live aanvragen vanuit de testomgeving gaven ENOTFOUND. Apart met nagebootste antwoorden gecontroleerd dat drie afwijkende omschrijvingen herkend worden. Favorieten en documenten blijven buiten deze openbare controle.

### Live controle vanuit WebStorm door Gerard op 15 december 2026

Gerards uitvoer van `npm run check:novi` toont HTTP 200 voor alle vier de openbare lijsten. Alle drie de boeken komen voor de gecontroleerde velden overeen. Bij de drie workshops verschilt alleen de omschrijving. De drie citaten en tien blogs zijn gelijk aan de voorbeelden in het lokale startbestand. Geen van de negen gekozen citaten komt overeen op tekst en auteur. Geen van de vier eigen artikeltitels staat in de ontvangen lijst. De controle heeft geen online gegevens gewijzigd.

### Controle na de nieuwe upload op 15 december 2026

Gerard uploadde het aangepaste bestand en deelde de uitvoer van `npm run check:novi`. Alle vier de lijsten gaven HTTP 200. De gecontroleerde velden kwamen overeen voor 3 van 3 boeken, 3 van 3 workshops, 9 van 9 citaten en 4 van 4 blogs. Ook de negen combinaties van citaat en auteur op de homepage kwamen overeen. De drie workshops zijn volgens plan als voorbeeld gemarkeerd. Deze controle zegt niets over de dagelijkse reset, afgeschermde gegevens of de weergave in React.

### Carrousel op Home - 15 december 2026

De eerdere controle van Gerard bevestigt de negen records op de server. Het nieuwe rechtstreekse verzoek van Codex kreeg binnen vijf seconden geen antwoord. De app zelf wacht maximaal tien seconden. Gerard bevestigt daarna HTTP 200 voor quotes vanuit Home. De inhoud van dit specifieke antwoord is niet afzonderlijk gedeeld. Vite geeft GET /novi/api/quotes door als /api/quotes. De instellingen voor doorgeven, projectheader en methode zijn lokaal gecontroleerd.

Chrome met nagebootste antwoorden op 1366 en 390 pixels. Zes scenario’s geslaagd met een vertraagde lijst in omgekeerde volgorde met aangepaste gegevens, een gedeeltelijke lijst, een lege lijst, een ongeldig antwoord, een verbindingsfout en de negen startrecords. Ook de teller, auteur, bron, vertaalvermelding, toetsenbordbediening, pauze en automatisch wisselen na zeven seconden zijn gecontroleerd. De browser stuurde geen project-ID mee.

## Artikelen, boeken en tarieven - 15 december 2026

De directe pogingen voor blogs/1 en books/1 en de NOVI-gebruikersdocumentatie liepen tegen de tijdslimiet aan. De live uitvoering van npm run check:routes stopte bij blogs/1 met ECONNABORTED. De volgende controles gebruikten nagebootste antwoorden.

- Vite-regels voor de leesroutes, weigeren van POST op deze routes en het ontbreken van doorgifte voor favorieten gecontroleerd. De tarievenroute vraagt een autorisatieheader. De daadwerkelijke toegangsbeslissing ligt bij NOVI.
- Chrome op desktop en 390 pixels. Eén lijstverzoek voor navigatie van Home naar Blog, aangepaste titels, zoeken met Enter, themafilter, herstellen na nul resultaten, meer laden met extra oefenartikelen, gerelateerde artikelen en vier detailteksten met koppen en boeklinks. Gecontroleerd dat het artikel over communicatie de lijst en het citaat toont.
- Afzonderlijk boekverzoek vanuit een artikel, prijs en jaar, terug naar Shop en hergebruik van de lijst, onbekend boek, inloggen via hartje en de opgehaalde boektitel in Mijn account. Bij netwerkuitval lokale teksten met melding.
- Geen documentverzoek vóór inloggen. Inloggen via tarieven, autorisatieheader, 403, opnieuw proberen en documenttitel zonder download getest. Na 401 volgde het inlogscherm. Een werkende beveiligde pdf is niet aangetoond.
- npm run check:routes met lokale oefenantwoorden gecontroleerd voor de zeven details en de twee toegangssituaties voor documenten. Geen online records gewijzigd.

### Live routecontrole vanuit WebStorm op 15 december 2026

Gerard deelde de uitvoer van `npm run check:routes`. Alle negen controles gaven OK. Voor blogs 1–4 kwamen nummer, titel, slug en volledige tekst overeen met het startbestand. Voor boeken 1–3 kwamen nummer, titel, prijs en uitgavejaar overeen. Zonder inlog weigerde NOVI toegang tot de documenten (401 of 403). Na inloggen met Lezer 1 bevatte de lijst het verwachte document met nummer 1, type pdf en de juiste titel. Het script test de API rechtstreeks. De browserweergave en het downloaden van een beveiligd bestand vallen buiten deze controle.
