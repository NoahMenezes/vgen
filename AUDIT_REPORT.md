# Vgen Website Audit — Performance · SEO · GEO · Security

**Site:** Vgen (digital production agency — Web, AI Automation, Content)  
**Stack:** Next.js 16.2.9 · React 19.2.4 · GSAP · Framer Motion · Lenis · Three.js  
**Domain assumption:** `vgen.studio` (confirm before deploy)  
**Audit date:** 2026-07-09  
**Method:** Static code + asset inspection (no live Lighthouse/GSC access)

---

## Assumptions (explicit)

| Assumption | Impact if wrong |
|------------|-----------------|
| Production domain is `vgen.studio` | Metadata, canonical, schema, sitemap URLs must match real domain |
| Primary markets: India (Goa local) + English-speaking startups | LocalBusiness + India keywords prioritized |
| Primary goals: leads (contact), brand authority, AI citations | CRO + GEO content weighted high |
| Visual USP (Three.js / GSAP) must stay | Optimize via lazy-load, not remove |
| Deploy target: Vercel | Headers via `next.config.ts` / Vercel |

**No access to:** Google Search Console, GA4, field Core Web Vitals, live production HTML. Scores below are **estimated from code evidence**, not measured lab/field runs.

---

## Executive summary

The site is a **single-page, fully client-rendered experience**. The craft (storm particles, scroll reveals, video portfolio) is strong for brand — and **hostile to Lighthouse, crawlers, and AI extractors**.

| Pillar | Est. health | Status |
|--------|-------------|--------|
| **Performance** | ~25–40 / 100 | Critical |
| **SEO** | **32 / 100** | Critical |
| **GEO / AI visibility** | ~20 / 100 | Critical |
| **Best practices / security** | ~45 / 100 | Poor |

**Top 5 do-first fixes** (combined ~1.5 hours):

1. Fonts: drop CSS `@import` Google Fonts → `next/font` only  
2. `robots.ts` + `sitemap.ts` + full metadata + JSON-LD  
3. Lazy-load Three.js (`next/dynamic`, `ssr: false`)  
4. All videos `preload="none"` (or `metadata` for LCP candidate only)  
5. Security headers in `next.config.ts`

---

## SEO Health Index

* **Overall score: 32 / 100**  
* **Health status: Critical**

### Category breakdown

| Category | Score | Weight | Weighted |
|----------|------:|-------:|---------:|
| Crawlability & Indexation | 35 | 30 | 10.5 |
| Technical Foundations | 30 | 25 | 7.5 |
| On-Page Optimization | 40 | 20 | 8.0 |
| Content Quality & E-E-A-T | 25 | 15 | 3.8 |
| Authority & Trust Signals | 20 | 10 | 2.0 |
| **Total** | | **100** | **~32** |

**What keeps this from being higher:** no robots/sitemap, thin metadata, no schema, one-page hash IA, almost no extractable/citable content, heavy JS main-thread cost.

---

## 🔍 AUDIT RESULTS

### Performance Audit

#### P1 · 🔴 Critical — 148MB static assets in `public/`

| Field | Detail |
|-------|--------|
| **Impact** | Bandwidth, LCP, TTFB under congestion, mobile data, deploy size |
| **Evidence** | `du -sh public` → **148M**; largest: `Dam_Good_Fish_variety.mp4` 43M, `Walnut_Journey_Final(1).mp4` 35M, `Dam Good Fish Ad 1.mp4` 28M, `The Sock Street Ad 1.mp4` 20M |
| **Root cause** | Full client films committed as static files; not CDN-tiered / not on-demand |
| **Fix** | Move showcase films to object storage (S3/R2/CloudFront). Keep only intro + carousel clips (~2–4MB each, compressed). Poster images for offline/LCP. |

#### P2 · 🔴 Critical — `preload="auto"` on portfolio videos

| Field | Detail |
|-------|--------|
| **Impact** | LCP, network contention, mobile data |
| **Evidence** | `HeroSection.tsx` ~L332, ~L397: `preload="auto"` on motion videos |
| **Root cause** | Browser starts buffering videos early, competing with fonts/JS/hero |
| **Fix** | `preload="none"`; load `src` when in viewport (`IntersectionObserver` or play on enter). |

#### P3 · 🔴 Critical — Three.js + EffectComposer eagerly imported

