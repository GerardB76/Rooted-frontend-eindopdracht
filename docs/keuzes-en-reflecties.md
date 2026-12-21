# Keuzes en reflecties

Dit werkbestand helpt bij het verantwoordingsdocument. Noteer keuzes tijdens het bouwen, zodat de reden en het resultaat later nog duidelijk zijn. Er zijn nog geen React-implementatiekeuzes of persoonlijke reflecties ingevuld. Een uitgevoerde ontwerpkeuze staat hieronder; die telt niet automatisch als technische implementatiekeuze voor de beoordeling.

De opleiding vraagt minimaal vijf beargumenteerde technische keuzes met een eigen reflectie per keuze, plus minimaal vijf functionele limitaties en beargumenteerde doorontwikkelingen. Een keuze voor een verplicht framework alleen is nog geen concrete implementatieverantwoording. Zie [projecteisen.md](projecteisen.md), onderdeel 3.

## Ontwerpkeuze — Figma-klikmodel, 3 november 2026

- Probleem: de acht concepten bestonden als zelfstandige HTML-ontwerpen, terwijl een klikbaar Figma-prototype en een Design Guideline nodig waren. Rechtstreekse Figma-tools waren niet beschikbaar in deze chat.
- Overwogen: de ontwerpen handmatig opnieuw opbouwen als losse Figma-lagen; de bestaande beelden behouden en afzonderlijke klikgebieden toevoegen.
- Uitgevoerd: volledige schermbeelden van 1440 px breed in Figma-frames geplaatst, met losse klikgebieden. Aanvullende eenvoudige schermen tonen inloggen voor een favoriet, bewaren/verwijderen, een lege verzameling en de nog ontbrekende tarieven-PDF. De guideline is wel opgebouwd uit bewerkbare teksten, kleurvariabelen, tekststijlen en componenten. Gerard heeft het toevoegen en uitvoeren van het lokale hulpmiddel expliciet toegestaan.
- Reden: de bestaande conceptvormgeving behouden en snel de afgesproken navigatie controleerbaar maken. De lokale import doet geen netwerkverzoeken. De oorspronkelijke HTML-bronnen blijven intact.
- Resultaat: één Figma-bestand in de afgesproken map, vijftien schermen, vijf guidelineborden en 105 onderdelen met een klikactie. Bestand: https://www.figma.com/design/DO3OTTbY7K6tt32udCewIN.
- Werkelijke controle: belangrijkste blog-, shop- en favorietenroutes in Figma afgespeeld; bewaren, verwijderen, lege verzameling en tarievenmelding bekeken. Alle vijf guidelineborden visueel bekeken; tien componenten en zes tekststijlen via Figma gecontroleerd. Volledige registratie-/tarieveninlogroute en alle overige links niet afzonderlijk doorgeklikt.
- Nadeel: schermteksten in de afbeeldingen zijn niet afzonderlijk bewerkbaar. Zoekfunctie, filters, FAQ, quotes en formulierinvoer worden nog niet interactief gesimuleerd. Voorbeeldkaarten verwijzen naar het beschikbare voorbeelddetail, niet naar afzonderlijk uitgewerkte inhoud. Nog met de docent controleren of losse bewerkbare schermonderdelen vereist zijn; FO-09/FO-11 blijven open.
- Gerards eigen reflectie: nog niet ingevuld; hiervoor is zijn eigen inbreng nodig.

### Bijwerking 5 november — eenvoudiger klikmodel

Gerard kiest Mijn account als knopnaam en scherm 8 als enige accountpagina. Hij stemt ermee in dat het ene inlogscherm 6 in dit stadium altijd naar scherm 8 leidt. De vijf extra schermen 9/12/13/14/15 zijn naar een aparte archiefpagina verplaatst; de gegevens zijn herstelbaar en de actieve route bevat geen verwijzingen meer naar het archief. Alternatief was de uitgebreide demonstratie met verschillende terugkeerbestemmingen behouden. Gekozen vereenvoudiging maakt het klikmodel overzichtelijker, maar demonstreert die terugkeer niet meer. De websiteafspraken daarover blijven gelden. De accountlabels zijn als losse tekstlagen over het bestaande schermbeeld geplaatst. Controle: actuele Figma-structuur uitgelezen, tien actieve schermen en 78 gekoppelde onderdelen geteld; Home → Inloggen → Mijn account afgespeeld en labels bekeken. Geen persoonlijke reflectie ingevuld.

