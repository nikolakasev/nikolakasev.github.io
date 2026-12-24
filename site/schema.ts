import { audit, company, origin, pages } from "../site.config.ts";

export function graph(path: string, crumbs: string[]) {
  const url = origin + path;
  const organization = { "@id": origin + "/#organization" };
  const website = { "@id": origin + "/#website" };
  const founder = { "@id": origin + "/over/#nikola" };
  const webPage = { "@id": url + "#webpage" };
  const { article, title, description } = pages[path];
  const entities: Record<string, unknown>[] = [
    {
      ...organization,
      "@type": "Organization",
      name: company.name,
      legalName: company.legalName,
      url: origin + "/",
      logo: origin + company.logo,
      email: company.email,
      vatID: company.vat,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "KvK",
        value: company.kvk,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: company.city,
        addressCountry: "NL",
      },
      founder,
    },
    {
      ...website,
      "@type": "WebSite",
      name: company.name,
      url: origin + "/",
      inLanguage: "nl-NL",
      publisher: organization,
    },
    {
      ...founder,
      "@type": "Person",
      name: company.founder,
      url: origin + "/over/",
      ...(path === "/over/"
        ? { sameAs: [company.linkedin], knowsAbout: company.topics }
        : {}),
    },
    {
      ...webPage,
      "@type": path === "/over/" ? "ProfilePage" : "WebPage",
      url,
      name: title,
      description,
      isPartOf: website,
      inLanguage: "nl-NL",
      ...(path === "/over/" ? { mainEntity: founder } : {}),
      ...(crumbs.length ? { breadcrumb: { "@id": url + "#breadcrumb" } } : {}),
    },
  ];
  if (crumbs.length)
    entities.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: crumbs.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: pages[p].label,
        item: origin + p,
      })),
    });
  if (path === audit.path)
    entities.push({
      "@type": "Service",
      "@id": url + "#service",
      name: audit.name,
      url,
      description,
      mainEntityOfPage: webPage,
      provider: organization,
      areaServed: company.country,
      offers: {
        "@type": "Offer",
        "@id": url + "#offer",
        url,
        price: audit.price,
        priceCurrency: audit.currency,
        priceSpecification: {
          "@type": "PriceSpecification",
          price: audit.price,
          priceCurrency: audit.currency,
          valueAddedTaxIncluded: false,
        },
      },
    });
  if (article)
    entities.push({
      "@type": "BlogPosting",
      "@id": url + "#article",
      headline: article.title,
      mainEntityOfPage: webPage,
      author: founder,
      publisher: organization,
      datePublished: article.published,
      dateModified: article.modified,
      image: origin + article.image,
      inLanguage: "nl-NL",
    });
  return { "@context": "https://schema.org", "@graph": entities };
}
