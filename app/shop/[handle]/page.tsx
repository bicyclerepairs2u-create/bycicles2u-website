import { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getProductByHandle, isShopifyConfigured, formatPrice, type ShopifyProduct } from '@/lib/shopify'
import { absoluteUrl, metaDescription, pageMetadata } from '@/lib/site'
import { JsonLd, STORE_ID } from '@/components/seo/json-ld'
import Navigation from '@/components/layout/navigation'
import Footer from '@/components/layout/footer'
import { EnquireButton } from './enquire-button'
import { ProductImageGallery } from './product-image-gallery'
import { ArrowLeft } from 'lucide-react'

interface ProductPageProps {
  params: Promise<{ handle: string }>
}

// generateMetadata and the page both need the product; cache() makes that one
// Shopify request per render instead of two.
const getProduct = cache(getProductByHandle)

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { handle } = await params

  if (!isShopifyConfigured()) {
    return { title: 'Bike' }
  }

  const product = await getProduct(handle)

  if (!product) {
    return { title: 'Bike Not Found', robots: { index: false } }
  }

  const price = formatPrice(product.priceRange.minVariantPrice)
  const status = product.availableForSale ? price : 'Sold'
  const fallback = `${product.title}, pre-owned ${product.productType || 'bike'} for sale at Bicycles2U in Queens Park, Sydney. ${status}.`

  return pageMetadata({
    title: `${product.title} (${status})`,
    description: metaDescription(product.description || fallback),
    path: `/shop/${product.handle}`,
    images: product.featuredImage ? [product.featuredImage.url] : undefined,
  })
}

function productJsonLd(product: ShopifyProduct) {
  const url = absoluteUrl(`/shop/${product.handle}`)
  const price = product.priceRange.minVariantPrice
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      '@id': `${url}#product`,
      name: product.title,
      description: product.description || undefined,
      url,
      image: product.images.edges.map((e) => e.node.url),
      brand: product.vendor ? { '@type': 'Brand', name: product.vendor } : undefined,
      category: product.productType || undefined,
      itemCondition: 'https://schema.org/UsedCondition',
      offers: {
        '@type': 'Offer',
        url,
        price: Number(price.amount).toFixed(2),
        priceCurrency: price.currencyCode,
        itemCondition: 'https://schema.org/UsedCondition',
        availability: product.availableForSale
          ? 'https://schema.org/InStock'
          : 'https://schema.org/SoldOut',
        seller: { '@id': STORE_ID },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Shop', item: absoluteUrl('/shop') },
        { '@type': 'ListItem', position: 3, name: product.title, item: url },
      ],
    },
  ]
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params

  if (!isShopifyConfigured()) {
    return (
      <main className="bg-[var(--theme-bg-primary)]">
        <Navigation />
        <div className="min-h-screen">
          <div className="mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
            <p className="text-[var(--theme-text-muted)]">Shop is not configured yet.</p>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const product = await getProduct(handle)

  if (!product) {
    notFound()
  }

  const images = product.images.edges.map((edge) => edge.node)
  const variants = product.variants.edges.map((edge) => edge.node)
  const firstVariant = variants[0]

  return (
    <main className="bg-[var(--theme-bg-primary)]">
      <JsonLd data={productJsonLd(product)} />
      <Navigation />
      <div className="min-h-screen pt-24">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/shop"
            className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--theme-text-muted)] hover:text-[#00d4ff] transition-colors uppercase tracking-wider font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Product Images */}
            <ProductImageGallery images={images} title={product.title} />

            {/* Product Info */}
            <div className="space-y-6">
              {product.vendor && (
                <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#00d4ff]">
                  {product.vendor}
                </p>
              )}
              <h1 className="text-4xl font-black text-[var(--theme-text-primary)] uppercase tracking-tight">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-4">
                <p className="text-3xl font-bold text-[#00d4ff]">
                  {formatPrice(product.priceRange.minVariantPrice)}
                </p>
                {firstVariant?.compareAtPrice && (
                  <p className="text-lg text-[var(--theme-text-muted)] line-through">
                    {formatPrice(firstVariant.compareAtPrice)}
                  </p>
                )}
              </div>

              {!product.availableForSale && (
                <div
                  className="bg-[#00d4ff]/10 border border-[#00d4ff]/30 px-4 py-3"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                  }}
                >
                  <p className="font-bold text-[#00d4ff] uppercase tracking-wider text-sm">
                    This item is currently sold out.
                  </p>
                </div>
              )}

              <EnquireButton
                productTitle={product.title}
                productPrice={formatPrice(product.priceRange.minVariantPrice)}
              />

              <div className="border border-[#00d4ff]/40 bg-[#00d4ff]/10 px-4 py-3 space-y-2">
                <p className="text-sm font-semibold text-[var(--theme-text-primary)]">
                  Every bike bought from Bicycles2U includes a free Basic Bike Fit.
                </p>
                <p className="text-sm text-[var(--theme-text-secondary)]">
                  <Link href="/bike-fit" className="text-[#00d4ff] font-semibold hover:underline">
                    Bike fitting packages
                  </Link>
                  {" · "}
                  <Link href="/warranty" className="text-[#00d4ff] font-semibold hover:underline">
                    Warranty
                  </Link>
                </p>
              </div>

              {product.descriptionHtml && (
                <div className="border-t border-[var(--theme-border)] pt-6">
                  <h2 className="mb-4 text-sm font-bold text-[var(--theme-text-primary)] uppercase tracking-wider">
                    Description
                  </h2>
                  <div
                    className="prose prose-sm max-w-none text-[var(--theme-text-secondary)]
                               prose-headings:text-[var(--theme-text-primary)] prose-headings:font-bold prose-headings:uppercase
                               prose-strong:text-[var(--theme-text-primary)] prose-a:text-[#00d4ff] prose-a:no-underline hover:prose-a:underline
                               dark:prose-invert"
                    dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                  />
                </div>
              )}

              {product.tags.length > 0 && (
                <div className="border-t border-[var(--theme-border)] pt-6">
                  <h2 className="mb-4 text-sm font-bold text-[var(--theme-text-primary)] uppercase tracking-wider">
                    Tags
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-semibold text-[var(--theme-text-muted)] border border-[var(--theme-border-hover)] hover:border-[#00d4ff] hover:text-[#00d4ff] transition-colors uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