## Format per technische keuze

### Voorbereidingskeuze — 10 november 2026: API-startgegevens

Probleem: de definitieve inhoud ontbreekt, maar de API en latere schermen moeten wel met samenhangende gegevens kunnen worden gecontroleerd. Gekozen voor één leesbaar NOVI-JSON-bestand met collectieopzet, fictieve oefenaccounts en startgegevens. Alternatief was wachten op definitieve inhoud of eerst alle schermgegevens lokaal in React opslaan. De configuratie maakt API-gebruik mogelijk en kan de inhoud na een dagelijkse reset opnieuw aanleveren. De drie Shop-boeknamen, workshopnamen en eerste drie blogtitels sluiten aan op bestaande concepten; de overige inhoud is herkenbaar oefenmateriaal. Thema's blijven eenvoudige tekstvelden; geen extra themabeheer of auteurcollectie toegevoegd. Voorbeeldafbeeldingen en echte PDF-opslag zijn uitgesteld om de eerste import klein te houden en geen onjuiste bestandskoppeling te presenteren. Naamgegevens vragen pas na onderzoek een aparte profielcollectie.

Resultaat: api/rooted-startconfig.json en api/LEESMIJ.md. Lokaal velden, types, grenzen, ID's, relaties, rollen en startaantallen gecontroleerd. Nadeel/beperking: nog geen upload of online test; gebruikersrechten per favoriet en PDF-bestandsbescherming worden niet bewezen door deze configuratie. Dit is een voorbereidingskeuze, niet automatisch een van de vereiste JavaScript/React-implementatiekeuzes. Gerards persoonlijke reflectie is niet ingevuld.

Kopieer dit format zodra een echte keuze wordt gemaakt:

- Datum en onderwerp:
- Het concrete probleem:
- Overwogen oplossingen:
- Gekozen oplossing en waarom:
- Waar dit in de code staat:
- Hoe we de oplossing hebben gecontroleerd:
- Resultaat en eventuele nadelen:
- Gerards eigen reflectie: wat begreep ik eerst nog niet, wat heb ik geleerd en wat zou ik volgende keer anders doen?

Codex kan helpen met uitleg en formuleren, maar vult de persoonlijke reflectie alleen in op basis van Gerards eigen inbreng.

## Functionele limitaties en doorontwikkeling

Vul per werkelijk vastgestelde beperking in:

- Wat kan de applicatie nog niet of onvoldoende?
- Voor welke gebruiker heeft dit gevolgen?
- Waarom is dit in deze versie niet opgelost?
- Welke concrete verbetering is mogelijk en waarom is die zinvol?
- Welke les trekt Gerard hieruit?

## Voorbereidingsbesluit van 29 september 2026

De oorspronkelijke Word-lesstof blijft behouden. Een compacte index verwijst naar relevante lessen; gerichte samenvattingen kunnen later worden toegevoegd. Dit voorkomt dat de context onnodig groot wordt en afbeeldingen uit de bron verloren gaan. Dit is een organisatorische keuze en telt niet automatisch als een technische implementatiekeuze voor de beoordeling.

## Voorgenomen technische keuze — versies bij de lesstof, 24 november 2026

Nog niet geïmplementeerd. NOVI-voorbeelden gebruiken React 18.2 en Router 6.16. Voorstel: React/react-dom 18.3.1 en Router 6.30.6 om lespatronen herkenbaar te houden; alternatief nieuwste hoofdversies vereist meer uitleg over verschillen. Bestaande Node 24.22.3/npm 11.19.1 behouden; Vite 8.3.8 voldoet qua Node-eis, in plaats van oude Vite 4 uit voorbeelden. Exact bijpassende React-plugin en volledige combinatie bij installatie controleren. Axios 1.21.1 bij API-implementatie. Geen actuele veiligheid of werkende installatie geclaimd. Documentatie: https://vite.dev/guide/, https://registry.npmjs.org/vite/latest, https://react.dev/versions, https://registry.npmjs.org/react/18.3.1, https://reactrouter.com/6.30.6/start/overview, https://nodejs.org/en/about/previous-releases, https://registry.npmjs.org/axios/latest. Gerards eigen reflectie nog niet gevraagd of ingevuld.

### Uitvoering versie-/basiskeuze — 24 november 2026

