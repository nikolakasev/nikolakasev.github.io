# AlgoHusky vindbaar maken en citaties meten

Gecontroleerd op 24 december 2026. De nieuwe site staat op de ontwikkeltak. De controle van algohusky.com vond de bestaande GitHub Pages-site. Er is geen DNS-wijziging gedaan.

## Fase 1

1. Controleer het huidige domein, robots.txt, sitemap, oude links, toegang tot accounts en de actuele documentatie.
2. Kies één vraag per pagina. Gebruik de twee klantgesprekken voor de vragenlijst. Houd aannames apart.
3. Bouw de goedgekeurde Nederlandse pagina's als statische HTML. Houd de ontwerpvarianten buiten de publicatie.
4. Test links, bereikbaarheid, metadata, gestructureerde gegevens, redirects en zichtbare prijzen op elke pull request.
5. Controleer een apart voorbeeld op Cloudflare Pages. Keur het domein en de productie-instellingen afzonderlijk goed.
6. Vergelijk na publicatie de live inhoud met de build. Meld wijzigingen bij IndexNow. Meet elke maand verwijzingen, citaties en feitelijke fouten.

## Wat er verandert

GitHub Pages gebruikt de hoofdmap van master. De bestaande sitemap vermeldt alleen de homepage met 26 januari 2025 als wijzigingsdatum. De oude homepage is ook bereikbaar via /index.html. Cloudflare krijgt uitsluitend dist/. De oude HTML en de ontwerpvarianten in src/pages blijven buiten die map.

De homepage helpt ondernemers bepalen of AlgoHusky bij hun vraag past. De enige bevestigde dienst in dit plan is de Vibe code audit. Nikola beoordeelt één werkproces in 90 minuten voor €495 excl. btw. De klant betaalt voor het boeken. Het schriftelijke actieplan volgt binnen drie werkdagen. Reparaties vallen buiten de opdracht. Bij hosting bekijkt Nikola ook dreigingen en beschikbare broncode. De pagina benoemt beperkingen bij ontbrekende toegang. Hosting is een artikelonderwerp. Er is geen tweede aanbod verzonnen.

De knop Mail Nikola opent een e-mail. Er is nog geen betaal- of boekingspagina voor de audit. Daarom meten we geen boekingen of klikken op die knop. De bestaande agendalink in de transportdemo hoort bij een andere afspraak. Zodra boeken beschikbaar is, kan een eigen tussenroute per bronpagina een teller verhogen en doorsturen naar een vaste boekingslink. Vraag vooraf toestemming voor een nieuwe tracker.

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
npm run edge
~~~

Open http://127.0.0.1:4323/ of http://127.0.0.1:4323/vibe-code-audit/. Wrangler leest dist/. Herbouw na wijzigingen. Voor direct zichtbare tekstwijzigingen gebruik je npm run dev:site op poort 4322. De gedeelde video wordt pas bij de volledige build gekopieerd. De ontwerpgalerij start met npm run dev:designs.