| Field | Detail |
|-------|--------|
| **Impact** | TBT, JS parse/compile, INP, bundle size (~500KB+ gzipped class) |
| **Evidence** | `HeroSection.tsx` L12: static `import StormBackground`; `StormBackground.tsx` L4–7 imports `three` + postprocessing |
| **Root cause** | Client tree pulls WebGL stack on first paint path |
| **Fix** | `const StormBackground = dynamic(() => import('./StormBackground'), { ssr: false })`; optional idle/`requestIdleCallback` mount after intro. |

#### P4 · 🔴 Critical — Dual / render-blocking fonts

| Field | Detail |
|-------|--------|
| **Impact** | FCP, LCP, FOIT/FOUT |
| **Evidence** | `globals.css` L1: `@import url('https://fonts.googleapis.com/...')` for Inter; `layout.tsx` L2–21: Geist, Geist_Mono, Playfair via `next/font` |
| **Root cause** | CSS `@import` blocks render (fetch CSS → parse → fetch files); Inter also listed in `@theme --font-sans` |
| **Fix** | Remove Google CSS import. Load Inter (if needed) via `next/font/google`. Prefer one family + Playfair for display. |

#### P5 · 🔴 Critical — Entire page is one client tree

| Field | Detail |
|-------|--------|
| **Impact** | TTI, hydration cost, SEO/GEO extractability of first HTML |
| **Evidence** | `page.tsx` only renders `<LogoIntro />`; LogoIntro is `"use client"` and mounts Hero/About/Contact |
| **Root cause** | No Server Components shell; zero meaningful HTML without JS |
| **Fix** | Server shell: metadata, semantic copy, FAQ, schema in RSC; client islands only for animations/3D/menu. |

#### P6 · 🔴 Critical — Three animation libraries + 50K particles

| Field | Detail |
|-------|--------|
| **Impact** | Main-thread long tasks, battery, mobile FPS |
| **Evidence** | package.json: gsap, framer-motion, lenis, three; StormBackground L80: `50000` / `30000` / `15000` particles |
| **Root cause** | Overlapping responsibilities; high GPU fill + post-processing |
| **Fix** | Keep GSAP+ScrollTrigger as scroll source of truth; limit Framer to small UI; lower mobile particles further (e.g. 5–8K); disable EffectComposer on low-end via existing device profiles. |

#### P7 · 🟡 Warning — Intro video always autoplays (2.8MB)

| Field | Detail |
|-------|--------|
| **Impact** | LCP candidate; delayed interaction |
| **Evidence** | `LogoIntro.tsx` L56–62: `/intro.mp4` autoPlay |
| **Fix** | Short poster + optional skip; compress intro; consider reduced-motion path (`prefers-reduced-motion`). |

#### P8 · 🟡 Warning — CloudFront contact video, no lazy strategy

| Field | Detail |
|-------|--------|
| **Impact** | Extra bandwidth when contact is far below fold |
| **Evidence** | `ContactSection.tsx` L77–87: autoplay loop external MP4 |
| **Fix** | `preload="none"` + play when in view; poster frame. |

#### P9 · 🟡 Warning — Team image sizes / formats

| Field | Detail |
|-------|--------|
| **Impact** | LCP for team section, CLS if dimensions wrong |
| **Evidence** | `Jared1.png` **700KB**; others JPEG 36–148KB; `next/image` used for team (good) |
| **Fix** | Convert headshots to WebP/AVIF, ~200–400px display width, target &lt;80KB each. |

#### P10 · 🟡 Warning — Menu images from picsum.photos

| Field | Detail |
|-------|--------|
| **Impact** | Third-party latency, privacy, reliability |
| **Evidence** | `LogoIntro.tsx` L110–114 |
| **Fix** | Self-host portfolio stills in `public/` or CDN. |

#### P11 · 🟢 Info — No image formats / remotePatterns config

| Field | Detail |
|-------|--------|
| **Evidence** | `next.config.ts` only sets turbopack root |
| **Fix** | Enable modern formats, cache headers, `images` config as needed. |

---

### SEO Audit

#### S1 · 🔴 Critical — No robots.txt / sitemap

| Field | Detail |
|-------|--------|
| **Category** | Crawlability & Indexation |
| **Evidence** | Missing `public/robots.txt`, `app/robots.ts`, `app/sitemap.ts` |
| **Severity / Confidence** | Critical / High |
| **Score impact** | −25 crawl category |
| **Why it matters** | No crawl policy, no URL inventory for Google |
| **Fix** | Next.js App Router: `app/robots.ts`, `app/sitemap.ts` |

