import type { MetadataRoute } from 'next'
import { getProducts, isShopifyConfigured } from '@/lib/shopify'
import { absoluteUrl } from '@/lib/site'

// Rebuilt at most once an hour, so it stays current without costing a request per crawl.
export const revalidate = 3600

// Lists every public page plus every bike in the shop, read live from Shopify,
// so new bikes appear and removed bikes drop out without a redeploy.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/shop'), lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: absoluteUrl('/bike-fit'), changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/bike-sizing'), changeFrequency: 'yearly', priority: 0.6 },
    { url: absoluteUrl('/first-bike'), changeFrequency: 'yearly', priority: 0.6 },
    { url: absoluteUrl('/sell-bike'), changeFrequency: 'yearly', priority: 0.5 },
    { url: absoluteUrl('/warranty'), changeFrequency: 'yearly', priority: 0.4 },
    { url: absoluteUrl('/tos'), changeFrequency: 'yearly', priority: 0.2 },
  ]

  if (!isShopifyConfigured()) return pages

  try {
    const products = await getProducts(250)
    return [
      ...pages,
      ...products.map((p) => ({
        url: absoluteUrl(`/shop/${p.handle}`),
        lastModified: new Date(p.createdAt),
        changeFrequency: 'weekly' as const,
        priority: p.availableForSale ? 0.8 : 0.3,
        images: p.featuredImage ? [p.featuredImage.url] : undefined,
      })),
    ]
  } catch (error) {
    // A Shopify outage shouldn't break the sitemap; serve the static pages.
    console.error('sitemap: failed to load products', error)
    return pages
  }
}
