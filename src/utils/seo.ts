import {
  AUSTRALIAN_DELIVERY_REGIONS,
  AUSTRALIAN_SEO_KEYWORDS,
  BLOG_ARTICLES,
  CATEGORY_SEO_DIRECTORY,
  CONTAINER_PRODUCTS,
  FAQ_ITEMS,
  getCategoryMetaBySlug,
} from '../data/catalog';
import { PageRoute } from '../types';

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(url: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

function setDynamicJsonLd(schemaObj: Record<string, unknown>) {
  const scriptId = 'dynamic-route-schema';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObj);
}

const AU_AREA_SERVED = [
  'Australia',
  'Perth',
  'Perth WA',
  'Fremantle',
  'Bunbury',
  'Kalgoorlie',
  'Western Australia',
  'Melbourne',
  'Victoria',
  'Geelong',
  'Bendigo',
  'Ballarat',
  'Adelaide',
  'South Australia',
  'Brisbane',
  'Queensland',
  'Gold Coast',
  'Sunshine Coast',
  'Toowoomba',
  'Townsville',
  'Mackay',
  'Rockhampton',
  'Bundaberg',
  'Cairns',
  'Sydney',
  'Newcastle',
  'Wollongong',
  'Central Coast',
  'New South Wales',
  'Darwin',
  'Alice Springs',
  'Northern Territory',
  'Hobart',
  'Launceston',
  'Tasmania',
  'Canberra',
  'Australian Capital Territory',
];

