export const origin = "https://algohusky.com";
export const company = {
  name: "AlgoHusky",
  legalName: "AlgoHusky B.V.",
  city: "Haarlem",
  country: "Nederland",
  kvk: "86983644",
  vat: "NL004335341.B.60",
  logo: "/images/algohusky-logo.svg",
  email: "nikola@algohusky.com",
  founder: "Nikola Kasev",
  linkedin: "https://www.linkedin.com/in/nikolakasev/",
  topics: [
    "Softwarearchitectuur",
    "Beveiliging van webapps",
    "Procesautomatisering met AI",
  ],
};
export const audit = {
  name: "Vibe code audit",
  path: "/vibe-code-audit/",
  price: 495,
  currency: "EUR",
  minutes: 90,
  delivery: "drie werkdagen",
  description:
    "Nikola Kasev beoordeelt de beveiliging en architectuur van één werkproces in je AI-app. Je krijgt een schriftelijk actieplan binnen drie werkdagen.",
};
export const planned = [
  "Is je zelfgebouwde AI-app veilig? Zes dingen die je zelf kunt controleren",
  "Kan een klant de gegevens van een ander zien? Zo test je het",
  "Van je laptop naar het web. Wat moet je regelen?",
  "Wat kost een audit van een app en wat krijg je ervoor?",
];
export type Article = {
  slug: string;
  title: string;
  description: string;
  published: string;
  modified: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  draft: boolean;
  sections: { heading: string; text: string }[];
};
export const articles: Article[] = [];
export const published = articles.filter((a) => !a.draft);
export type Page = {
  label: string;
  title: string;
  description: string;
  modified: string;
  index: boolean;
  article?: Article;
};
export const pages: Record<string, Page> = {
  "/": {
    label: "Home",
    title: "Hulp bij je zelfgebouwde AI-app voor het mkb | AlgoHusky",
    description:
      "Heb je als ondernemer met AI een app of dashboard gebouwd? AlgoHusky in Haarlem helpt je beoordelen of je er met klantgegevens op kunt vertrouwen.",
    modified: "2026-12-24",
    index: true,
  },
  [audit.path]: {
    label: audit.name,
    title: "Vibe code audit voor je AI-app of dashboard | AlgoHusky",
    description: audit.description,
    modified: "2026-12-24",
    index: true,
  },
  "/over/": {
    label: "Over Nikola",
    title: "Nikola Kasev, oprichter en beoordelaar | AlgoHusky",
    description:
      "Maak kennis met Nikola Kasev uit Haarlem. Lees hoe hij samen met ondernemers hun AI-app beoordeelt en welke informatie je daarvoor nodig hebt.",
    modified: "2026-12-25",
    index: true,
  },
  "/articles/": {
    label: "Artikelen",
    title: "Artikelen over veilige AI-apps voor ondernemers | AlgoHusky",
    description:
      "Lees welke onderwerpen AlgoHusky behandelt over zelfgebouwde apps, toegang tot klantgegevens, hosting en de kosten van een audit.",
    modified: "2026-12-24",
    index: published.length > 0,
  },
  "/demo/": {
    label: "Vrachtendemo",
    title: "Demo van automatisch reageren op vrachten | AlgoHusky",
    description:
      "Bekijk hoe een transportbedrijf op nieuwe vrachten kan reageren zonder dat een planner het vrachtplatform steeds hoeft te controleren.",
    modified: "2026-12-24",
    index: false,
  },
  "/404.html": {
    label: "Pagina niet gevonden",
    title: "Pagina niet gevonden | AlgoHusky",
    description:
      "Deze pagina bestaat niet. Ga terug naar de homepage of lees wat de Vibe code audit inhoudt.",
    modified: "2026-12-24",
    index: false,
  },
};
for (const article of published) {
  const path = "/articles/" + article.slug + "/";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(article.slug) || pages[path])
    throw Error("Invalid article slug " + path);
  pages[path] = {
    label: article.title,
    title: article.title + " | AlgoHusky",
    description: article.description,
    modified: article.modified,
    index: true,
    article,
  };
  for (const key of ["/articles/", audit.path]) {
    if (pages[key].modified < article.published)
      pages[key].modified = article.published;
  }
}
