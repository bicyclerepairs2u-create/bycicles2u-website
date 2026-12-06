import { formatPrice, getProducts, isShopifyConfigured } from '@/lib/shopify'
import { BUSINESS, SITE_DESCRIPTION, absoluteUrl } from '@/lib/site'

// /llms.txt: a plain-text summary of the shop for AI assistants and crawlers
// (https://llmstxt.org). Lists the bikes currently for sale, read live from Shopify.
export async function GET() {
  const lines = [
    `# ${BUSINESS.name}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `- Address: ${BUSINESS.streetAddress}, ${BUSINESS.locality} ${BUSINESS.region} ${BUSINESS.postalCode}, Australia`,
    `- Phone: ${BUSINESS.phone}`,
    `- Email: ${BUSINESS.email}`,
    `- Hours: ${BUSINESS.hours}`,
    '- Sells premium pre-owned road, triathlon and time trial bikes only (no e-bikes or mountain bikes).',
    '- Buying is by enquiry: use the Enquire button on a bike page, or call.',
    '- Warranty on second-hand bikes: carbon frame cracks 12 months from sale date; mechanical groupsets 6 months.',
    '',
    '## Pages',
    '',
    `- [Bikes for sale](${absoluteUrl('/shop')}): current stock with prices, sizes and specs`,
    `- [Bike size calculator](${absoluteUrl('/bike-sizing')}): road bike frame size from height and inseam`,
    `- [First road bike guide](${absoluteUrl('/first-bike')}): what to look for when buying`,
    `- [Sell your bike](${absoluteUrl('/sell-bike')}): offer a road or triathlon bike to the shop`,
    `- [Services and contact](${absoluteUrl('/#services')}): service packages from $59 and booking`,
    `- [Terms and warranties](${absoluteUrl('/tos')})`,
  ]

  if (isShopifyConfigured()) {
    try {
      const products = (await getProducts(250)).filter((p) => p.availableForSale)
      if (products.length > 0) {
        lines.push('', '## Bikes for sale now', '')
        for (const p of products) {
          lines.push(`- [${p.title}](${absoluteUrl(`/shop/${p.handle}`)}): ${formatPrice(p.priceRange.minVariantPrice)}`)
        }
      }
    } catch (error) {
      console.error('llms.txt: failed to load products', error)
    }
  }

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