#### S2 · 🔴 Critical — Thin metadata (no OG / Twitter / canonical)

| Field | Detail |
|-------|--------|
| **Category** | On-Page Optimization |
| **Evidence** | `layout.tsx` L23–26: title + short description only |
| **Severity / Confidence** | Critical / High |
| **Score impact** | −15 on-page, −10 trust |
| **Why it matters** | Weak SERP snippets; ugly social shares; no canonical |
| **Fix** | Expand `Metadata` API: title template, keywords (sparingly), `openGraph`, `twitter`, `alternates.canonical`, `metadataBase` |

#### S3 · 🔴 Critical — No structured data (JSON-LD)

| Field | Detail |
|-------|--------|
| **Category** | On-Page + Authority |
| **Evidence** | Grep: no Organization / LocalBusiness / FAQ schema in app |
| **Severity / Confidence** | Critical / High |
| **Score impact** | −10 on-page, −5 authority; hurts GEO heavily |
| **Fix** | `Organization` + `ProfessionalService` / `LocalBusiness` (Goa) + `WebSite` + later `FAQPage` |

#### S4 · 🔴 Critical — Heading hierarchy broken

| Field | Detail |
|-------|--------|
| **Category** | On-Page Optimization |
| **Evidence** | LogoIntro L67: `<h1>Vgen</h1>`; Hero L279: `<h2>Vgen</h2>`; ScrollReveal L118: long marketing copy as `<h2>`; multiple section h2s |
| **Severity / Confidence** | High / High |
| **Score impact** | −10 on-page |
| **Why it matters** | Confuses document outline; dilutes primary H1 |
| **Fix** | One H1: brand + primary value (“Web, AI Automation & Content Agency in Goa”). Logo → div/span. Body copy → p. Section titles → h2. |

#### S5 · 🔴 Critical — Single page + hash navigation only

| Field | Detail |
|-------|--------|
| **Category** | Crawlability & Indexation |
| **Evidence** | Menu links `#home` `#work` `#team` `#expertise` `#contact` |
| **Severity / Confidence** | High / High |
| **Score impact** | −15 crawl (cannot rank service pages separately) |
| **Why it matters** | Cannot own “web development agency Goa” vs “AI automation agency” as separate landers |
| **Fix** | Batch 3: real routes `/services/*`, `/work`, `/about`, `/contact` with RSC content |

#### S6 · 🟡 Warning — Title/description not aligned to target queries

| Field | Detail |
|-------|--------|
| **Evidence** | Title: “Vgen-Next Generation Digital Studio”; desc about “visual production and generative media” |
| **Target queries** | web development agency Goa, AI automation agency India, Next.js development agency, etc. |
| **Fix** | e.g. `Vgen | Web Development, AI Automation & Content Agency in Goa` |

#### S7 · 🟡 Warning — Semantic HTML incomplete

| Field | Detail |
|-------|--------|
| **Evidence** | Mix of `div` wrappers; no `<main>`, inconsistent `<section>`/`nav`/`footer` |
| **Fix** | Landmarks: header, main, nav, footer |

#### S8 · 🟡 Warning — Contact form is mailto only

| Field | Detail |
|-------|--------|
| **Evidence** | `ContactSection.tsx` L66: `mailto:hello@vgen.com` (also email domain inconsistency: `vgen.com` vs `vgen.co` vs `vgen.studio`) |
| **Fix** | Server Action or API route + CRM; fix brand email consistency |

#### S9 · 🟡 Warning — No alt text strategy beyond names

| Field | Detail |
|-------|--------|
| **Evidence** | Team `alt={member.name}` only |
| **Fix** | Descriptive alts: “Noah Menezes, developer at Vgen agency, Goa” |

#### S10 · 🟢 Info — `lang="en"` set correctly

| Field | Detail |
|-------|--------|
| **Evidence** | `layout.tsx` L35 |
| **Note** | Fine for EN; add `hi` later only if real Hindi content ships |

---

### GEO / AI Visibility Audit

Princeton GEO (KDD 2024) boosts that matter here: **citations +40%**, **statistics +37%**, **expert quotes +30%**. Current site delivers almost none of these in crawlable form.

#### G1 · 🔴 Critical — Content not extractable

| Field | Detail |
|-------|--------|
| **Evidence** | Key claims live in GSAP-animated H2s, client-only tree; minimal static HTML body |
| **Impact** | ChatGPT / Perplexity / AI Overviews cannot pull clean 40–60 word answer blocks |
| **Fix** | Server-rendered “What is Vgen?” definition (50 words), services list, location, offer |

