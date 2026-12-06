import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site'

// Search engines and AI crawlers (ChatGPT, Claude, Perplexity, Gemini) are all
// allowed so the shop can show up in AI answers. To block one, add a rule with
// its user agent and `disallow: '/'`.
const PRIVATE = ['/admin', '/api/']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended'],
        allow: '/',
        disallow: PRIVATE,
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