De controle SEO and static HTML is verplicht op master door [de GitHub-regel](https://github.com/nikolakasev/nikolakasev.github.io/settings/rules/30458714). De controle vergelijkt de bestanden met de paginalijst en vraagt pagina's op via een lokale server en de gegenereerde Worker. Ze controleert onder meer HTTP-statussen, de sitemap, negen botnamen, niet-werkende verwijzingen, ankers, bereikbaarheid binnen drie klikken, de tekst zonder scripts, JSON-LD, prijzen en tijdelijke teksten. Een aparte test simuleert een onbeschikbare database. De IndexNow-test gebruikt alleen nagebootste antwoorden. Lighthouse rapporteert mobiele scores onder 90 als waarschuwing.

## Een artikel publiceren

Voeg aan articles in site.config.ts een unieke slug, titel, beschrijving, publicatiedatum, wijzigingsdatum, afbeelding met werkelijke afmetingen, alt-tekst en secties toe. Gebruik een eigen lokale afbeelding. Controleer de feiten en de verwijzingen. Houd draft op true tot de tekst klaar is. Concepten worden helemaal weggelaten. Gebruik voor een openbare concept- of bedankpagina index false. Blokkeer deze pagina nooit in robots.txt omdat de crawler de noindex moet lezen.

Na publicatie krijgen de audit en het overzicht automatisch links. Elk artikel verwijst terug naar de audit. De pagina toont de auteur en beide datums. BlogPosting gebruikt diezelfde gegevens. Werk modified alleen bij als de inhoud echt wijzigt. Controleer ook de datum van een overzicht als een linktekst of verwijzing verandert. De bouwdatum verandert lastmod niet. Het overzicht wordt pas indexeerbaar bij het eerste artikel. De demo en foutpagina blijven buiten de sitemap. Controleer bij uitbreiding de [limiet voor Pages-routes](https://developers.cloudflare.com/pages/functions/routing/) omdat elke pagina ook aliassen krijgt.

## Cloudflare klaarzetten

Volg bij de eerste publicatie het [stappenplan voor Cloudflare Pages](cloudflare-deployment.md). Controleer eerst DNSSEC omdat een oud DS-record na de verhuizing de website en e-mail onbereikbaar kan maken.

1. Voeg in [GitHub Actions](https://github.com/nikolakasev/nikolakasev.github.io/settings/secrets/actions) de secrets CLOUDFLARE_ACCOUNT_ID en CLOUDFLARE_API_TOKEN toe. Beperk het token tot Pages bewerken voor het juiste account. Deel geen token in de repository. Zet de Actions-variabele PAGES_PREVIEW op enabled voor de volgende push op feat/seo-geo. Na samenvoegen kun je de workflow Pages ook handmatig met preview starten.
2. De workflow maakt zo nodig het Direct Upload-project algohusky met productietak master. De voorbeeldtak heet seo-preview. De controle vergelijkt de uitgegeven pages.dev-URL met de lokale build. Controleer op elke voorbeeldpagina noindex in de HTML en X-Robots-Tag in de respons. Controleer dat de sitemap leeg is en dat geen beacon laadt. Een preview is openbaar. Gebruik uitsluitend fictieve gegevens.
3. Maak binnen het gratis D1-abonnement algohusky-referrals. Voer [schema.sql](../cloudflare/schema.sql) in de D1-console uit. Koppel de database in Pages bij de productie-instellingen als REFERRALS. Kies bij overschrijding van de Functions-limiet voor fail open zodat statische inhoud bereikbaar blijft. De teller en de Worker-redirects kunnen dan tijdelijk uitvallen. Controleer het verbruik. Schakel geen betaald abonnement in.
4. Voeg algohusky.com toe in Web Analytics. Kies **Enable with JS Snippet installation**. Kopieer alleen de openbare tokenwaarde uit data-cf-beacon naar de GitHub Actions-variabele PUBLIC_CF_BEACON. Gebruik geen tweede automatische injectie via Pages, Zaraz of de zone. Controleer of Nederlandse bezoeken binnen de gekozen instelling vallen. Controleer in de browser één beacon.min.js en de verzending van de meting. Controleer ook de privacytekst bij /over/#statistieken.
5. Schakel Cloudflare Managed robots.txt en Block AI bots uit voor deze zone. Controleer in AI Crawl Control dat de gewenste crawlers toegang krijgen. Controleer Security Events, WAF-regels, botinstellingen, snelheidslimieten en challenges op geblokkeerde verzoeken. Gebruik geverifieerde botsignalen voor uitzonderingen omdat iedereen een User-Agent kan instellen. Laat normale beveiligingsregels actief. Voorkom ongewenste HTML-aanpassingen zoals e-mailverhulling en extra scripts.
6. Regel vóór de domeinovergang de Cloudflare-zone voor het hoofddomein. Vergelijk alle DNS-records, inclusief mail en verificatie, met de huidige zone. Bewaar de oude instellingen voor herstel. Een apex op Pages vereist de Cloudflare-nameservers. Wijzig de nameservers en het domein uitsluitend na aparte toestemming.
7. Maak voor de uiteindelijke publicatie een GitHub-omgeving production met een verplichte beoordelaar als het account dit ondersteunt. Controleer de preview. Na akkoord op de overgang kan de PR naar master. Zet CUTOVER_APPROVED op yes. Start Pages op master met production. De workflow bewaart de gewijzigde URL's als indexnow-changes en uploadt dist/. Deze workflow wijzigt geen DNS.
8. Koppel bij de eerste publicatie het domein via Pages → Custom domains. Controleer de certificaten. Maak een geproxied www-record en een 301-regel voor www naar https://algohusky.com met behoud van pad en query. Stuur HTTP ook met 301 naar HTTPS. Redirect uitsluitend de exacte productiehost van pages.dev naar het hoofddomein. Laat subdomeinen van previews ongemoeid. Controleer /index.html naar / en /demo.html naar /demo/. Controleer dat /onbekende-pagina/ een echte 404 geeft.
9. De workflow wacht maximaal ongeveer 15 minuten op de domeincontrole. Bij vertraging blijft de melding uit. Bewaar het artefact van de eerste poging. Vergelijk dezelfde commit met dezelfde PUBLIC_CF_BEACON via npm run check en node scripts/release.mjs verify. Gebruik bij een vertraagde overgang de bewaarde lijst voor de eerste melding. Voer geen tweede publicatie uit om de oude lijst te reconstrueren omdat de live inhoud dan al gelijk kan zijn. Zet CUTOVER_APPROVED na de overgang terug op no.
10. Controleer in Security Events de echte verzoeken van zoekmachines. Controleer robots.txt en sitemap.xml rechtstreeks. Test ook de PDF, logo en video. Herstel bij problemen de vorige Pages-versie of de bewaarde DNS-instellingen. Laat GitHub Pages beschikbaar totdat de nieuwe site is gecontroleerd.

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
7. Kies in Cloudflare Web Analytics dezelfde periode, het hoofddomein en mobiele apparaten. Noteer per pagina het 75e percentiel voor LCP, INP en CLS als er voldoende metingen zijn. De doelen zijn onder 2,5 seconden, 200 milliseconden en 0,1. Een ontbrekende meting is geen nul. Controleer de vijf verwijzers ook in de dimensie Referrer.
8. Voer [monthly.sql](../cloudflare/monthly.sql) uit in de D1-console voor de vorige volledige UTC-maand. Sommeer requests per source en path. De vijf bronnen zijn chatgpt.com, gemini.google.com, claude.ai, perplexity.ai en copilot.microsoft.com. De Worker bewaart per dag en pagina alleen de bronnaam en de teller. Hij bewaart geen IP-adres, volledige verwijzende URL, query of bezoeker-ID in D1. Ontbrekende verwijzers veroorzaken ondertelling. Herladen, bots en nagemaakte verwijzers kunnen extra verzoeken opleveren. Rapporteer deze cijfers als verzoeken met een herkenbare verwijzer. Ze meten geen unieke personen. Tel ze niet op bij Web Analytics.
9. Kies één verbetering op basis van een terugkerend fout antwoord, een gemiste vraag of een slechte mobiele meting. Noteer de wijzigingsdatum en de betrokken pagina. Herhaal de controle de volgende maand zonder de vragen stilzwijgend te wijzigen.

## Bronnen en afwijkingen van de eerste aannames

De onderstaande documentatie is op 24 december 2026 gecontroleerd.

- [Google over optimalisatie voor AI](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) en [instellingen voor generatieve AI](https://developers.google.com/search/docs/fundamentals/gen-ai-controls). Googlebot moet kunnen crawlen. Controleer ook de afzonderlijke toestemming in Search Console voor AI Overviews en AI Mode. [Google-Extended](https://developers.google.com/crawling/docs/google-extended) is een producttoken. Het beïnvloedt de positie in Google Search niet. Er was geen llms.txt in de onderzochte versie. Er is geen bestand toegevoegd.
- [Google over lastmod](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping), [profielpagina's](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [wijzigingen in zoekfuncties](https://developers.google.com/search/updates), [sitemaps](https://support.google.com/webmasters/answer/7451001) en [URL-inspectie](https://support.google.com/webmasters/answer/9012289). De vragen blijven zichtbaar voor lezers na het vervallen van uitgebreide FAQ-resultaten.
- [OpenAI](https://developers.openai.com/api/docs/bots) onderscheidt OAI-SearchBot, ChatGPT-User en GPTBot. Bij een gebruikersactie via ChatGPT-User zijn robotsregels mogelijk niet van toepassing. [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) onderscheidt Claude-SearchBot, Claude-User en ClaudeBot. Zoeken, gebruikersverzoeken en training zijn toegestaan.
- [Bingbot controleren](https://www.bing.com/webmasters/help/verify-bingbot-2195837f), [website verifiëren](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b), [URL-inspectie](https://www.bing.com/webmasters/help/url-inspection-55a30305), [IndexNow bij Bing](https://www.bing.com/indexnow/getstarted) en [het protocol](https://www.indexnow.org/documentation). Bingbot heeft toegang. robots.txt bevat geen snippetbeperking.
- Cloudflare beschrijft [crawlers beheren](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/), [WAF-regels](https://developers.cloudflare.com/ai-crawl-control/configuration/ai-crawl-control-with-waf/), [managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) en [AI-bots blokkeren](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/). Een Allow-regel in het bestand geeft geen garantie dat de firewall een verzoek doorlaat.
- Cloudflare beschrijft [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/), [de API voor projecten](https://developers.cloudflare.com/api/resources/pages/subresources/projects/methods/create/), [deployments vanuit CI](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/), [404-afhandeling](https://developers.cloudflare.com/pages/configuration/serving-pages/), [previews](https://developers.cloudflare.com/pages/configuration/preview-deployments/), [domeinen](https://developers.cloudflare.com/pages/configuration/custom-domains/) en [doorsturen naar het eigen domein](https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/).
- Cloudflare beschrijft [databasekoppelingen](https://developers.cloudflare.com/pages/functions/bindings/), [D1-limieten en prijzen](https://developers.cloudflare.com/d1/platform/pricing/), [Web Analytics installeren](https://developers.cloudflare.com/web-analytics/get-started/), [Web Analytics en privacy](https://developers.cloudflare.com/web-analytics/faq/), [dimensies](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/) en [Core Web Vitals](https://developers.cloudflare.com/web-analytics/data-metrics/core-web-vitals/).

## Resultaat en openstaande controles

De lokale productiecontrole vond zes HTML-bestanden en drie indexeerbare pagina's. De preview had nul indexeerbare pagina's. De lokale Pages-server gaf 301 voor de twee oude HTML-adressen en 404 voor een onbekend pad. De zes pagina's pasten zonder JavaScript bij 390, 768 en 1440 pixels. De [mobiele laboratoriummeting](https://github.com/nikolakasev/nikolakasev.github.io/actions/runs/51680219544) gaf 95 voor de homepage en 100 voor de audit en het profiel. De meting omvatte geen echte bezoekers.

Er was geen toegang tot het Cloudflare-account, Search Console of Bing Webmaster Tools. De nieuwe site is nog niet live. De vergelijking met de huidige site stopt al bij robots.txt. Geen IndexNow-bericht is extern verstuurd. De werking van het echte project, verificatie van domeinen, live firewallregels, de beacon, D1, mobiele veldmetingen, indexering, citaties en omzet zijn nog onbevestigd. Het maandbestand bevat alleen lege observaties.

De eigenaar kan in deze volgorde verder.

1. Geef het project toegang via de twee GitHub-secrets en activeer de preview. Houd de productie-instelling uit.
2. Controleer de voorbeeldpagina's, het aanbod en de privacytekst. Bevestig eventueel een openbaar bedrijfsprofiel. Richt Web Analytics en D1 in.
3. Keur het publicatiemoment en de DNS-overgang afzonderlijk goed. Controleer vooraf of mail en andere DNS-records behouden blijven.
4. Verifieer beide zoekaccounts en dien de sitemap in. Start de maandmeting. Gebruik de vier opzetten om de eerste stukken te laten schrijven en inhoudelijk te beoordelen.