Minimale Vite-basis gericht in bestaande map aangelegd zodat originele documenten/ontwerpen behouden blijven. Geen onnodige standaarddemo, Compiler of TypeScript. Plugin-react 6.3.0 volgens officiële packagebron ondersteunt Vite ^8 en Node ^20.19 || >=22.12: https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/package.json. Alleen React/DOM/Vite/plugin toegevoegd; Router/Axios volgen wanneer nodig. Exacte versies in package.json/lockbestand. npm-installatie geslaagd met systeemcertificaten; build en dependencycontrole geslaagd. Visuele controle nog open. Tijdelijke neutrale CSS is geen vervanging van bestaande guideline. Persoonlijke reflectie niet ingevuld.

## Basisopmaak — 24 november 2026

Centrale CSS-variabelen in index.css voor de bestaande guidelinekleuren, Arial/Georgia en ruimteschaal; App.css alleen voor paginastructuur. Reden: gedeelde waarden op één plek aanpassen en lesgerichte, eigen CSS behouden. Alternatief: dezelfde waarden per component herhalen; dat maakt verschillen en onderhoud lastiger. Max-width 1238px met automatische marges volgt het 1440px-concept, eenvoudige mediaquery onder 600px voorkomt te grote koppen en zijruimte op mobiel. Header/main/footer semantisch gescheiden; main groeit via Flexbox zodat footer bij korte pagina's onderaan blijft. Geen fonts downloaden omdat systeemfonts overeenkomen met ontwerp. Resultaat: build geslaagd, vier tekstcontrastcombinaties 5.42–9.40:1; visuele controle nog open. Dit legt een projectkeuze vast, geen persoonlijke reflectie of automatisch voltooid beoordelingscriterium.

## Header als component en eenvoudig mobiel menu — 24 november 2026

Header krijgt eigen JSX/CSS zodat dezelfde navigatie later op alle pagina's kan staan; App beschrijft de hoofdindeling. Eén boolean met useState voor mobiel open/dicht, CSS-mediaquery voor de weergave. Alternatief altijd stapelen bespaart state maar sluit minder aan op het concept, dat eveneens een mobiele menuknop bevat. Geen extra menupackage nodig. Nog ongebouwde bestemmingen tijdelijk disabled in plaats van links zonder bestemming; vervangen bij bouw van sectie/routes. Originele logo-PNG ongewijzigd uit concept overgenomen, desktopmaat 180x60. Build geslaagd, visuele menucontrole nog open. Persoonlijke reflectie niet ingevuld.

## Bosfoto met tekstlaag — 24 november 2026

De bosfoto is decoratief en staat als CSS-achtergrond met een donkere laag. De titel en pay-off staan als echte tekst in Hero.jsx. Een afbeeldingselement met tekst erboven was ook mogelijk. Hier houdt CSS de foto, uitsnede en donkere laag bij elkaar. De bestaande JPG uit het concept is direct hergebruikt. Op smalle schermen is voor een kleiner fotovlak en gelijkmatige donkere laag gekozen, zodat het tekstblok past en leesbaar blijft. Desktop en mobiel visueel gecontroleerd en build geslaagd. Persoonlijke reflectie nog niet ingevuld.

## Dezelfde artikelkaart voor drie artikelen — 24 november 2026

HomeArticles geeft elk artikel via props aan ArticleCard door. Handmatig drie kaarten uitschrijven was ook mogelijk. Eén component houdt de HTML en opmaak van de kaarten op één plek en kan later opnieuw gebruikt worden op Blog. Voor deze stap komen de gegevens uit een vaste lijst met de ontwikkelde inhoud. De gekozen foto's staan lokaal bij de app. Flexbox zet de kaarten naast elkaar of onder elkaar, afhankelijk van de breedte. Resultaat: drie gelijke kaarten op desktop, drie gestapelde kaarten op mobiel, alle beelden geladen en de bouwcontrole geslaagd. Persoonlijke reflectie nog niet ingevuld.