#### G2 · 🔴 Critical — No FAQ, comparisons, or stats

| Field | Detail |
|-------|--------|
| **Evidence** | No FAQ section; no client counts; no case metrics; no vs-pages |
| **Fix** | FAQ block + FAQ schema; 3–5 real stats; later “Next.js agency for startups” guide |

#### G3 · 🔴 Critical — Services buried in motion UI

| Field | Detail |
|-------|--------|
| **Evidence** | Subtitle “Web · App · AI Agent Services”; About h2 describes services but inside animation panel |
| **Fix** | Plain HTML service cards with H2s matching queries |

#### G4 · 🔴 Critical — No explicit AI crawler policy

| Field | Detail |
|-------|--------|
| **Evidence** | No robots.txt (defaults allow, but no deliberate allowlist/documentation) |
| **Fix** | Allow GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Bingbot; optional block CCBot only if training opt-out desired |

#### G5 · 🟡 Warning — Weak E-E-A-T packaging

| Field | Detail |
|-------|--------|
| **Evidence** | Team grid has roles/emails (good raw material) but no author pages, credentials, case studies |
| **Fix** | Team bios as extractable text; LinkedIn already linked — add short “expertise” paragraphs |

#### G6 · 🟡 Warning — No blog / knowledge base

| Field | Detail |
|-------|--------|
| **Impact** | Zero topical authority surface for long-tail AI citations |
| **Fix** | Batch 4 content program (see plan) |

#### G7 · 🟢 Info — Brand entity signals exist partially

| Field | Detail |
|-------|--------|
| **Evidence** | Team emails `@vgen.studio`, Instagram/LinkedIn links |
| **Fix** | SameAs in Organization schema; consistent NAP (name, address, phone) |

---

### Best Practices & Security Audit

#### B1 · 🔴 Critical — No security headers

| Field | Detail |
|-------|--------|
| **Evidence** | `next.config.ts` has no `headers()` |
| **Missing** | CSP, HSTS, X-Frame-Options / frame-ancestors, Referrer-Policy, Permissions-Policy, X-Content-Type-Options |
| **Fix** | Configure in `next.config.ts` (Vercel-compatible) |

#### B2 · 🟡 Warning — Email domain inconsistency

| Field | Detail |
|-------|--------|
| **Evidence** | `hello@vgen.com` (contact form), `hello@vgen.co` (menu), `*@vgen.studio` (team) |
| **Impact** | Trust, deliverability, brand entity confusion for SEO/AI |

#### B3 · 🟡 Warning — External dependencies without integrity story

| Field | Detail |
|-------|--------|
| **Evidence** | picsum.photos; CloudFront video URL |
| **Fix** | First-party assets; CSP allowlist for remaining CDNs |

#### B4 · 🟢 Info — HTTPS / Vercel defaults

| Field | Detail |
|-------|--------|
| **Note** | Vercel provides TLS; still set HSTS explicitly for Lighthouse best practices |

---

## 📋 PRIORITIZED ACTION PLAN

### Batch 1: Quick Wins (&lt; 1 hour each · ship first)

| # | Action | Files | Est. impact |
|---|--------|-------|-------------|
| 1.1 | Remove Inter `@import`; consolidate fonts via `next/font` | `globals.css`, `layout.tsx` | FCP/LCP −0.5–1.0s |
| 1.2 | Full metadata + `metadataBase` + OG/Twitter/canonical | `layout.tsx`, `public/og.png` | SEO +10–15 |
| 1.3 | `app/robots.ts` + `app/sitemap.ts` | new files | Crawl foundation |
| 1.4 | JSON-LD Organization + LocalBusiness + WebSite | `layout.tsx` or `components/JsonLd.tsx` | SEO/GEO schema |
| 1.5 | Video `preload="none"` | `HeroSection.tsx`, Contact video | Network −heavy |
| 1.6 | Security headers | `next.config.ts` | Best practices +10–15 |
| 1.7 | Fix heading: single H1, logo not H1 | `LogoIntro`, `HeroSection`, `ScrollReveal` | On-page SEO |
| 1.8 | Unify email to one domain | Contact + menu | Trust |

**Expected after Batch 1:** SEO Health ~50–55; Performance lab score +15–25 pts; share previews work.

### Batch 2: Medium Effort (1–4 hours · staging)

