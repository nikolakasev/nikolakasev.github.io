# AlgoHusky vindbaar maken en citaties meten

De keuze voor GitHub Pages en Cloudflare Web Analytics is gecontroleerd op 25 december 2026. De nieuwe site staat op de ontwikkeltak. Het bestaande domein, DNSSEC en de mailinstellingen blijven behouden.

## Fase 1

1. Controleer het huidige domein, robots.txt, sitemap, oude links, toegang tot accounts en de actuele documentatie.
2. Kies één vraag per pagina. Gebruik de twee klantgesprekken voor de vragenlijst. Houd aannames apart.
3. Bouw de goedgekeurde Nederlandse pagina's als statische HTML. Houd de ontwerpvarianten buiten de publicatie.
4. Test links, bereikbaarheid, metadata, gestructureerde gegevens, redirects en zichtbare prijzen op elke pull request.
5. Controleer de lokale build. Publiceer na goedkeuring via GitHub Actions op GitHub Pages.
6. Vergelijk na publicatie de live inhoud met de build. Meld wijzigingen bij IndexNow. Meet elke maand verwijzingen, citaties en feitelijke fouten.

## Wat er verandert

GitHub Pages gebruikt nu de hoofdmap van master. Bij de eerste publicatie schakelt de eigenaar de bron om naar GitHub Actions. De workflow publiceert alleen dist/. De ontwerpvarianten in src/pages blijven buiten de build. De homepage op /index.html verwijst met een canonical naar /. Het oude adres /demo.html gebruikt een directe HTML-verwijzing naar /demo/ met een zichtbare link. Beide oude adressen geven HTTP 200.

De homepage helpt ondernemers bepalen of AlgoHusky bij hun vraag past. De enige bevestigde dienst in dit plan is de Vibe code audit. Nikola beoordeelt één werkproces in 90 minuten voor €495 excl. btw. De klant betaalt voor het boeken. Het schriftelijke actieplan volgt binnen drie werkdagen. Reparaties vallen buiten de opdracht. Bij hosting bekijkt Nikola ook dreigingen en beschikbare broncode. De pagina benoemt beperkingen bij ontbrekende toegang. Hosting is een artikelonderwerp. Er is geen tweede aanbod verzonnen.

De knop Mail Nikola opent een e-mail. Er is nog geen betaal- of boekingspagina voor de audit. Daarom meten we geen boekingen of klikken op die knop. De bestaande agendalink in de transportdemo hoort bij een andere afspraak.

De HTML bevat de tekst, navigatie, uitklapbare antwoorden, afbeeldingen en contactgegevens. De enige uitvoerbare browsercode in productie is de goedgekeurde Cloudflare-beacon. Lokale WOFF2-lettertypen voorkomen verzoeken aan een externe lettertypendienst. De browser laadt DM Sans en Source Serif vooraf. De beeldmerken en pictogrammen zijn vectoren. De demo start pas na bediening.

De bron van prijzen, organisatiegegevens en publicatiedata is [site.config.ts](../site.config.ts). Het [schema](../site/schema.ts) koppelt Organization, WebSite, Person, ProfilePage, Service, Offer en BreadcrumbList met vaste identifiers. De persoonlijke LinkedIn-link staat op de profielpagina. Voor het bedrijf ontbreekt een bevestigd extern bedrijfsprofiel. Voeg pas een eigen sameAs toe als die link ook zichtbaar is. Er zijn geen beoordelingen of FAQ-markeringen toegevoegd.

## Vragenkaart

Gevonden betekent dat het onderwerp expliciet in een gesprek of zoekbron voorkwam. De vragen zijn geparafraseerd. Aangenomen betekent dat de precieze vraag of koopintentie nog moet worden getoetst. De vier geplande stukken staan in [de artikelopzetten](artikelopzetten.md). Een geplande URL is geen bestaande link.

