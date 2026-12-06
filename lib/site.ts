// Business details and the site's public URL, used for SEO metadata, the
// sitemap, robots.txt, llms.txt and structured data. Keep this in step with
// the contact details shown in the footer and contact section.

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/+$/, '')
  // Vercel sets this to the production domain on every deployment.
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercelProd) return `https://${vercelProd}`
  return 'http://localhost:3000'
}

export const SITE_URL = resolveSiteUrl()

export const SITE_NAME = 'Bicycles2U'

export const SITE_DESCRIPTION =
  "Sydney's pre-owned road and triathlon bike specialist in Queens Park. Quality second-hand bikes, expert servicing, repairs and custom builds for serious cyclists."

export const BUSINESS = {
  name: SITE_NAME,
  phone: '0402 880 242',
  phoneIntl: '+61402880242',
  email: 'bicyclerepairs2u@gmail.com',
  streetAddress: '167/171 Bronte Rd',
  locality: 'Queens Park',
  region: 'NSW',
  postalCode: '2022',
  country: 'AU',
  hours: 'By appointment',
  areaServed: 'Sydney',
  sameAs: ['https://www.facebook.com/marketplace/profile/61551793451820'],
} as const

export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** Trim text to a meta-description length on a word boundary. */
export function metaDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:\s]+$/, '')}…`
}

/**
 * Metadata for a page: title, description, its own canonical URL and Open
 * Graph tags. Next.js replaces (not merges) openGraph per page, so every page
 * sets it in full through this helper.
 */
export function pageMetadata({
  title,
  description,
  path,
  images,
  ogImage,
}: {
  title: string
  description: string
  path: string
  /** A bike photo URL, or the name of a share image in public/og (e.g. 'shop'). */
  images?: Array<string | { url: string; width?: number; height?: number; alt?: string }>
  ogImage?: string
}) {
  const ogImages = images && images.length > 0 ? images : [shareImage(ogImage ?? 'home', title)]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website' as const,
      locale: 'en_AU',
      siteName: SITE_NAME,
      url: path,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ogImages,
    },
    twitter: { card: 'summary_large_image' as const, images: ogImages },
  }
}

/** A pre-rendered share image from public/og (see scripts/generate-og-images.tsx). */
export function shareImage(name: string, alt: string) {
  return { url: `/og/${name}.jpg`, width: 1200, height: 630, alt }
}
