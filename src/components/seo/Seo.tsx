import { useEffect } from 'react';
import { Head } from 'vite-react-ssg';
import { allServices } from '../../data/servicesData';
import { FAQ_ITEMS } from '../../data/faq';
import type { RouteView } from '../../types';

const SITE_URL = 'https://rymthos.dev';
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const OG_IMAGE_ALT = 'Rymthos Dev — independent product builder';

const WEBSITE_ID = `${SITE_URL}/#website`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

const HOME_TITLE = 'Rymthos Dev — Websites, Small Apps & Practical AI Workflows';
const HOME_DESCRIPTION =
  'Independent product studio building focused websites, apps, online stores and practical AI workflows. Written scope, fixed pricing, full code ownership.';
const SERVICES_TITLE = 'Web, App & AI Workflow Services — Rymthos Dev';
const SERVICES_DESCRIPTION =
  'Starting scopes and prices for small websites, apps, online stores, and human-reviewed AI workflow pilots by Rymthos Dev.';

const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'Rymthos Dev',
  alternateName: ['Rymthos', 'RymthosDev'],
  description: HOME_DESCRIPTION,
  inLanguage: 'en-US',
  publisher: { '@id': ORGANIZATION_ID },
};

const organizationSchema = {
  '@type': ['ProfessionalService', 'Organization'],
  '@id': ORGANIZATION_ID,
  name: 'Rymthos Dev',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.svg`,
  image: OG_IMAGE,
  founder: {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: 'Md. Billal Hossain',
    jobTitle: 'Founder of Rymthos Dev',
    url: `${SITE_URL}/`,
    sameAs: ['https://github.com/enoch77-max', 'https://wa.me/966571876846'],
  },
  email: 'contact@rymthos.dev',
  telephone: '+8801400788738',
  areaServed: 'Worldwide',
  knowsAbout: [
    'Custom websites and landing pages',
    'Small web applications and product MVPs',
    'Flutter app prototypes',
    'Starter e-commerce websites',
    'AI-assisted workflow integrations',
    'Source-based knowledge assistants',
  ],
  priceRange: '$180 - $900 USD',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Product builds and AI workflow services',
    itemListElement: allServices.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.shortDesc,
        provider: { '@id': ORGANIZATION_ID },
      },
      price: String(service.startingPrice.usd),
      priceCurrency: 'USD',
    })),
  },
};

const faqSchema = {
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [websiteSchema, organizationSchema, faqSchema],
};

const servicesSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/services#webpage`,
      url: `${SITE_URL}/services`,
      name: SERVICES_TITLE,
      description: SERVICES_DESCRIPTION,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: OG_IMAGE,
        width: 1200,
        height: 630,
      },
      breadcrumb: { '@id': `${SITE_URL}/services#breadcrumb` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/services#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: `${SITE_URL}/services`,
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/services#catalog`,
      name: 'Rymthos Dev engineering services',
      numberOfItems: allServices.length,
      itemListElement: allServices.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          '@id': `${SITE_URL}/services#${service.id}`,
          name: service.title,
          description: service.shortDesc,
          serviceType: service.category,
          provider: { '@id': ORGANIZATION_ID },
          areaServed: 'Worldwide',
          offers: [
            {
              '@type': 'Offer',
              price: String(service.startingPrice.usd),
              priceCurrency: 'USD',
              url: `${SITE_URL}/services#${service.id}`,
            },
            {
              '@type': 'Offer',
              price: String(service.startingPrice.bdt),
              priceCurrency: 'BDT',
              url: `${SITE_URL}/services#${service.id}`,
            },
          ],
        },
      })),
    },
    organizationSchema,
  ],
};

/**
 * react-helmet-async 1.3.0 (bundled with vite-react-ssg) does not apply head
 * updates under React 19, so keep it for static generation and update the
 * existing server-rendered tags in place on the client. Updating in place also
 * avoids duplicate titles/descriptions/canonicals.
 */