| Vraag | Bewijs | Doel | Eigen pagina | Links naar |
|---|---|---|---|---|
| Waar vind ik hulp bij mijn zelfgebouwde app? | Aangenomen op basis van A1 | Oriëntatie | / | Audit, Nikola, artikelen |
| Wie kan mijn AI-app controleren? | Aangenomen op basis van A1 | Beoordelaar kiezen | /vibe-code-audit/ | Nikola, gepubliceerde artikelen, contact |
| Wie is Nikola Kasev? | Aangenomen | Expertise beoordelen | /over/ | Audit, demo, LinkedIn |
| Welke uitleg is beschikbaar? | Aangenomen | Onderwerp kiezen | /articles/ | Artikelen, audit |
| Hoe werkt automatisch reageren op vrachten? | Bestaande demo, zoekvraag aangenomen | Demonstratie bekijken | /demo/ | Contact, home |
| Is mijn app die ik met AI heb gebouwd veilig? | Thema gevonden bij A1 en Tweakers. Formulering aangenomen | Zelf zes controles doen | /articles/zelfgebouwde-ai-app-veilig/ | Audit, klanttest |
| Kan een klant gegevens van een ander zien? | Aangenomen op basis van B1 | Scheiding van accounts testen | /articles/klantgegevens-afschermen/ | Audit, zes controles |
| Hoe zet ik een app van mijn laptop online? | Aangenomen. Bij A3 is de vraag over een uitgeschakelde laptop gevonden | Hosting begrijpen | /articles/app-van-laptop-naar-web/ | Audit, zes controles |
| Wat kost een audit van een app? | Aangenomen. A6 gaat over AI-kosten | Offertes vergelijken | /articles/kosten-app-audit/ | Audit met concrete prijs |
| Is een app van Lovable of Claude veilig voor klantgegevens? | Kortere zoektermen gevonden. Volledige vraag aangenomen | Leveranciers vergelijken | Gereserveerd /articles/ai-en-klantgegevens/ | Zes controles, audit |
| Mag ik klantgegevens verwerken in een app die ik zelf heb gebouwd? | Privacy gevonden bij B1. AVG-vraag aangenomen | Juridische voorwaarden begrijpen | Gereserveerd /articles/avg-zelfgebouwde-app/ | Klanttest, technische audit |

De [25 vragen](../geo/questions.csv) hebben elk een broncode, status, doel en verwacht antwoord. De originele gesprekken blijven privé.

- A1, gesprek van december 2026, 02:52–03:15. De ondernemer twijfelt wie bij het dashboard kan.
- A2, 16:46. Claude heeft toegang tot meerdere mailboxen.
- A3, 63:48–64:43. De computer gaat uit en facturen kunnen zich tijdens afwezigheid opstapelen.
- A4, 55:30–56:30. Deelnemers bespreken overdracht van planning en herstel. Dit zijn afgeleide vragen.
- A5, 49:44–50:19. Een extern bureaublad beperkt de koppeling. De architectuurvraag is een aanname.
- A6, rond 91:50. Het gesprek gaat over de kosten van AI.
- B1, 18 augustus 2026, 03:00 en 20:51 plus correspondentie. De ondernemer bespreekt privacy, rechten en modeltraining.
- B2, hetzelfde gesprek. De combinatie van diensten beïnvloedt wie gegevens kan bereiken.
- B3, bezoek van 2 september 2026, 20:08. Deelnemers bespreken fictieve gegevens.
- B4, hetzelfde bezoek. Een medewerker controleert gegevens in het CRM.

