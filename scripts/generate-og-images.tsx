// Renders the social share images (Open Graph) in public/og/*.jpg.
// Run after changing the copy or design below:  npx tsx scripts/generate-og-images.tsx
//
// They are pre-rendered JPEGs rather than Next.js opengraph-image routes so they
// stay under ~200 KB (WhatsApp drops larger previews) and cost no Vercel compute.
// Bike pages don't use these: they share the bike's own photo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import React from 'react'
import { ImageResponse } from 'next/og'
import sharp from 'sharp'

const W = 1200
const H = 630
const ACCENT = '#00d4ff'
const NAVY = '#161a23' // matches the background of public/b2u-logo.png
// Optional: drop Roboto-Bold.ttf (Apache 2.0, from Google Fonts) here for bold titles.
const BOLD_FONT = join(process.cwd(), 'scripts/fonts/Roboto-Bold.ttf')
const root = process.cwd()

export const OG_PAGES = [
  { file: 'home', eyebrow: 'Queens Park · Sydney', title: 'Pre-owned road & triathlon bikes', sub: 'Servicing · Repairs · Custom builds' },
  { file: 'shop', eyebrow: 'Bikes for sale', title: 'Second-hand road & tri bikes', sub: 'Checked and serviced by our mechanics' },
  { file: 'bike-sizing', eyebrow: 'Size calculator', title: 'Find your road bike frame size', sub: 'From your height and inseam, in a minute' },
  { file: 'first-bike', eyebrow: "Buyer's guide", title: 'Buying your first road bike', sub: 'Sizing, frames, groupsets and budget' },
  { file: 'sell-bike', eyebrow: 'Sell your bike', title: 'Get an offer on your road or tri bike', sub: 'Send us the details and a few photos' },
  { file: 'bike-fit', eyebrow: 'Bike fitting', title: 'Road, race & TT bike fitting', sub: 'A basic fit is free with every bike' },
  { file: 'warranty', eyebrow: 'Warranty', title: '12-month carbon frame warranty', sub: '6-month groupset warranty on second-hand bikes' },
  { file: 'tos', eyebrow: 'Terms of service', title: 'Servicing, sales & collection', sub: 'Our terms, in one place' },
]

async function dataUrl(buf: Buffer, mime: string) {
  return `data:${mime};base64,${buf.toString('base64')}`
}

async function main() {
  // Bike photo scaled to the card height and pushed right so the bike sits
  // behind the right-hand side; the left fades to the logo's navy for text.
  const photo = await sharp(join(root, 'public/hero-section.jpg'))
    .resize({ height: H })
    .extract({ left: 0, top: 0, width: W - 120, height: H })
    .jpeg({ quality: 80 })
    .toBuffer()
  const logo = await sharp(join(root, 'public/b2u-logo.png')).resize(132).png().toBuffer()
  const photoUrl = await dataUrl(photo, 'image/jpeg')
  const logoUrl = await dataUrl(logo, 'image/png')

  const hasBold = existsSync(BOLD_FONT)
  const fonts = hasBold
    ? [{ name: 'Roboto', data: readFileSync(BOLD_FONT), weight: 700 as const, style: 'normal' as const }]
    : undefined

  for (const page of OG_PAGES) {
    const res = new ImageResponse(
      (
        <div style={{ width: W, height: H, display: 'flex', position: 'relative', background: NAVY, fontFamily: hasBold ? 'Roboto' : 'sans-serif' }}>
          <img src={photoUrl} width={W - 120} height={H} style={{ position: 'absolute', left: 300, top: 0 }} />
          <div
            style={{
              position: 'absolute', left: 0, top: 0, width: W, height: H, display: 'flex',
              backgroundImage: `linear-gradient(90deg, ${NAVY} 0%, ${NAVY} 30%, rgba(22,26,35,0.92) 45%, rgba(22,26,35,0.55) 62%, rgba(22,26,35,0) 80%)`,
            }}
          />
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 64px', width: 720 }}>
            <img src={logoUrl} width={132} height={132} style={{ marginLeft: -22, marginTop: -22 }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: ACCENT, textTransform: 'uppercase' }}>
                {page.eyebrow}
              </div>
              <div style={{ display: 'flex', fontSize: 66, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: '#ffffff', marginTop: 14 }}>
                {page.title}
              </div>
              <div style={{ display: 'flex', fontSize: 30, color: '#c9ced8', marginTop: 18 }}>{page.sub}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', fontSize: 24, color: '#8a93a6' }}>
              <div style={{ display: 'flex', width: 56, height: 6, background: ACCENT, marginRight: 18 }} />
              Bicycles2U · 0402 880 242
            </div>
          </div>
        </div>
      ),
      { width: W, height: H, fonts },
    )
    const png = Buffer.from(await res.arrayBuffer())
    const jpg = await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toBuffer()
    const out = join(root, 'public/og', `${page.file}.jpg`)
    writeFileSync(out, jpg)
    console.log(`${out}  ${(jpg.length / 1024).toFixed(0)} KB`)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
