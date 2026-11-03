import { useEffect } from 'react';
import { Head } from 'vite-react-ssg';
import { allServices } from '../../data/servicesData';
import type { RouteView } from '../../types';

const SITE_URL = 'https://rymthos.dev';
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const OG_IMAGE_ALT = 'Rymthos Dev — bespoke web, mobile and cloud systems architecture';

const WEBSITE_ID = `${SITE_URL}/#website`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

const HOME_TITLE = 'Rymthos Dev — Bespoke Web, Mobile & Cloud Systems Architecture';
const HOME_DESCRIPTION =
  'Rymthos Dev is an elite software engineering studio founded by Md. Billal Hossain. We build bespoke web applications, mobile apps (Flutter, React Native, Android Kotlin), and cloud systems engineered to scale and convert.';
const SERVICES_TITLE = 'Services & Architecture Solutions — Rymthos Dev';
const SERVICES_DESCRIPTION =
  'Explore custom web applications, mobile engineering in Flutter, React Native, and Android Kotlin, cloud architecture, and AI integrations by Rymthos Dev.';

const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'Rymthos Dev',
  alternateName: ['Rymthos', 'RymthosDev'],
  description:
    'Custom websites, mobile apps, e-commerce, and AI integrations engineered from scratch to convert.',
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
    jobTitle: 'Principal Systems Architect & Founder',
    url: `${SITE_URL}/`,
    sameAs: ['https://github.com/enoch77-max', 'https://wa.me/966571876846'],
  },
  email: 'contact@rymthos.dev',
  telephone: '+966571876846',
  areaServed: 'Worldwide',
  knowsAbout: [
    'Full-Stack Web Development',
    'Backend & Database Architecture',
    'Mobile Apps (Flutter, React Native, Kotlin)',
    'E-Commerce Systems & Payment Gateways',
    'API Security & Hardening',
    'Autonomous AI Agents & RAG',
  ],
  priceRange: '$179 - $2500 USD',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Engineering & Development Services',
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
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What services does Rymthos Dev provide?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Rymthos Dev provides end-to-end bespoke software engineering, including custom React and Next.js web applications, cross-platform and native mobile apps (Flutter, React Native, Android Kotlin), cloud backend architecture (PostgreSQL, Supabase, Cloudflare Workers), e-commerce systems with global and local payment gateways, and autonomous AI integrations.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does a custom website or mobile application cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Custom web application packages start at $179 USD (৳19,990 BDT), mobile applications start at $399 USD (৳44,990 BDT), and full-scale headless e-commerce platforms start at $449 USD (৳49,990 BDT). All pricing is transparent and includes 100% intellectual property code ownership.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does delivery take for an MVP or web application?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Core web applications and MVPs are delivered in 7 to 14 business days. Mobile applications and multi-role platforms are delivered in 14 to 28 business days with milestone-based code reviews and live staging links.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you support local payment gateways like bKash and Nagad alongside Stripe?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We integrate global payment processors (Stripe, PayPal, Apple Pay, Google Pay) as well as Bangladeshi local payment rails (bKash, Nagad, Rocket, SSLCommerz) with automated webhook verification and zero platform revenue cut.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who owns the code and intellectual property after completion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You retain 100% intellectual property ownership upon project delivery. Complete Git repositories, deployment scripts, database schemas, and documentation are transferred directly to your organization.',
      },
    },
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
    ['name', 'author', 'Md. Billal Hossain'],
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
      <meta name="author" content="Md. Billal Hossain" />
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
