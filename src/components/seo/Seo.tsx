import { useEffect } from 'react';
import { Head } from 'vite-react-ssg';
import { allServices } from '../../data/servicesData';
import { FAQ_ITEMS } from '../../data/faq';
import type { RouteView } from '../../types';
import type { LandingPage } from '../../content/landingPages';

const SITE_URL = 'https://rymthos.dev';
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const OG_IMAGE_ALT = 'Rymthos Dev — independent product builder';

const WEBSITE_ID = `${SITE_URL}/#website`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

const HOME_TITLE = 'Web Development, Mobile Apps & AI Automation Studio | Rymthos Dev';
const HOME_DESCRIPTION =
  'Custom website design, Flutter app development and AI chatbot & workflow automation from $180. Fixed prices, 50/50 milestones, full code ownership. Bangladesh-based, working worldwide.';
const SERVICES_TITLE = 'Services & Pricing: Websites, E-Commerce, Apps & AI Automation | Rymthos Dev';
const SERVICES_DESCRIPTION =
  'Starting prices for custom websites, online stores, Flutter mobile apps, SaaS MVPs and AI chatbots, voice agents and workflow automation. Fixed scope, quoted in writing.';
const BUILDER_TITLE = 'Project Builder — Configure & Price Your Build | Rymthos Dev';
const BUILDER_DESCRIPTION =
  'Pick your package, answer three scope questions, add power-ups, choose hosting and care — live discounted pricing, agency comparison, one-tap project brief.';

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
    jobTitle: 'Founder & Lead Engineer',
    worksFor: { '@id': ORGANIZATION_ID },
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/photo.jpg`,
    sameAs: ['https://github.com/enoch77-max'],
  },
  sameAs: ['https://github.com/enoch77-max'],
  slogan: 'Built to work.',
  foundingDate: '2024',
  address: { '@type': 'PostalAddress', addressCountry: 'BD' },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'contact@rymthos.dev',
      availableLanguage: ['en', 'bn', 'ar'],
      areaServed: 'Worldwide',
    },
  ],
  currenciesAccepted: 'USD, BDT',
  paymentAccepted: 'Bank transfer, bKash, Nagad, Stripe, PayPal',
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
  mainEntity: FAQ_ITEMS.map(({ q, long: a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const builderSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/builder#webpage`,
      url: `${SITE_URL}/builder`,
      name: BUILDER_TITLE,
      description: BUILDER_DESCRIPTION,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      inLanguage: 'en-US',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Project builder', item: `${SITE_URL}/builder` },
        ],
      },
    },
    organizationSchema,
  ],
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

function buildLandingSchema(page: LandingPage) {
  const canonical = `${SITE_URL}${page.path}`;
  const webpageId = `${canonical}#webpage`;
  const breadcrumbId = `${canonical}#breadcrumb`;
  const isService = page.kind === 'service';
  const parent = page.kind === 'case-study' ? `${SITE_URL}/#work` : `${SITE_URL}/services`;
  const primaryEntity = isService
    ? {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: page.title,
        description: page.description,
        serviceType: page.eyebrow,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: 'Worldwide',
        ...(page.price
          ? {
              offers: {
                '@type': 'Offer',
                price: String(page.price.usd),
                priceCurrency: 'USD',
                url: canonical,
                description: `${page.price.label} — starting scope, final quote agreed in writing`,
              },
            }
          : {}),
      }
    : {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        headline: page.title,
        description: page.description,
        image: OG_IMAGE,
        author: { '@id': ORGANIZATION_ID },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntityOfPage: { '@id': webpageId },
        datePublished: '2026-11-05',
        dateModified: '2026-11-05',
        about: page.eyebrow,
      };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: canonical,
        name: page.metaTitle,
        description: page.description,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': isService ? `${canonical}#service` : `${canonical}#article` },
        breadcrumb: { '@id': breadcrumbId },
        primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE, width: 1200, height: 630 },
        inLanguage: 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: page.kind === 'case-study' ? 'Work' : 'Services', item: parent },
          { '@type': 'ListItem', position: 3, name: page.eyebrow, item: canonical },
        ],
      },
      primaryEntity,
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: page.faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
      organizationSchema,
    ],
  };
}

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
  schema: Record<string, unknown>,
  noindex = false,
  markdownPath = '/index.md'
) {
  document.title = title;

  const metaTags: Array<['name' | 'property', string, string]> = [
    ['name', 'description', description],
    ['name', 'author', 'Rymthos Dev'],
    [
      'name',
      'robots',
      (noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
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
  upsertLink('describedby', markdownPath, 'text/markdown');
  upsertLink('alternate', '/feed.xml', 'application/rss+xml');
  upsertLink('me', 'https://github.com/enoch77-max');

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

export default function Seo({ view, page }: { view: RouteView; page?: LandingPage }) {
  const isServices = view === 'services';
  const notFound = view === 'not-found';
  const isBuilder = view === 'builder';
  const title = notFound ? 'Page not found | Rymthos Dev' : page ? page.metaTitle : isServices ? SERVICES_TITLE : isBuilder ? BUILDER_TITLE : HOME_TITLE;
  const description = notFound ? 'The requested page could not be found. Browse Rymthos Dev services and project guides.' : page ? page.description : isServices ? SERVICES_DESCRIPTION : isBuilder ? BUILDER_DESCRIPTION : HOME_DESCRIPTION;
  const canonical = page ? `${SITE_URL}${page.path}` : isServices ? `${SITE_URL}/services` : isBuilder ? `${SITE_URL}/builder` : `${SITE_URL}/`;
  const schema = page ? buildLandingSchema(page) : isServices ? servicesSchema : isBuilder ? builderSchema : homeSchema;
  const markdownPath = page ? `${page.path}.md` : isServices ? '/services.md' : '/index.md';

  useEffect(() => {
    syncHead(title, description, canonical, schema, notFound, markdownPath);
  }, [title, description, canonical, schema, notFound, markdownPath]);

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
        content={notFound ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}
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
      <link rel="describedby" href={markdownPath} type="text/markdown" />
      <link rel="alternate" type="application/rss+xml" title="Rymthos Dev guides and case studies" href="/feed.xml" />
      <link rel="me" href="https://github.com/enoch77-max" />

      <script type="application/ld+json" data-seo="jsonld">{JSON.stringify(schema)}</script>
    </Head>
  );
}
