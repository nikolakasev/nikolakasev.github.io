import { audit } from "../site.config";
export const price = audit.price;
export const editions = [
  {
    name: "Wachtwoorden",
    title: "Een wachtwoord in een gedeeld bestand",
    story:
      "Je hebt een koppeling met je mailbox gemaakt. Het wachtwoord staat in het bestand met de instellingen. Een collega krijgt een kopie om de naam van een map te wijzigen.",
    result:
      "We bekijken hoe je de instellingen kunt delen zonder het wachtwoord mee te sturen. Ook gaan we na welke rechten de koppeling echt nodig heeft.",
    finding: "Het bestand bevat zowel de mapnaam als het wachtwoord.",
    risk: "Iedereen met een kopie kan het wachtwoord lezen.",
    action:
      "Wijzig het gedeelde wachtwoord. Bewaar het nieuwe wachtwoord apart in een beveiligde kluis voor de koppeling.",
  },
  {
    name: "Datalekken",
    title: "De kopie die blijft staan",
    story:
      "Een automatisering slaat elke bijlage op in een gedeelde map. De boekhouding haalt de factuur daar op. Ook na het boeken blijft de pdf in de map staan.",
    result:
      "We bekijken wie de map kan openen en welke kopieën nodig zijn. We controleren ook of er klantgegevens in foutmeldingen of bij een externe AI-dienst terechtkomen.",
    finding: "De hele verkoopafdeling kan de tijdelijke map openen.",
    risk: "Collega’s kunnen facturen met klantgegevens inzien die ze voor hun werk niet nodig hebben.",
    action:
      "Beperk de toegang tot de map. Spreek af wanneer de tijdelijke kopie weg mag.",
  },
  {
    name: "Architectuur",
    title: "Dezelfde berekening op twee plekken",
    story:
      "Je bouwt een app die een offertebedrag berekent. Het scherm en de pdf tonen dezelfde prijs. Dan pas je een tarief aan. De prijs op het scherm verandert, maar het bedrag in de pdf blijft gelijk.",
    result:
      "We bekijken waar de rekenregels staan en of je ze los van het scherm kunt testen. Zo kun je nagaan wat er bij een tariefwijziging gebeurt.",
    finding: "Het scherm en de pdf berekenen de prijs ieder apart.",
    risk: "Bij een tariefwijziging kan de klant een ander bedrag zien dan jij.",
    action:
      "Gebruik één berekening voor beide weergaven. Controleer met een voorbeeldofferte of de bedragen overeenkomen.",
  },
  {
    name: "Online beveiliging",
    title: "Een klantenportaal met gedeelde opslag",
    story:
      "Een ondernemer bouwt met AI een portaal voor facturen. Elke klant ziet na het inloggen een eigen overzicht. De documenten staan in dezelfde opslagruimte.",
    result:
      "We bekijken hoe het portaal bepaalt welke documenten een klant mag openen. We vergelijken de toegangsregels in de code met de instellingen van de opslag.",
    finding:
      "Het portaal controleert bij het downloaden alleen of iemand is ingelogd.",
    risk: "Een klant kan mogelijk een factuur van een ander bedrijf inzien.",
    action:
      "Laat de toepassing bij elke download controleren of de factuur bij het account hoort.",
  },
];
export const variants = [
  "Vakantie",
  "Drie kolommen",
  "Dossier",
  "Voorbeeldrapport",
  "Vraag en antwoord",
];
export const checks = [
  [
    "Ik weet niet waar de wachtwoorden staan.",
    "Controleer wie de instellingen van je koppeling kan bekijken. Houd de wachtwoorden zelf verborgen.",
  ],
  [
    "De koppeling gebruikt mijn eigen account.",
    "Vergelijk de rechten van je account met wat de taak moet kunnen.",
  ],
  [
    "Ik weet niet welke gegevens AI ontvangt.",
    "Volg een fictieve aanvraag en kijk welke velden de koppeling doorstuurt.",
  ],
  [
    "Ik weet niet wie de tijdelijke bestanden kan lezen.",
    "Controleer de toegangsrechten van de map waarin de bestanden terechtkomen.",
  ],
  [
    "Na een fout start ik alles opnieuw.",
    "Ga na welke stappen al klaar waren voordat je een taak herhaalt.",
  ],
];
export const questions = [
  [
    "Wat vertelt de audit me over de AVG?",
    "We brengen in kaart welke persoonsgegevens je toepassing verwerkt, wie erbij kan en welke diensten ze ontvangen. Je krijgt technische aandachtspunten voor je AVG-beoordeling. Een juridisch oordeel over naleving valt buiten de audit.",
  ],
  [
    "Wat als mijn automatisering al online staat?",
    "De audit omvat dan ook een dreigingsanalyse en een secure code review van het gekozen werkproces. Zorg dat je de relevante code en hostinginstellingen kunt laten zien. Als je platform geen broncode toont, vermelden we welke controles daardoor niet mogelijk zijn.",
  ],
  [
    "Moet ik mijn wachtwoorden of API-sleutels laten zien?",
    "Nee. Houd wachtwoorden en API-sleutels verborgen. We kijken waar je ze bewaart en wie erbij kan. Gebruik fictieve klantgegevens tijdens het schermdelen.",
  ],
  [
    "Hoe kan mijn automatisering een datalek veroorzaken?",
    "Een taak kan bijvoorbeeld een bijlage naar de verkeerde ontvanger sturen. Een foutmelding kan ook klantgegevens opslaan op een plek waar anderen ze kunnen lezen. We volgen één voorbeeld door de gekoppelde systemen.",
  ],
  [
    "Hoe beoordelen jullie de architectuur?",
    "We bekijken hoe je de taken over de onderdelen hebt verdeeld. Waar blijft de voortgang bewaard? Wat gebeurt er als één dienst uitvalt? We gaan na of je een onderdeel kunt aanpassen zonder de rest opnieuw te bouwen.",
  ],
  [
    "Kan ik de automatisering laten draaien als ik op vakantie ben?",
    "We kijken welke taken stoppen als je computer uitstaat. Een dashboard kan bijvoorbeeld alle facturen tonen terwijl de e-mails nog als concept klaarstaan. We gaan na wie de verzending kan overnemen en hoe je voorkomt dat facturen zich opstapelen.",
  ],
  [
    "Is dit een volledige beveiligingstest?",
    "Nee. In 90 minuten beoordelen we wat je op je scherm kunt laten zien. We voeren geen penetratietest uit. Het actieplan benoemt ook wat we niet konden controleren en waar verder onderzoek nodig is.",
  ],
  [
    "Wat kost de audit?",
    `Je betaalt eenmalig €${audit.price} excl. btw voor één werkproces. Je krijgt binnen ${audit.delivery} een schriftelijk actieplan. Aanpassingen aan je automatisering vallen buiten deze prijs.`,
  ],
  [
    "Kan ik de verbeteringen zelf uitvoeren?",
    "Bij elke actie staat wie die kan uitvoeren. Je kunt bijvoorbeeld zelf maprechten aanpassen. Voor een wijziging aan de code kun je apart een offerte aanvragen.",
  ],
];