function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  const tags = Array.from(
    document.head.querySelectorAll<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  );
  const tag = tags.shift() ?? document.createElement('meta');

  if (!tag.isConnected) {
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }

  if (tag.getAttribute('content') !== content) {
    tag.setAttribute('content', content);
  }

  for (const duplicate of tags) duplicate.remove();
}

function upsertLink(rel: string, href: string, type?: string) {
  const tags = Array.from(document.head.querySelectorAll<HTMLLinkElement>(`link[rel="${rel}"]`));
  const tag = tags.shift() ?? document.createElement('link');

  if (!tag.isConnected) {
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }

  if (tag.getAttribute('href') !== href) {
    tag.setAttribute('href', href);
  }

  if (type && tag.getAttribute('type') !== type) {
    tag.setAttribute('type', type);
  }

  for (const duplicate of tags) duplicate.remove();
}

function syncHead(
  title: string,
  description: string,
  canonical: string,
  schema: Record<string, unknown>
) {
  document.title = title;

  const metaTags: Array<['name' | 'property', string, string]> = [
    ['name', 'description', description],
    ['name', 'author', 'Rymthos Dev'],
    [
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ],
    ['property', 'og:type', 'website'],
    ['property', 'og:site_name', 'Rymthos Dev'],
    ['property', 'og:locale', 'en_US'],
    ['property', 'og:url', canonical],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:image', OG_IMAGE],
    ['property', 'og:image:type', 'image/jpeg'],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', OG_IMAGE_ALT],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:site', '@rymthos'],
    ['name', 'twitter:creator', '@rymthos'],
    ['name', 'twitter:url', canonical],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', OG_IMAGE],
    ['name', 'twitter:image:alt', OG_IMAGE_ALT],
  ];

  for (const [attribute, key, content] of metaTags) {
    upsertMeta(attribute, key, content);
  }

  upsertLink('canonical', canonical);
  upsertLink('api-catalog', '/.well-known/api-catalog', 'application/linkset+json');
  upsertLink('service-desc', '/api/openapi.json', 'application/json');
  upsertLink('service-doc', '/llms.txt', 'text/plain');
  upsertLink('describedby', '/index.md', 'text/markdown');

  const scripts = Array.from(
    document.head.querySelectorAll<HTMLScriptElement>('script[data-seo="jsonld"]')
  );
  const script = scripts.shift() ?? document.createElement('script');

  if (!script.isConnected) {
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-seo', 'jsonld');
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(schema);
  for (const duplicate of scripts) duplicate.remove();
}

export default function Seo({ view }: { view: RouteView }) {
  const isServices = view === 'services';
  const title = isServices ? SERVICES_TITLE : HOME_TITLE;
  const description = isServices ? SERVICES_DESCRIPTION : HOME_DESCRIPTION;
  const canonical = isServices ? `${SITE_URL}/services` : `${SITE_URL}/`;
  const schema = isServices ? servicesSchema : homeSchema;

  useEffect(() => {
    syncHead(title, description, canonical, schema);
  }, [title, description, canonical, schema]);

  // Helmet handles the static build. On the client, syncHead keeps the head in
  // step with routing without depending on the broken React 19 integration.
  if (typeof window !== 'undefined') return null;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content="Rymthos Dev" />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Rymthos Dev" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={OG_IMAGE_ALT} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@rymthos" />
      <meta name="twitter:creator" content="@rymthos" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:image:alt" content={OG_IMAGE_ALT} />

      <link rel="api-catalog" type="application/linkset+json" href="/.well-known/api-catalog" />
      <link rel="service-desc" type="application/json" href="/api/openapi.json" />
      <link rel="service-doc" href="/llms.txt" type="text/plain" />
      <link rel="describedby" href="/index.md" type="text/markdown" />

      <script type="application/ld+json" data-seo="jsonld">{JSON.stringify(schema)}</script>
    </Head>
  );
}