export function applyRouteSeo(route: PageRoute): void {
  const origin = window.location.origin;
  const canonicalUrl = `${origin}${window.location.pathname}`;
  setCanonicalLink(canonicalUrl);
  setMetaTag('property', 'og:url', canonicalUrl);

  const allKeywordsString = AUSTRALIAN_SEO_KEYWORDS.join(', ');
  let title = 'Shipping Containers for Sale & Hire Australia | AIMSHIPPINGCONTAINERSPRO';
  let description =
    'Buy or hire new one-trip & mini shipping containers (5ft, 9ft, 10ft, 12ft, 20ft, 40ft), rental hire from $22/wk, forklift attachments from $249, transportable site offices & dongas from $5,500, and container homes from $19,900 inc. GST Australia-wide.';
  let keywords = allKeywordsString;
  let ogImagePath = '/assets/aistudio/20ft1_933b04b0.jpeg';
  let ogImageAlt =
    'New one-trip shipping containers, transportable buildings, forklift cranes & container homes for sale Australia-wide';

  let schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    keywords,
    inLanguage: 'en-AU',
    url: canonicalUrl,
    about: AUSTRALIAN_DELIVERY_REGIONS.map((r) => ({
      '@type': 'Place',
      name: r.citiesCovered,
    })),
  };

  if (route.name === 'shop') {
    const slugMeta = getCategoryMetaBySlug(route.categorySlug);

    if (slugMeta) {
      title = `${slugMeta.seoTitle} | AIMSHIPPINGCONTAINERSPRO`;
      description = slugMeta.seoDescription;
      keywords = `${slugMeta.targetKeywords}, ${allKeywordsString}`;
      ogImagePath = slugMeta.image;
      ogImageAlt = slugMeta.imageAlt;
    } else if (route.category === 'new-containers') {
      title = 'New & Mini Shipping Containers for Sale Australia | 5ft, 9ft, 10ft, 12ft, 20ft & 40ft';
      description =
        'Buy new one-trip & mini containers: 5ft $2,200, 9ft Door & Window $4,500, 10ft $4,900, 12ft Roller Door $5,200, 20ft $5,500, and 40ft HC $7,500 AUD inc. GST.';
    } else if (route.category === 'container-homes') {
      title = 'Container Homes, Granny Flats & Cabins Australia | From $19,900 inc GST';
      description =
        'Australia\'s most affordable shipping container homes, granny flats & cabins: 20ft Cabin $19,900 inc. GST and 40ft 1-Bedroom Timber-Lined Home $29,900 inc. GST.';
    } else if (route.category === 'container-hire') {
      title = 'Shipping Container Hire & Rental Australia | 10ft $22/wk, 20ft $27/wk, 40ft $42/wk';
      description =
        'Shipping container rental and hire across Australia: 10ft from $22/wk, 20ft from $27/wk, and 40ft from $42/wk ex GST.';
    } else if (route.category === 'forklift-attachments') {
      title = 'Forklift Crane, Attachments & Container Ramps for Sale Australia';
      description =
        'Forklift Crane ($1,200 inc. GST), forklift container loading ramps ($990–$2,750), tyne extension slippers ($385–$829), crane jibs ($600–$1,399), safety man cages ($990), tipping bins ($1,299) & sweepers ($249) inc. GST.';
    } else if (route.category === 'transportable-buildings') {
      title =
        'Transportable Buildings, Site Offices, Double Toilets, Pods & Dongas Australia';
      description =
        'Buy transportable buildings in Perth, Melbourne, Brisbane, Sydney & Adelaide: double transportable toilet units ($5,500), folding & insulated transportable office site ($6,200–$10,500), glazed office site ($7,500), glass-front sales office pods ($16,500) & dongas ($13,750–$18,990) inc. GST.';
    } else {
      title = 'Buy & Hire Shipping Containers Australia | Prices, Sizes & Depots';
      description =
        'Compare all shipping container prices across Perth WA, Melbourne, Bendigo, Brisbane, Gold Coast, Cairns, Townsville, Sydney, Newcastle, Adelaide, Darwin, Canberra & Tasmania.';
    }

    const matchingProducts = slugMeta
      ? CONTAINER_PRODUCTS.filter((p) => p.categorySlugs.includes(slugMeta.slug))
      : CONTAINER_PRODUCTS;

    schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            ...(slugMeta
              ? [
                  { '@type': 'ListItem', position: 2, name: 'Shop', item: `${origin}/shop` },
                  { '@type': 'ListItem', position: 3, name: slugMeta.label, item: canonicalUrl },
                ]
              : [{ '@type': 'ListItem', position: 2, name: 'Shop', item: canonicalUrl }]),
          ],
        },
        {
          '@type': 'CollectionPage',
          name: title,
          description,
          inLanguage: 'en-AU',
          url: canonicalUrl,
          keywords,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: matchingProducts.map((p, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Product',
                name: p.name,
                sku: p.sku,
                url: `${origin}/product/${p.slug}`,
                image: `${origin}${p.image}`,
                description: p.shortDescription,
                offers: p.isQuoteOnly
                  ? {
                      '@type': 'Offer',
                      priceCurrency: 'AUD',
                      availability: 'https://schema.org/InStock',
                      areaServed: AU_AREA_SERVED,
                    }
                  : {
                      '@type': 'Offer',
                      price: String(p.priceAud),
                      priceCurrency: 'AUD',
                      availability: 'https://schema.org/InStock',
                      areaServed: AU_AREA_SERVED,
                    },
              },
            })),
          },
        },
      ],
    };
  } else if (route.name === 'product') {
    const product =
      CONTAINER_PRODUCTS.find((p) => p.slug === route.slug) || CONTAINER_PRODUCTS[0];
    title = product.isQuoteOnly
      ? `${product.name} | Get a Quote | AIMSHIPPINGCONTAINERSPRO`
      : `${product.name} | From A$${product.priceAud.toLocaleString('en-AU')}${product.priceUnitSuffix ? ` ${product.priceUnitSuffix}` : ''} | AIMSHIPPINGCONTAINERSPRO`;
    description = `${product.shortDescription} Shipping container transport across Perth WA, Melbourne VIC, Brisbane QLD, Sydney NSW, Adelaide SA, Darwin NT & Tasmania.`;
    ogImagePath = product.image;
    ogImageAlt = product.imageAlt;
    keywords = `${product.name}, ${product.categoryLabel}, ${product.sku}, ${allKeywordsString}`;
    const pricedVariants = product.variants.filter((v) => !v.isQuoteOnly && v.priceAud > 0);
    schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: product.categoryLabel, item: `${origin}/shop` },
            { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl },
          ],
        },
        {
          '@type': 'Product',
          name: product.name,
          sku: product.sku,
          url: canonicalUrl,
          image: `${origin}${product.image}`,
          description: product.fullDescription,
          brand: {
            '@type': 'Brand',
            name: 'AIMSHIPPINGCONTAINERSPRO',
          },
          offers:
            pricedVariants.length > 0
              ? {
                  '@type': 'AggregateOffer',
                  priceCurrency: 'AUD',
                  lowPrice: String(Math.min(...pricedVariants.map((v) => v.priceAud))),
                  highPrice: String(Math.max(...pricedVariants.map((v) => v.priceAud))),
                  offerCount: String(pricedVariants.length),
                  availability: 'https://schema.org/InStock',
                  areaServed: AU_AREA_SERVED,
                }
              : {
                  '@type': 'Offer',
                  priceCurrency: 'AUD',
                  availability: 'https://schema.org/InStock',
                  areaServed: AU_AREA_SERVED,
                },
        },
      ],
    };
  } else if (route.name === 'wholesale') {
    title = 'Wholesale Shipping Containers Australia | Bulk 10ft, 20ft & 40ft Sales';
    description =
      'Buy shipping containers in bulk for Perth WA, Melbourne, Bendigo, Brisbane, Gold Coast, Townsville, Cairns, Sydney, Newcastle, Adelaide, Darwin & Tasmania.';
  } else if (route.name === 'finance') {
    title = 'Shipping Container Cost & Finance Calculator (AUD) | AIMSHIPPINGCONTAINERSPRO';
    description =
      'Compare shipping container prices and calculate AUD repayments for buying a 10ft, 20ft, 40ft container or custom unit in Australia.';
  } else if (route.name === 'track') {
    title = 'Track Shipping Container Transport Australia | AIMSHIPPINGCONTAINERSPRO';
    description =
      'Check live depot inspection and tilt-tray or side-loader shipping container transport status across Australia.';
  } else if (route.name === 'invoices') {
    title = 'Order Invoices & Canva Studio | AIM SHIPPING CONTAINERS PRO';
    description =
      'Connect Canva to generate branded shipping container order invoices or print official Australian Tax Invoices with ABN 52 861 734 813.';
  } else if (route.name === 'about') {
    title = 'About AIMSHIPPINGCONTAINERSPRO | Australian Container Supplier';
    description =
      'Victoria HQ (ABN 52 861 734 813). Supplying new one-trip & mini containers, container hire, forklift attachments, transportable buildings, and custom container homes Australia-wide.';
  } else if (route.name === 'blog') {
    const article = route.slug
      ? BLOG_ARTICLES.find((a) => a.slug === selectedSlugSafe(route.slug))
      : undefined;
    if (article) {
      title = `${article.title} | AIMSHIPPINGCONTAINERSPRO`;
      description = article.excerpt;
      schema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        keywords: allKeywordsString,
        inLanguage: 'en-AU',
        author: {
          '@type': 'Organization',
          name: 'AIMSHIPPINGCONTAINERSPRO',
        },
      };
    } else {
      title = 'Shipping Container Buying, Cost & Ship Schedule Guides | Australia';
      description =
        'Australian guides covering shipping container cost, one-trip sizing, MSC container ship schedule arrivals, transport, and container homes.';
    }
  } else if (route.name === 'faq') {
    title = 'Shipping Container FAQ Australia | Cost, Rental, Transport & Sales';
    description =
      'Answers on new & mini container prices, rental rates, transportable buildings, Perth container homes, and nationwide transport.';
    schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };
  } else if (route.name === 'contact') {
    title = 'Buy, Rent or Sell Containers (Wanted to Buy) | AIMSHIPPINGCONTAINERSPRO';
    description =
      'Request shipping container transport, Perth/Australia container home quotes, rental rates, or submit shipping container wanted-to-buy inquiries. WhatsApp +61 401 667 279.';
  } else {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      keywords,
      inLanguage: 'en-AU',
      url: canonicalUrl,
      significantLink: CATEGORY_SEO_DIRECTORY.map((c) => `${origin}${c.path}`),
    };
  }

  const fullOgImage = ogImagePath.startsWith('http') ? ogImagePath : `${origin}${ogImagePath}`;

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'keywords', keywords);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:image', fullOgImage);
  setMetaTag('property', 'og:image:alt', ogImageAlt);
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', fullOgImage);
  setDynamicJsonLd(schema);
}

function selectedSlugSafe(slug?: string): string {
  return slug || '';
}