| # | Action | Files | Est. impact |
|---|--------|-------|-------------|
| 2.1 | Dynamic import StormBackground | `HeroSection.tsx` | Bundle/TBT win |
| 2.2 | Particle + post-FX budget by device | `StormBackground.tsx`, DeviceLogic | Mobile FPS |
| 2.3 | Compress/convert Jared1 + headshots WebP | `public/`, Image paths | Image weight |
| 2.4 | Viewport-based video loading | Hero carousels | LCP/network |
| 2.5 | Replace picsum with owned images | `LogoIntro.tsx` | Reliability |
| 2.6 | Server-rendered definition + FAQ strip | new RSC section on home | GEO extractability |
| 2.7 | Semantic landmarks + skip link | layout / LogoIntro | A11y + SEO |
| 2.8 | Offload or stream huge client reels | public → CDN | Deploy size |

**Expected after Batch 2:** Lighthouse Performance ~60–75 (mobile still hard); GEO baselined.

### Batch 3: Architecture (1–2 days · full QA)

| # | Action | Notes |
|---|--------|-------|
| 3.1 | RSC shell + client islands | Keep animations; split “use client” |
| 3.2 | Routes: `/services/web`, `/services/ai`, `/services/content`, `/work`, `/about`, `/contact` | One primary keyword cluster each |
| 3.3 | Case study pages for portfolio projects | Link from video work section |
| 3.4 | Real form backend | Resend/Formspree/API + spam protection |
| 3.5 | Reduce Framer Motion surface area | Prefer GSAP for scroll; Framer for micro UI |
| 3.6 | Reduced-motion path | Skip intro video + lower particles |

### Batch 4: Content strategy (ongoing · GEO engine)

Prioritize formats AI cites most (comparisons ~33%, guides ~15%, original data ~12%):

| Priority | Content piece | Target query / use |
|----------|---------------|--------------------|
| 1 | FAQ page (10 Qs) + FAQ schema | “What does a digital agency in Goa do?”, pricing process, stack |
| 2 | “Web development agency in Goa” service page | Local SEO primary |
| 3 | “AI agent automation for startups in India” | AI automation agency India |
| 4 | Case study: Copperleaf / Sony headphone / military (with metrics) | Social proof + stats (+37% GEO) |
| 5 | “Next.js development agency” technical guide | Developer-intent SEO |
| 6 | Comparison: “In-house vs agency vs freelancers for AI automation” | Comparison citations |
| 7 | Team/expert quotes with titles | Quotes +30% GEO |
| 8 | Google Business Profile + consistent NAP | Local pack |
| 9 | Third-party: Clutch/GoodFirms, LinkedIn company, Reddit value posts | AI third-party citation bias |
| 10 | Quarterly refresh dates on all guides | Freshness signals |

**Content block templates to add on homepage (server HTML):**

```text
DEFINITION (≈50 words):
Vgen is a digital production agency in Goa, India, specializing in
web development, AI agent automation, and content creation for startups
and brands. We design high-performance web apps, deploy intelligent
workflows, and produce campaigns that convert.

STATS (replace with real numbers):
- X projects shipped since YYYY
- X% average Lighthouse performance on client launches
- Based in Goa · working with clients across India and globally
```

---

## 💻 CODE CHANGES (reference implementations)

### Fix 1: Fonts — remove render-blocking CSS import

**File:** `app/globals.css`  
**Before:**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
```
**After:** delete that line; set `--font-sans` to `var(--font-geist-sans)` or add Inter via `next/font` in `layout.tsx`.

**Expected:** FCP/LCP −0.5–1.0s; remove extra RTT to fonts.googleapis.com.

---

### Fix 2: Metadata + Open Graph

**File:** `app/layout.tsx` (illustrative)

```ts
export const metadata: Metadata = {
  metadataBase: new URL("https://vgen.studio"),
  title: {
    default: "Vgen | Web Development, AI Automation & Content Agency in Goa",
    template: "%s | Vgen",
  },
  description:
    "Vgen is a Goa-based digital production agency for startups and brands: Next.js web development, AI agent automation, and content creation that converts.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vgen.studio",
    siteName: "Vgen",
    title: "Vgen | Web, AI Automation & Content Agency",
    description:
      "Web development, AI agents, and content production from Goa, India.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Vgen agency" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vgen | Web, AI Automation & Content Agency",
    description:
      "Next.js development, AI automation, and content creation for ambitious brands.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};
```

Add `public/og.png` (1200×630).

---

### Fix 3: robots + sitemap

**File:** `app/robots.ts`
```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
    ],
    sitemap: "https://vgen.studio/sitemap.xml",
  };
}
```

**File:** `app/sitemap.ts`
```ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://vgen.studio";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    // add service/case URLs as they ship
  ];
}
```

---

### Fix 4: Lazy-load Three.js storm

**File:** `components/HeroSection/HeroSection.tsx`
```ts
import dynamic from "next/dynamic";