- Het pijnlichaam: bestaande AI-afbeelding voor Rooted uit ontwerp/beeldmateriaal/pijnlichaam-familieopstelling.png, voorbereid in sessie 014.
- Geweldloze communicatie: [Two cups of coffee on a table, shche_ team](https://unsplash.com/photos/two-cups-of-coffee-on-a-table-Z5Xq4egaTGo), Unsplash License.
- Zorgen voor je ouders: [Mobile phone, apple, coffee on the wooden table, Karolina Grabowska](https://www.pexels.com/photo/mobile-phone-apple-coffee-on-the-wooden-table-6455/), Pexels License.

## Eén FAQ-antwoord tegelijk — 24 november 2026

Elk vraag-en-antwoordpaar gebruikt details en summary. Dezelfde name-waarde maakt er één groep van. Een andere mogelijkheid was React-state met klikfuncties en aparte statusattributen. HTML volstaat hier en de browser ondersteunt de bediening met muis en toetsenbord. De werking van de groep is nagelezen in de [HTML-standaard](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element) en lokaal getest. Resultaat: starten met alle antwoorden dicht, wisselen tussen antwoorden en weer dichtklappen werkt. Persoonlijke reflectie nog niet ingevuld.

## Citaten laten wisselen — 24 november 2026

De selectie staat in een aparte lijst met per citaat tekst, auteur, bron en vertaalvermelding. React onthoudt de positie en afspeelstand met useState. useEffect start een timer wanneer wisselen is toegestaan en ruimt de timer op bij pauzeren of verlaten van de pagina. Een externe carrouselbibliotheek was een alternatief. De huidige bediening kan met de React-technieken uit de les worden gemaakt. De extra browserfunctie matchMedia leest de voorkeur voor minder beweging. De gekozen zeven seconden, de exacte citaten, het doorlopen na het laatste citaat en de bediening zijn lokaal gecontroleerd. Persoonlijke reflectie nog niet ingevuld.

## Diensten op één pagina — 25 november 2026

De drie korte dienstbeschrijvingen staan in één lijst in ServicesSection. Dezelfde HTML wordt per item gebruikt. Het alternatief was aparte pagina's per dienst. De afgesproken omvang past bij één sectie met een menulink binnen Home. Dezelfde Flexbox-aanpak als bij de artikelen geeft drie gelijk brede kolommen en stapelt de blokken op kleinere schermen. Gecontroleerd in de browser op desktop en mobiel. Persoonlijke reflectie nog niet ingevuld.

## Een gedeeld Button-component — 25 november 2026

Button.jsx zorgt voor de HTML-knop en de gedeelde CSS-klasse. De onderdelen bepalen zelf het label, de klikactie en of de knop uitgeschakeld is. Het alternatief was de knopmarkup op iedere plek apart te schrijven en alleen de CSS te delen. Door de nieuwe tarievenknop en de bestaande Inloggen-knop hetzelfde component te laten gebruiken is er al concreet hergebruik. RatesBlock bewaart de open toestand van de melding met useState. Bouwcontrole geslaagd en toestand en weergave in de browser gecontroleerd. Persoonlijke reflectie nog niet ingevuld.

## Blogroutes en gedeelde artikelgegevens — 25 november 2026

De drie kaartgegevens staan op één plek voor Home, Blog en detail. Het alternatief was voor ieder artikel een eigen paginacomponent. Met één route /blog/:articleId leest useParams het herkenbare deel van het webadres. De route gebruikt vervolgens het bijpassende artikel. Zo kunnen we later de lokale gegevens vervangen door een API-aanvraag. De volledige teksten staan voor deze stap lokaal in JSX, omdat ze verschillende koppen, lijsten en links hebben. Router 7.18.7 gekozen na pakketmeldingen bij 6.30.6. De bestaande lesimports via react-router-dom blijven bruikbaar volgens https://api.reactrouter.com/v7/modules/react-router-dom.html. Gebouwd en getest met drie detailadressen en terugkoppelingen. Persoonlijke reflectie nog niet ingevuld.

## Eén detailpagina voor drie boeken — 25 november 2026

De Shop en het boekdetail lezen dezelfde JavaScript-lijst. De route /shop/:bookId gebruikt useParams en zoekt met find het bijpassende boek. Dit volgt React Fundamentals §7.5 en het al gebruikte Blog-patroon. Drie losse detailpagina’s zouden dezelfde opmaak herhalen. Lokaal voorbereide inhoud volstaat voor deze bouwstap. Een verzoek via Axios hoort bij de latere NOVI-koppeling. Het component BookCover gebruikt de titel en auteur voor een typografische voorbeeldomslag volgens het lokale boekdetailconcept. De workshopfoto uit Shop 1.1 bleek exact dezelfde afbeelding als de bestaande bosfoto, dus de app gebruikt dat bestaande bestand. Workshopteksten zijn herkenbaar als voorbeelden. De voorbeeldprijzen voor workshops zijn weggelaten totdat de prijzen zijn vastgesteld. Bij de boeken staat de eerder geraadpleegde uitgeversprijs. Bestellen en het favorietenhart gebruiken Button in uitgeschakelde stand. Het hart krijgt zijn link naar inloggen bij de accountpagina's. Alle drie de detailadressen en teruglinks werken in de lokale browser. Persoonlijke reflectie nog niet ingevuld.

## Vier artikelen en voorlopige laadknop — 25 november 2026

Het vierde artikel gebruikt de bestaande kaart en detailroute. De eerste alinea komt uit de gedeelde kaartgegevens en verschijnt één keer in het detail. De schrijfoefening gebruikt een HTML-lijst met nummering. De knop hergebruikt Button en is voorlopig zichtbaar en uitgeschakeld, omdat Gerard de plaatsing alvast wil zien en alle artikelen al zichtbaar zijn. Het alternatief uit het definitieve ontwerp is de knop verbergen als alles zichtbaar is. Dat blijft de afspraak voor de latere laadfunctie waarbij maximaal drie resultaten per klik worden getoond. Build en browsercontrole op desktop en mobiel geslaagd. Persoonlijke reflectie nog niet ingevuld.

Fotobron: [A Person Composing a Personal Letter, cottonbro studio](https://www.pexels.com/photo/a-person-composing-a-personal-letter-6830868/), Pexels License. Gerards artikeltekst vermeldde als inspiratie [Bureau ISBN](https://metadata.isbn.nl/1255759/brieven-van-mijn-ziel.html) en [de boekenpagina van Chantal van den Brink](https://chantalvandenbrink.nl/nl/schrijfsels/boeken/).

## Uitlijning van blogkaarten — 25 november 2026

Voor de kaarten die naast elkaar staan, bepaalt een minimale titelhoogte per schermbreedte waar de intro’s beginnen. Flexbox vult de overgebleven ruimte boven de leeslink op en brengt de links op dezelfde hoogte. Op mobiel vervalt deze opmaak. Titels inkorten of afkappen was een alternatief. Met minimale hoogtes blijven de teksten leesbaar en kunnen langere titels gewoon doorgroeien. De browsermetingen rond de gekozen omslagpunten laten uitlijning zien voor de huidige drie kaarten. De build is geslaagd.

## Kortere regels bij het lezen — 25 november 2026

De normale paginabreedte kreeg voorrang over de artikelbreedte, omdat beide CSS-selectors even specifiek waren. De combinatie van beide klassen geeft de artikelbreedte voorrang. De maximale breedtes van intro en hoofdtekst zijn respectievelijk 45ch en 60ch. De maat ch hangt af van het lettertype. Eén instelling voor de leeskolom werkt voor alinea’s, citaten en lijsten. Handmatige regeleinden zouden afhankelijk zijn van de schermbreedte. De browsermetingen op desktop en mobiel bevestigen de kortere regels.

## Gedeeld oefenformulier voor Inloggen en Registreren — 25 november 2026

AccountPage bepaalt de velden, teksten en indeling per route. AccountForm gebruikt de controlled components uit React Fundamentals §5.6. React houdt de tijdelijke invoer bij met useState en koppelt die aan de waarde van elk veld. De browser geeft via het e-mailveld aan of het formaat klopt. Het formulier controleert zelf ontbrekende invoer en het gelijke wachtwoord bij registratie. De fout staat direct bij het veld en de focus gaat naar het eerste ongeldige veld. React Hook Form was een alternatief uit de lesstof. De twee kleine formulieren delen hun code al, dus een extra pakket is hier overbodig. De schetsen zijn voor deze bouwstap uitgewerkt als oefenformulieren. Geldige invoer wordt gewist en er wordt geen verzoek verzonden. Werkende authenticatie en opslag blijven bij de NOVI-koppeling. Build, desktop- en mobiele bediening zijn gecontroleerd. Persoonlijke reflectie nog niet ingevuld.

## Inlogverzoek naar NOVI — 1 december 2026

AccountForm blijft de invoer controleren. Bij inloggen roept het daarna een functie aan die precies het e-mailadres en wachtwoord met Axios verstuurt. Dit volgt het lesvoorbeeld voor `axios.post(url, data, config)`. Rechtstreeks vanuit de browser naar NOVI sturen was een mogelijkheid. Gekozen is voor dezelfde lokale Vite-doorgifte als bij de boeken, omdat die het project-ID toevoegt op de lokale ontwikkelserver. Een bevestiging van NOVI wordt in deze stap in het formulier getoond. De inlogstatus delen via React Context staat daarna op het bouwplan. Een verkeerd en correct wachtwoord zijn bij de echte NOVI API in de browser gecontroleerd.

## Inlogstatus en Mijn account — 1 december 2026

De bevestiging onder de knop gaf na een geslaagde aanvraag onvoldoende terugkoppeling. Gewoon inloggen opent nu Mijn account, zoals afgesproken in het functioneel ontwerp. Het hoofdmenu en de accountpagina lezen dezelfde sessie via `AuthContext.Provider` en `useContext`, zoals in React Fundamentals hoofdstuk 11. Het token staat in het geheugen van de app en vervalt voor de interface na een uur. Bewaren bij een volledige herlaadactie zou extra opslag of een sessie op de server vragen. Voor deze lokale versie is gekozen voor het geheugen van React zodat een nieuwe paginalaadactie een nieuwe inlog vraagt. Beide Rooted-logo’s gebruiken React Router-links om de sessie tijdens navigeren binnen de site te behouden. De doorstroom en uitlog zijn met een echt NOVI-antwoord gecontroleerd. De uurgrens is met een nagebootste tijdsprong getest.

## Terug naar het boek na inloggen - 15 december 2026

De link op het hartje geeft alleen de boekcode mee via React Router 7.18.7. Deze aanvulling op de les over navigatie heet `state`. Met `useLocation` leest de inlogpagina de informatie die bij deze stap in de browsergeschiedenis hoort. Dat voorkomt dat we in de gedeelde inlogstatus een eerder gekozen boek moeten onthouden en weer wissen. De pagina zoekt de code op in de bestaande boekenlijst en maakt zelf het shopadres. Zonder bekend boek opent Mijn account. De bestaande `Navigate` met `replace` vervangt het formulier in de browsergeschiedenis. Deze aanpak volgt FE-03 en het inlogdeel van FE-21. Na terugkeer blijft het hartje uitgeschakeld tot de toegang per gebruiker geregeld is.

### Hartjes in het Shop-overzicht - 15 december 2026

BookCover toont het hartje op beide pagina’s. Daardoor hoeft de koppeling met de inlogstatus en de boekcode maar op één plek te staan. Alleen de herhaalde omslagtekst is verborgen voor schermlezers. Elk hartje heeft een eigen toegankelijke naam met boektitel.

### Beelden per Shop-item - 15 december 2026

Het afbeeldingsbestand hoort bij de gegevens van het boek of de workshop. Voor boeken staat het in de lokale boekenlijst zodat `BookCover` hetzelfde bestand op de kaart en de detailpagina gebruikt. Per pagina afbeeldingen koppelen zou de boekkoppeling verdubbelen. Met `object-fit: contain` blijft de volledige omslag in het kader zichtbaar. De workshopfoto's vullen hun kader met `object-fit: cover` en een gecentreerde uitsnede. De zes koppelingen zijn in Chrome op desktop gecontroleerd.

### Oefenfavorieten - 15 december 2026

Gerard kiest voor NOVI als beoogde opslag. De eerdere API-test gaf beide lezerslijsten terug. Een eigen server zou de projectomvang vergroten. Daarom blijven de gegevens tijdelijk in het tabblad. Een Map koppelt elk fictief e-mailadres aan een lijst. Dit is geen toegangsbeveiliging.

React Context deelt één lijst tussen overzicht, boek en account. Een nog onbekende lijst heeft waarde null. Een lege lijst na succesvol laden is een lege array. Bij een fout blijft de laatst bevestigde stand zichtbaar. Het NOVI-boeknummer bepaalt het hartje. Verwijderen gebruikt het afzonderlijke nummer van de favoriet.

Aanvullend op React 8 en 11 gebruiken we de testmogelijkheid adapter uit de geïnstalleerde Axios 1.21.1 README. De adapter levert lokale antwoorden op GET, POST en DELETE. Zo kunnen we wachttijd en fouten oefenen zonder gegevens naar NOVI te sturen. De vertraging van 350 milliseconden is kunstmatig. Het oefencontract moet nog worden vergeleken met de echte eigenaarstoegang. De automatische controles gebruiken de ingebouwde testfunctie van Node zodat er geen extra pakket nodig is.

### Workshops aan de Shop koppelen - 15 december 2026

Alleen het Shop-overzicht gebruikt de workshops. Daarom start de aanvraag in ShopPage en niet in de gedeelde route die ook de boekdetails bedient. De Vite-doorgifte voor boeken accepteert nu ook workshops. Axios haalt de lijst op met een wachttijd van maximaal tien seconden. React annuleert het verzoek bij vertrek. De nummers 1, 2 en 3 koppelen de ontvangen titels en omschrijvingen aan de lokale foto's en typen. De volgorde van een antwoord kan wisselen. Alleen voor ontbrekende, onbruikbare of oude voorbeeldkaarten blijven de bestaande teksten staan. Het aanbod zelf blijft voorbeeldinhoud.

### Opmaak en bronnen in het startbestand - 15 december 2026

Het bestaande tekstveld content bevat de artikelen in Markdown. Dat behoudt de koppen, nadruk, stappen en boeklinks in één tekstveld. Platte tekst zou die opmaak verliezen. Het verwerken van deze notatie in de interface volgt bij het aansluiten van Blog. De slug bewaart het bestaande artikeladres naast het numerieke nummer. Citaten hebben een bronlink en een apart ja/nee-veld voor eigen vertalingen. Zo kan een citaat later van plaats wisselen zonder de koppeling met de bron te verliezen.

### Afbeeldingen in het project bewaren - 15 december 2026

Gerard kiest ervoor de boekomslagen, artikelbeelden, workshopfoto’s en logo’s in `src/assets` te houden. Voor deze vaste selectie is het eenvoudiger de bestanden samen met de website te beheren. Afbeeldingslinks in NOVI zouden het wisselen van beelden via de database mogelijk maken, maar vragen extra velden. Bij de gekozen aanpak vraagt een nieuwe afbeelding een aanpassing in het project. Voor afbeeldingen is geen PATCH-verzoek nodig. Gerard heeft vanuit de opleiding geen instructie gekregen om PATCH te gebruiken.

### De negen citaten op Home - 15 december 2026

Tijdens het laden blijft de bestaande carrousel bedienbaar. De API-nummers 1 tot en met 9 bepalen de plaats in de gekozen reeks. Bij een ontbrekend of ongeldig record blijft het hele lokale citaat op die plaats staan, inclusief de eigen bron en auteur. Alleen de negen gekozen posities worden getoond. De volledige carrousel verbergen tijdens het laden zou de bediening onderbreken. De bestaande timer en pauzestand blijven behouden. Een lopend verzoek wordt bij vertrek afgebroken.

### Artikelen en boekdetails uit NOVI - 15 december 2026

De gedeelde React Router-route geeft de artikellijst via Outlet door aan Home, Blog en de detailpagina voor suggesties. Daardoor hoeven Home en Blog de lijst bij doorklikken niet elk op te halen. Op het detail vraagt Rooted de tekst per nummer op en vergelijkt nummer en slug. Het lijstresultaat of de lokale artikeltekst blijft beschikbaar bij een fout. De thema’s volgen de vier actuele artikelen. De voorlopige datums zijn gelijk, daarom bepaalt bij gelijke datum het nummer de volgorde.

Een klein React-onderdeel herkent de gebruikte Markdown voor koppen, stappen, citaten, nadruk en interne boeklinks. Dit is een aanvulling op de lesstof, omdat de database gewone tekst teruggeeft. Het onderdeel maakt React-elementen en voert geen meegeleverde HTML uit. Het ondersteunt alleen de huidige opmaak. Een volledig Markdown-pakket zou meer soorten opmaak ondersteunen.

Shop en Mijn account gebruiken dezelfde boekgegevens. Een directe boeklink vraagt het betreffende nummer op. Bij een al geladen volledige lijst is een extra verzoek overbodig. De tarievenpagina vraagt pas na inloggen de documentinformatie op. Een openbare bestandslink is niet toegevoegd omdat de toegang tot de pdf zelf nog geregeld moet worden.

### Registreren via NOVI — 21 december 2026

Het formulier controleert eerst het e-mailadres en de twee wachtwoorden. Met Axios gaan alleen het e-mailadres, één wachtwoord en de vaste lezersrol user naar POST /api/users. Bij een proef zonder die rol kreeg het account geen toegang tot de documentinformatie. De gebruiker kiest zelf geen rol. De server blijft verantwoordelijk voor toegangscontrole. Voornaam en achternaam zouden aparte profielopslag vragen en vervallen daarom in deze versie.

De NOVI-oefening Banana Security Professional gebruikt een eigen lokale server met /register. Voor Rooted is de eigen Swagger leidend. De bestaande Vite-doorgifte voegt het project-ID toe. Een beheerdersaccount was niet nodig. Na een bevestigde registratie hergebruikt Rooted de normale inlogfunctie. Zo blijft de eerdere bestemming behouden en wordt de inlogstatus alleen na een geslaagde inlog gedeeld. Bij een mislukte vervolginlog kan de bezoeker zelf inloggen zonder nogmaals een registratie te versturen.

Er is geen controle vooraf via een lijst met alle gebruikers. De website gaat af op het antwoord van NOVI. Een herhaling met dezelfde gegevens werd opnieuw geaccepteerd. Zie docs/api-controles.md voor de grenzen van deze controle.

### Favorieten per lezer — 21 december 2026

Een aanvraag met het eigen gebruikersnummer leverde het gewenste boek op. De algemene lijst bleef echter voor beide lezers toegankelijk met beide startboeken. Ook als Rooted alleen de eerste aanvraag gebruikt, blijft de toegang via de algemene lijst bestaan. Daarom blijft de tijdelijke opslag actief en is de leescontrole herhaalbaar gemaakt. Het nadeel is dat favorieten bij verversen verdwijnen. De API-koppeling voor persoonlijke opslag staat nog open.

### Vervolgbesluit op 21 december 2026 — optie B

Gerard kiest voor opslag bij NOVI met fictieve oefengegevens. Dit vervangt het eerdere besluit om de tijdelijke opslag te behouden. De keuze maakt het mogelijk een bewaard boek na opnieuw inloggen terug te vinden. NFE-04 blijft een beperking, omdat andere lezers via de algemene API de favorieten kunnen zien. Voor gebruik met echte gegevens moet de server toegang per eigenaar afdwingen.

Het inlogantwoord geeft het gebruikersnummer in het middelste deel van het JWT, het inlogbewijs. Rooted leest het numerieke veld userId met de ingebouwde functie atob en JSON.parse. De les gebruikt hiervoor jwt-decode. Dit extra pakket was lokaal niet beschikbaar. De twee vervangingen in readUserId zetten de tekens van de URL-veilige schrijfwijze om voor atob. Dit uitlezen selecteert een lijst. NOVI moet het inlogbewijs en de rechten controleren.

Een alternatief was na elke klik de lokale lijst direct te veranderen. Een eerder geopend tabblad kan dan met verouderde gegevens werken. Rooted vraagt eerst de eigen lijst op en schrijft alleen als de gewenste stand afwijkt. Na de wijziging controleert Rooted opnieuw de lijst. Dat kost extra verzoeken, maar levert het juiste favorietnummer op en voorkomt een onterechte bevestiging. Twee precies gelijktijdige aanvragen kunnen nog steeds dubbel opslaan zonder een unieke combinatie van gebruiker en boek bij de server.

## Tarieven-pdf na een toegangscontrole - 21 december 2026

Een openbare pdf met een verborgen knop zou via een gedeeld adres bereikbaar blijven. NOVI heeft in dit project alleen een documentbeschrijving. Daarom controleert de lokale ontwikkelserver voor elke aanvraag met het inlogbewijs of NOVI het bedoelde document teruggeeft. Het bestand staat in een afgeschermde map buiten Git. De twee bedragen zelf zijn al openbaar in de FAQ.

React 7.6 en de les over Axios en Bearer ondersteunen de inlogroute. De serverfunctie en tijdelijke bestandslink gaan verder dan de lesstof. De functie controleert de toegang voordat de browser het bestand krijgt. De browser maakt daarna één tijdelijke link voor lezen en downloaden en ruimt die bij vertrek op. Een opgeslagen kopie blijft bestaan. De download werkte met Lezer 1. De serverfunctie zit alleen in de ontwikkelversie. Voor publicatie is dezelfde controle op een gehoste server nodig.

Geraadpleegd bij Vite 8.3.8, Axios 1.21.1 en React 18.3.1 op 21 december 2026. [Vite-serverfunctie](https://vite.dev/guide/api-plugin.html#configureserver), [geweigerde bestanden](https://vite.dev/config/server-options.html#server-fs-deny), [Axios](https://axios-http.com/docs/req_config), [tijdelijke URL](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static) en [opruimen met useEffect](https://react.dev/reference/react/useEffect).