De Nederlandse Google-suggesties leverden [is lovable veilig](https://suggestqueries.google.com/complete/search?client=firefox&hl=nl&gl=nl&q=is%20lovable%20) en [is claude veilig voor bedrijven](https://suggestqueries.google.com/complete/search?client=firefox&hl=nl&gl=nl&q=is%20claude%20veilig) op. De [discussie op Tweakers](https://gathering.tweakers.net/forum/list_messages/2352448) behandelt risico's van zelfgemaakte software. Dit bewijst geen zoekvolume. Er waren geen verifieerbare gegevens uit Mensen vragen ook of Search Console. Bewaar bij vervolgonderzoek per formulering de bron, datum en het land.

## Lokaal werken

Gebruik Node 24.12 of hoger in de projectmap.

~~~sh
npm ci
npm run check:preview
npm run check
npm run preview -- --host 127.0.0.1 --port 4324
~~~

Open http://127.0.0.1:4324/ of http://127.0.0.1:4324/vibe-code-audit/. Herbouw na wijzigingen. Voor direct zichtbare tekstwijzigingen gebruik je `npm run dev:site -- --ignore-lock` op poort 4322. De gedeelde video wordt pas bij de volledige build gekopieerd. De ontwerpgalerij start met `npm run dev:designs`.

De controle SEO and static HTML is verplicht op master door [de GitHub-regel](https://github.com/nikolakasev/nikolakasev.github.io/settings/rules/30458714). De controle vergelijkt de bestanden met de paginalijst en vraagt pagina's op via een lokale server. Ze controleert onder meer HTTP-statussen, de sitemap, negen botnamen, niet-werkende verwijzingen, ankers, bereikbaarheid binnen drie klikken, de tekst zonder scripts, JSON-LD, prijzen en tijdelijke teksten. De IndexNow-test gebruikt alleen nagebootste antwoorden. Lighthouse rapporteert mobiele scores onder 90 als waarschuwing.

## Een artikel publiceren

Voeg aan articles in site.config.ts een unieke slug, titel, beschrijving, publicatiedatum, wijzigingsdatum, afbeelding met werkelijke afmetingen, alt-tekst en secties toe. Gebruik een eigen lokale afbeelding. Controleer de feiten en de verwijzingen. Houd draft op true tot de tekst klaar is. Concepten worden helemaal weggelaten. Gebruik voor een openbare concept- of bedankpagina index false. Blokkeer deze pagina nooit in robots.txt omdat de crawler de noindex moet lezen.

Na publicatie krijgen de audit en het overzicht automatisch links. Elk artikel verwijst terug naar de audit. De pagina toont de auteur en beide datums. BlogPosting gebruikt diezelfde gegevens. Werk modified alleen bij als de inhoud echt wijzigt. Controleer ook de datum van een overzicht als een linktekst of verwijzing verandert. De bouwdatum verandert lastmod niet. Het overzicht wordt pas indexeerbaar bij het eerste artikel. De demo en foutpagina blijven buiten de sitemap.

## Publiceren op GitHub Pages

Volg het [stappenplan voor GitHub Pages](github-pages.md). Voeg de openbare token van Cloudflare Web Analytics toe als repositoryvariabele `PUBLIC_CF_BEACON`. Kies GitHub Actions als publicatiebron. Start na goedkeuring de workflow **Deploy GitHub Pages** handmatig op master. Controleer na afloop de drie taken build, deploy en verify.

Het script vergelijkt de oude en nieuwe sitemap en de inhoud van pagina's. Alleen nieuwe, gewijzigde of verwijderde URL's van het eigen domein gaan na de live controle naar IndexNow. Het openbare sleutelbestand dient als domeinbewijs. Een antwoord 200 of 202 garandeert geen indexering. Google gebruikt hiervoor de sitemap en Search Console.

## Zoekmachines na publicatie

1. Maak of open de domeinproperty algohusky.com in [Google Search Console](https://search.google.com/search-console). Verifieer via de door Google verstrekte TXT-waarde. Laat het record staan. Controleer of de instelling voor generatieve zoekfuncties opname toestaat. Dien https://algohusky.com/sitemap.xml in.
2. Inspecteer /, /vibe-code-audit/ en /over/ afzonderlijk. Test de live URL. Controleer opgehaalde HTML, indexeerbaarheid en de gekozen canonical. Vraag na een grote wijziging eenmalig indexering aan. Herhaal voor het eerste artikel en het overzicht.
3. Voeg dezelfde site toe aan [Bing Webmaster Tools](https://www.bing.com/webmasters/). Importeer de geverifieerde property of gebruik de verificatie van Bing. De bestaande Bing-metatag is behouden. Controleer de eigenaar. Dien de sitemap in en gebruik URL Inspection en Live URL voor dezelfde pagina's. Controleer ontvangen IndexNow-meldingen.

## Maandelijkse meting

Voer in de projectmap één keer per maand dezelfde opdracht uit. Zonder argument gebruikt het script de huidige UTC-maand.

~~~sh
npm run monthly -- 2026-12
~~~

1. Open geo/results/2026-12.csv als UTF-8 met komma's. Importeer id als tekst omdat de eerste negen nummers een voorloopnul hebben. Het bestand bevat 100 regels voor 25 vragen en vier producten. Git negeert de resultaten.
2. Kies dezelfde Nederlandse locatie, taal en zoekinstellingen als vorige maand. Open per vraag een nieuwe sessie zonder eerdere antwoorden. Gebruik de volledige vraag ongewijzigd. Kies bij Google steeds dezelfde zoekfunctie. Gebruik bij de drie assistenten een modus met webtoegang. Voeg geen bedrijfsnaam toe aan een merkloze vraag.
3. Vul date in als YYYY-MM-DD. Noteer in product de gebruikte zoekfunctie of modelversie. Vul mentioned met yes of no voor een naamsvermelding. Vul cited met yes of no voor een zichtbare bronlink naar algohusky.com. Open de bron en noteer de uiteindelijke URL bij url. Een gewone Google-hit kun je in notes zetten. Tel hem niet als AI-citatie.
4. Vergelijk elke bewering over AlgoHusky met de gepubliceerde pagina. Vul correct met yes, no of na als er geen toetsbare bewering is. Noteer een verkeerd bedrag, een beloofde reparatie of een verkeerde bron in notes. Laat een mislukte meting open en beschrijf de oorzaak. Noteer bij Google zonder AI-antwoord beide tellingen als no en correct als na.
5. Sla op als CSV en herhaal de opdracht. Het script overschrijft het bestaande bestand niet. Controleer per product 20 merkloze en vijf merkvragen. Rapporteer vermeldingen, citaties en juiste antwoorden met hun eigen noemer. Een uitkomst 0/0 betekent onvoldoende waarnemingen. Vergelijk absolute aantallen met de vorige maand omdat vijf merkvragen weinig waarnemingen zijn.
6. Exporteer in Search Console en Bing de Nederlandse zoekopdrachten, vertoningen, klikken en bestemmingspagina's over de vorige kalendermaand. Vergelijk dezelfde periode per bron. Onderzoek bij dubbele bestemmingen of de pagina's echt dezelfde vraag beantwoorden. Controleer de indexstatus en herhaal de autocomplete- en forumcontrole.
7. Kies in Cloudflare Web Analytics dezelfde periode, het hoofddomein en mobiele apparaten. Noteer per pagina het 75e percentiel voor LCP, INP en CLS als er voldoende metingen zijn. De doelen zijn onder 2,5 seconden, 200 milliseconden en 0,1. Een ontbrekende meting is geen nul.
8. Open in Web Analytics de dimensie **Referer**. Noteer per maand de herkenbare bezoeken via chatgpt.com, gemini.google.com, claude.ai, perplexity.ai en copilot.microsoft.com. Neem ook relevante subdomeinen mee. Ontbrekende verwijzers en geblokkeerde scripts veroorzaken ondertelling. Noteer ontbrekende meetgegevens als onbekend. Een bezoek bewijst geen citatie. Controleer citaties afzonderlijk met de vragenlijst.
9. Kies één verbetering op basis van een terugkerend fout antwoord, een gemiste vraag of een slechte mobiele meting. Noteer de wijzigingsdatum en de betrokken pagina. Herhaal de controle de volgende maand zonder de vragen stilzwijgend te wijzigen.

## Bronnen en afwijkingen van de eerste aannames

De onderstaande documentatie is op 24 december 2026 gecontroleerd.

- [Google over optimalisatie voor AI](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) en [instellingen voor generatieve AI](https://developers.google.com/search/docs/fundamentals/gen-ai-controls). Googlebot moet kunnen crawlen. Controleer ook de afzonderlijke toestemming in Search Console voor AI Overviews en AI Mode. [Google-Extended](https://developers.google.com/crawling/docs/google-extended) is een producttoken. Het beïnvloedt de positie in Google Search niet. Er was geen llms.txt in de onderzochte versie. Er is geen bestand toegevoegd.
- [Google over lastmod](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping), [profielpagina's](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [wijzigingen in zoekfuncties](https://developers.google.com/search/updates), [sitemaps](https://support.google.com/webmasters/answer/7451001) en [URL-inspectie](https://support.google.com/webmasters/answer/9012289). De vragen blijven zichtbaar voor lezers na het vervallen van uitgebreide FAQ-resultaten.
- [OpenAI](https://developers.openai.com/api/docs/bots) onderscheidt OAI-SearchBot, ChatGPT-User en GPTBot. Bij een gebruikersactie via ChatGPT-User zijn robotsregels mogelijk niet van toepassing. [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) onderscheidt Claude-SearchBot, Claude-User en ClaudeBot. Zoeken, gebruikersverzoeken en training zijn toegestaan.
- [Bingbot controleren](https://www.bing.com/webmasters/help/verify-bingbot-2195837f), [website verifiëren](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b), [URL-inspectie](https://www.bing.com/webmasters/help/url-inspection-55a30305), [IndexNow bij Bing](https://www.bing.com/indexnow/getstarted) en [het protocol](https://www.indexnow.org/documentation). Bingbot heeft toegang. robots.txt bevat geen snippetbeperking.
- Op 25 december 2026 zijn de instructies voor [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) en [Cloudflare Web Analytics voor externe websites](https://developers.cloudflare.com/web-analytics/get-started/) gecontroleerd. De [dimensie Referer](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/) toont de verwijzende hostnaam. Gebruik de [Core Web Vitals](https://developers.cloudflare.com/web-analytics/data-metrics/core-web-vitals/) voor de mobiele metingen.

## Resultaat en openstaande controles

De lokale productiecontrole vond zes door Astro gebouwde pagina’s en drie indexeerbare adressen. Het extra bestand demo.html verwijst naar de vrachtendemo. De preview had nul indexeerbare pagina’s. De mobiele laboratoriummeting in GitHub Actions geeft een indicatie van de prestaties. Voor de werkelijke laadtijden zijn bezoekersmetingen nodig.

De bestaande GitHub Pages-instellingen zijn gecontroleerd. De nieuwe publicatieworkflow is nog niet op productie uitgevoerd. De werking van de beacon, de meetgegevens, de indexering en de citaties zijn nog onbevestigd. Er was geen toegang tot Search Console of Bing Webmaster Tools.

De eigenaar kan in deze volgorde verder.

1. Controleer de voorbeeldpagina’s en het aanbod. Stel de publieke token van Cloudflare Web Analytics in.
2. Kies bij de eerste publicatie GitHub Actions als bron. Keur de PR goed en start na samenvoegen de workflow op master.
3. Controleer het domein, HTTPS, de oude links en de Web Analytics-meting.
4. Verifieer beide zoekaccounts en dien de sitemap in. Start de maandmeting. Gebruik de vier opzetten om de eerste stukken te laten schrijven en inhoudelijk te beoordelen.