const StormBackground = dynamic(() => import("./StormBackground"), {
  ssr: false,
  loading: () => null,
});
```
Remove static `import StormBackground from "./StormBackground"`.

**Expected:** Initial JS −~500KB class size; lower TBT; keep visual USP after hydrate.

---

### Fix 5: Video preload

**File:** `components/HeroSection/HeroSection.tsx`  
Change both `preload="auto"` → `preload="none"`.

**File:** `components/ContactSection/ContactSection.tsx`  
Add `preload="none"` on the CloudFront video; consider play-on-view.

---

### Fix 6: Security headers

**File:** `next.config.ts`
```ts
const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(import.meta.dirname || process.cwd()) },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Start CSP report-only, then enforce after allowlisting CDNs/fonts
          // { key: "Content-Security-Policy-Report-Only", value: "default-src 'self'; ..." },
        ],
      },
    ];
  },
};
```

---

### Fix 7: JSON-LD (Organization + LocalBusiness)

```tsx
// components/JsonLd.tsx — render from server layout
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vgen.studio/#organization",
      name: "Vgen",
      url: "https://vgen.studio",
      email: "hello@vgen.studio",
      sameAs: [
        // official LinkedIn/Instagram company URLs
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://vgen.studio/#local",
      name: "Vgen",
      image: "https://vgen.studio/og.png",
      url: "https://vgen.studio",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Goa",
        addressCountry: "IN",
      },
      areaServed: ["IN", "Worldwide"],
      serviceType: [
        "Web Development",
        "AI Agent Automation",
        "Content Creation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://vgen.studio/#website",
      url: "https://vgen.studio",
      name: "Vgen",
      publisher: { "@id": "https://vgen.studio/#organization" },
    },
  ],
};
```

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
```

---

### Fix 8: Heading cleanup (pattern)

- LogoIntro logo: change `<h1>` → `<div role="banner">` or `<p className=...>`  
- Hero landing: one `<h1>`: `Web Development, AI Automation & Content Agency`  
- ScrollReveal: change wrapper from `<h2>` to `<p>` or `<div>`  

---

## 📊 PROJECTED SCORE IMPROVEMENTS

| Metric | Current (est.) | After Batch 1 | After Batch 2 | After All |
|--------|----------------|---------------|---------------|-----------|
| Lighthouse Performance (mobile) | 20–35 | 35–50 | 55–70 | 75–90* |
| Lighthouse SEO | 50–70 | 85–95 | 90–100 | 95–100 |
| Lighthouse Best Practices | 70–80 | 85–95 | 90–100 | 95–100 |
| SEO Health Index | 32 | 52 | 65 | 80+ |
| GEO / citation readiness | Very low | Low–med | Medium | High |
| `public/` weight | 148MB | 148MB | ~20–40MB | ~10–20MB |

\*90+ mobile Performance with 3D + video requires aggressive budgets (lazy 3D, compressed media, RSC shell). Desktop 90+ is more realistic first.

---

## Measurement plan (do together)

1. Confirm production URL and primary email domain.  
2. Run Lighthouse mobile + desktop on production/preview (or PageSpeed Insights).  
3. Optional: WebPageTest for filmstrip of intro video.  
4. After Batch 1: re-score SEO Health Index.  
5. Monthly: 10 queries in ChatGPT / Perplexity / AI Overviews (citation log).  
6. Connect GSC + GA4 when live.

---

## Collaboration checkpoint

**Recommended next step:** implement **Batch 1** in a branch (`audit/batch-1-quick-wins`) without touching animation quality.

Confirm before coding:

1. Canonical domain (www vs apex)?  
2. Public email: `hello@vgen.studio` vs `.co` vs `.com`?  
3. Real Goa address + phone for LocalBusiness (or city-only)?  
4. Ship Batch 1 code now, or refine plan first?

---

*Report generated from repository evidence. Re-run after each batch with Lighthouse + GSC for measured deltas.*
