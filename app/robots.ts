import type { MetadataRoute } from 'next';

// Site root used for the optional sitemap pointer below. Env override so
// staging / preview deployments announce themselves correctly; falls back
// to the production host when unset.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://thridhavarnam.com';

// Aggressive scrapers and AI training crawlers that have no legitimate
// reason to index the storefront. Several (GPTBot, ClaudeBot, CCBot,
// PerplexityBot, Bytespider) will fetch every linked image, which on
// this catalogue means tens of GB per pass against the Bunny CDN.
// Googlebot and Bingbot are intentionally NOT in this list — they drive
// organic traffic. Google-Extended blocks Google's AI training without
// affecting Google Search indexing.
const BLOCKED_BOTS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'Google-Extended',
  'CCBot',
  'PerplexityBot',
  'Perplexity-User',
  'Bytespider',
  'ByteDance',
  'Amazonbot',
  'DataForSeoBot',
  'AhrefsBot',
  'SemrushBot',
  'MJ12bot',
  'DotBot',
  'Applebot-Extended',
  'FacebookBot',
  'meta-externalagent',
  'cohere-ai',
  'ImagesiftBot',
  'Omgilibot',
  'Omgili',
  'YouBot',
  'Diffbot',
  'SeekportBot',
  'PetalBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Default: everyone else can crawl the storefront. Keep /admin and
      // raw API surfaces out of search-engine reach — they're of no value
      // in results and the APIs leak image URLs crawlers would then walk.
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin', '/account', '/checkout', '/_next/'],
      },
      // Named blocklist for the AI / scraper bots. Each gets its own rule
      // (vs a shared userAgent array) because some crawlers honour the
      // first matching rule only and ignore bundled lists.
      ...BLOCKED_BOTS.map((bot) => ({
        userAgent: bot,
        disallow: '/',
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
