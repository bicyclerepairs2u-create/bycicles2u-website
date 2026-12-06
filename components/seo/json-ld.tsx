// Renders schema.org structured data for search engines and AI crawlers.
// `<` is escaped so text from Shopify can't close the script tag.
import { BUSINESS, SITE_DESCRIPTION, SITE_URL, absoluteUrl } from '@/lib/site'

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export const STORE_ID = `${SITE_URL}/#store`

export function storeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BicycleStore',
    '@id': STORE_ID,
    name: BUSINESS.name,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: absoluteUrl('/b2u-logo.png'),
    image: absoluteUrl('/hero-section.jpg'),
    telephone: BUSINESS.phoneIntl,
    email: BUSINESS.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    areaServed: BUSINESS.areaServed,
    sameAs: BUSINESS.sameAs,
    knowsAbout: [
      'Road bikes',
      'Triathlon bikes',
      'Time trial bikes',
      'Bike servicing',
      'Bike repairs',
      'Custom bike builds',
      'Bike fitting and sizing',
    ],
  }
}
