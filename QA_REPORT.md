# QA Report — Mountain Trail Nepal (Next.js)

**Date:** 2026-12-10
**Commit reviewed:** `52f4730` (branch `main`, clean tree)
**Stack:** Next.js 16.4.6 (Turbopack, App Router, `cacheComponents`, `partialPrefetching`) · React 19.3 · Tailwind CSS 4.3 · GSAP · Embla Carousel · headless WordPress (`/wp-json/site/v1`)
**Size:** 268 tracked files, ~9,600 lines of TS/TSX, 32 MB `public/`

---

## 1. Summary

| Area | Result |
|---|---|
| TypeScript (`tsc --noEmit`) | ✅ Pass, 0 errors |
| ESLint (`npm run lint`) | ❌ **4 errors, 2 warnings** |
| Production build (`next build`) | ✅ Pass, 15 routes prerendered |
| `npm audit` (prod deps) | ✅ 0 vulnerabilities |
| Automated tests | ❌ None (no test runner, no test files) |
| CI pipeline | ❌ None |
| Live CMS integration | ❌ **Every API module is hard-wired to mock data** |

**Overall:** The project compiles and builds, but it is **not production-ready**. The main blocker is that **no page fetches live CMS data**. Forms don't submit, lint fails, and there are no tests.

---

## 2. Critical Issues

### C1. All API calls are disabled by `USE_MOCK_DATA = true`
Every data module short-circuits before calling `fetch`:

| File | Line | Behaviour when mocked |
|---|---|---|
| [lib/api/header.ts](lib/api/header.ts#L24) | 24 | mock / null |
| [lib/api/homepage.ts](lib/api/homepage.ts#L124) | 124 | returns `null` |
| [lib/api/blog.ts](lib/api/blog.ts#L49) | 49 | returns `null` |
| [lib/api/single-blog.ts](lib/api/single-blog.ts#L52) | 52 | returns `MOCK_BLOG` for **any** slug |
| [lib/api/itinerary.ts](lib/api/itinerary.ts#L125) | 125 | looks up `MOCK_ITINERARIES` |
| [lib/api/service.ts](lib/api/service.ts#L72) | 72 | mock |
| [lib/api/faq.ts](lib/api/faq.ts#L13) | 13 | returns `null` |
| [lib/api/contact.ts](lib/api/contact.ts#L54) | 54 | returns `null` |
| [lib/api/responsible-tourism.ts](lib/api/responsible-tourism.ts#L62) | 62 | returns `null` |

The following are pure stubs that always return `null`, with no fetch implemented:
- [lib/api/about.ts:62](lib/api/about.ts#L62) `getAboutUsPage`
- [lib/api/meet-our-team.ts:9](lib/api/meet-our-team.ts#L9) `getMeetOurTeamPage`
- [lib/api/traveler-reviews.ts:20](lib/api/traveler-reviews.ts#L20) `getTravelerReviewsPage`

**Fix:** Replace the hard-coded constants with one env-driven flag, for example `process.env.USE_MOCK_DATA === "true"` in `lib/config.ts`. Then implement the three stubs and point them at real endpoints. `API_ENDPOINTS` has no about, team, or reviews entries yet.

### C2. `/blog/[slug]` never returns 404
[lib/api/single-blog.ts:155](lib/api/single-blog.ts#L155) returns `{ slug, ...MOCK_BLOG }` for any slug. Every URL such as `/blog/anything` renders a full article with HTTP 200. This is an SEO and soft-404 problem, and the build already prerendered one such page.

### C3. Contact and newsletter forms don't submit
- [modules/shared/components/contact-us/contact-form.tsx:112](modules/shared/components/contact-us/contact-form.tsx#L112): `// TODO: POST new FormData(...) to the enquiry endpoint`
- [components/ui/newsletter-form.tsx:16](components/ui/newsletter-form.tsx#L16): `// TODO: connect to newsletter endpoint`

Worse, the contact form calls `setSent(true)` and **shows a success message**, so users believe their enquiry was sent while it is discarded. The newsletter form just clears the input. Implement a Server Action or route handler, validate input on the server, add spam protection (honeypot or captcha), and show success and error states.

---

## 3. High Severity

### H1. ESLint fails (4 errors), so any lint gate in CI would block deploys
Rule `react-hooks/set-state-in-effect`, calling `setState` synchronously inside `useEffect`:
- [components/Aboutpage/our-story/service-guides-section.tsx:71](components/Aboutpage/our-story/service-guides-section.tsx#L71)
- [components/Homepage/testimonials-section.tsx:170](components/Homepage/testimonials-section.tsx#L170)
- [components/Single-Service/service-guides-section.tsx:65](components/Single-Service/service-guides-section.tsx#L65)
- [components/Single-blog/blog-sidebar.tsx:20](components/Single-blog/blog-sidebar.tsx#L20)

For Embla, drop the initial `onSelect(emblaApi)` call and derive the initial state, or subscribe only. For `shareUrl`, compute it in the share click handler, or use `useSyncExternalStore`.

Warnings:
- [app/layout.tsx:51](app/layout.tsx#L51): unused `LOGO` constant
- [components/Homepage/local-favorites-section.tsx:1](components/Homepage/local-favorites-section.tsx#L1): unused `Section` import

### H2. Unsanitised HTML injection
- [components/layouts/site-footer.tsx:263](components/layouts/site-footer.tsx#L263): `dangerouslySetInnerHTML={{ __html: copyrightHtml }}`
- [components/Single-blog/single-hero-blog.tsx:53](components/Single-blog/single-hero-blog.tsx#L53): `dangerouslySetInnerHTML={{ __html: hero.date }}`

Once live, these render raw CMS strings. A compromised or mis-edited WordPress field becomes stored XSS on every page. Sanitise the HTML (for example with `sanitize-html` or DOMPurify on the server), or render plain text. A date should never need HTML.

### H3. Caching strategy is inconsistent with `cacheComponents`
- Most fetchers use `cache: "no-store"` (blog, single-blog, faq, contact, itinerary, service). Only the footer (`"use cache"` + `cacheLife("days")`) and traveler-reviews (`cacheLife({ revalidate: 60 })`) opt into caching explicitly.
- The current build shows every route as static or ISR with 1-day revalidation, **but only because the mocks skip `fetch`**. Once mocks are off, `no-store` fetches will make these routes dynamic, or will need Suspense boundaries. Expect build-time "uncached data accessed outside Suspense" errors or a jump in WordPress load.
- **Fix:** Decide a policy per resource, for example `"use cache"` + `cacheLife("hours")` + `cacheTag("blog")`. Add a WordPress webhook that calls `revalidateTag` on publish.

### H4. Root layout blocks every page on the header API
[app/layout.tsx:56](app/layout.tsx#L56) awaits `getHeaderData()` for every route. Once that call is live, a slow WordPress response delays the whole site. Cache it (`"use cache"`, as the footer already does) or stream the header in a Suspense boundary.

### H5. No error or loading boundaries
There are no `error.tsx`, `global-error.tsx`, or `loading.tsx` files anywhere in `app/`. All fetchers swallow errors and return `null` silently, so a CMS outage renders empty pages with HTTP 200 and nothing is logged.
**Fix:** Log in the `catch` blocks, add `app/error.tsx`, and decide where `null` should mean `notFound()` and where it should mean "show fallback".

### H6. Broken internal links (404s)
- The blog listing lives at `/blogs`, but the "Explore all Blogs" CTA ([lib/api/single-blog.ts:123](lib/api/single-blog.ts#L123)) and the `SingleBlogHero` back link ([components/Single-blog/single-hero-blog.tsx:25](components/Single-blog/single-hero-blog.tsx#L25)) both point to `/blog`. That path falls through to `/[slug]` and 404s.
- The header fallback navigation ([components/layouts/site-header.tsx:14-40](components/layouts/site-header.tsx#L14-L40)) links to nested routes that don't exist, such as `/experiences/*`, `/destinations/*`, and `/destinations/wellness/pokhara`. "Kathmandu" points to `/yoga-meditation-retreat-ghandruk`.
- The mock header menu ([lib/api/header.ts:37-51](lib/api/header.ts#L37-L51)) links to `/experiences`, `/destinations`, `/about-us`, and `/journal`, all of which 404. Its child slugs (`day-hikes`, `cultural`, …) also don't match the real service slugs (`day-hikes-nature-walks`, …). `mapHeaderMenu` drops `children` entirely.
- The experience template's fallback back link is `/experiences`, which 404s.
- Footer ([components/layouts/site-footer.tsx](components/layouts/site-footer.tsx)): `/contact-us` (lines 71, 187) should be `/contact`, `/faqs` (line 77) should be `/faq`, `/trips/*` (lines 50–53) doesn't exist, and `/about-us#team` / `#why` point to a page that doesn't exist.
- The search form defaults to `action="/experiences"` ([components/ui/search-form.tsx:21](components/ui/search-form.tsx#L21)), which 404s, and nothing reads the `q` param.
- The booking card's fallback CTAs `#reserve` / `#inquire` ([components/Itinerarypage/booking-card.tsx:23](components/Itinerarypage/booking-card.tsx#L23)) target no element, and the selected traveller count is never used.
- A test link remains in production code: [components/Homepage/journeys-section.tsx:45](components/Homepage/journeys-section.tsx#L45) (`// test link to the itinerary page`).

**Fix:** Settle on one URL scheme (the content is flat `/[slug]`), align every link with it, and add a link-checker to E2E tests.

### H7. `getAllBlogSlugs` reads the wrong endpoint
[lib/api/single-blog.ts:184](lib/api/single-blog.ts#L184) fetches `API_ENDPOINTS.blog` and expects `Blog[]`. [lib/api/blog.ts:55](lib/api/blog.ts#L55) reads the same endpoint as a `BlogPage` object (`hero` / `editors_pick` / `articles`). With live data, `.map` throws, the code falls back to `[]`, and `generateStaticParams` builds only `"placeholder"` ([app/blog/[slug]/page.tsx:8](app/blog/[slug]/page.tsx#L8)).

### H8. API outages become 404s
Fetchers convert network errors, 5xx responses, and other `!ok` responses into `null`. `resolveSlug` adds `.catch(() => null)` on top. A WordPress outage therefore triggers `notFound()` on `/[slug]` and `/blog/[slug]`, returning a 404 that search engines may de-index.
**Fix:** Return `null` only on an upstream 404 and throw on everything else so `error.tsx` handles it.

---

## 4. Medium Severity

| # | Issue | Location | Recommendation |
|---|---|---|---|
| M1 | `/[slug]` has no `generateMetadata`, so service and experience pages fall back to the generic site title and description | [app/[slug]/page.tsx](app/[slug]/page.tsx) | Add `generateMetadata` using `resolveSlug` (already wrapped in `cache()` for exactly this) |
| M2 | `/blog/[slug]` has no per-post metadata | [app/blog/[slug]/page.tsx](app/blog/[slug]/page.tsx) | Add `generateMetadata` with title, description, OG image |
| M3 | No `sitemap.ts`, `robots.ts`, or default OG image | `app/` | Add them; a travel site depends on organic search |
| M4 | `getItineraryBySlug` doesn't URL-encode the slug, even though `API_ENDPOINTS.itinerarySlug` already does | [lib/api/itinerary.ts:482](lib/api/itinerary.ts#L482) | Use `API_ENDPOINTS.itinerarySlug({ slug })`; same for services |
| M5 | `resolveSlug` calls both the services and itinerary APIs on every `/[slug]` hit, and its `.catch(() => null)` hides failures | [lib/api/resolve-slug.ts](lib/api/resolve-slug.ts) | Acceptable short-term. Long-term, use a single `/resolve/{slug}` WordPress endpoint returning `{type, data}` |
| M6 | Route naming is inconsistent: `/blogs` (list) vs `/blog/[slug]` (detail) | `app/blogs`, `app/blog` | Pick one prefix (`/blog` and `/blog/[slug]`) and redirect the other in `next.config.ts` |
| M7 | No `images.remotePatterns` in `next.config.ts` | [next.config.ts](next.config.ts) | When the CMS returns absolute image URLs, `next/image` will throw. Add the WordPress host |
| M8 | Large unoptimised media in `public/`: `footer-bg.mp4` 8.7 MB, `hero-bg.mp4` 5.7 MB, `banner.jpg` 2.2 MB, `leaf-right.svg` 1.2 MB, several SVGs of 0.6–0.7 MB | `public/images/` | Re-encode video (target under 2 MB, WebM + MP4, `poster`, `preload="none"` for the footer). Convert raster-heavy SVGs to WebP/AVIF. Serve from a CDN or the CMS |
| M10 | Brand appears twice in page titles. The root template is `%s \| Mountain Trail Nepal`, and some pages already include the brand, producing "About Us \| Mountain Trail Nepal \| Mountain Trail Nepal" | [our-story/page.tsx:6](app/about-us/our-story/page.tsx#L6), [team/page.tsx:6](app/about-us/team/page.tsx#L6), [traveler-reviews/page.tsx:8](app/about-us/traveler-reviews/page.tsx#L8) | Remove the brand suffix from page-level titles |
| M11 | Every page inherits the root `openGraph` (same URL, title, and description). There is no OG image and no Twitter card | [app/layout.tsx:41](app/layout.tsx#L41) | Set `openGraph` per page; add `app/opengraph-image.*` |
| M12 | `/[slug]` has no `generateStaticParams`, even though `getAllServiceSlugs` and `getAllItinerarySlugs` exist but are never called | [app/[slug]/page.tsx](app/[slug]/page.tsx) | Combine both slug lists. Under `cacheComponents` this must return at least one param |
| M13 | The service template fetches the entire homepage just for fallback testimonials, so each service page makes 3 upstream calls | [service-detailed-template.tsx:17](modules/shared/services/template/service-detailed-template.tsx#L17) | Use a dedicated testimonials endpoint, and cache it |
| M14 | API JSON is type-cast, not validated (`as { success; data }`). A missing CMS field reaches components typed as required | all `lib/api/*.ts` | Validate with zod, or mark nested fields optional |
| M15 | Unused endpoints (`footer`, `itinerarySlug`, `blogSlug`). No endpoints exist for about, team, why-choose-us, or reviews. `getFooterSettings` and `getWhyChooseUsPage` are also stubs | [lib/api/endpoints.ts](lib/api/endpoints.ts) | Complete the endpoint map and use the slug helpers |
| M9 | `BASE_URL` defaults to the production domain when the env var is missing, so preview and staging builds emit production canonicals | [lib/config.ts](lib/config.ts) | Fail the build if `NEXT_PUBLIC_BASE_URL` is unset outside development; add `.env.example` |

### UI, Accessibility & Performance

| # | Severity | Issue | Location | Recommendation |
|---|---|---|---|---|
| U1 | High | Every animated heading, including the hero `<h1>`, starts `visibility: hidden` and appears only after JS hydration plus `document.fonts.ready`. With no JS, headings never appear, and LCP is delayed. SplitType also splits text into per-character spans even under reduced motion, so screen readers may read it letter by letter | [app/globals.css:193](app/globals.css#L193), [components/ui/letters-slide-up.tsx:68](components/ui/letters-slide-up.tsx#L68) | Skip the split under reduced motion; add `aria-label` on the parent and `aria-hidden` on the chars; add a no-JS fallback |
| U2 | High | Background videos autoplay on every page: the footer's 8.7 MB video and the hero's 5.7 MB video. `autoPlay` overrides `preload="metadata"`. There is no pause control (WCAG 2.2.2) and no reduced-motion check | [footer-background.tsx:15](modules/shared/components/homepage/footer-background.tsx#L15), [banner-video.tsx:12](modules/shared/components/homepage/banner-video.tsx#L12) | Lazy-mount the footer video on scroll into view; respect reduced-motion and Save-Data; add a pause button; compress the files |
| U3 | Medium | Mobile menu has no focus trap. Focus isn't moved into the menu on open or returned to the toggle on close | [header-mobile.tsx](modules/shared/site-header/header-mobile.tsx) | Trap focus and restore it to the toggle; make the background `inert` |
| U4 | Medium | Mega menu works on hover / focus-within only: no `aria-haspopup` or `aria-expanded`, and Escape doesn't close it. `mega-menu-closer` blurs focus to `<body>` | [header-desktop.tsx:34](modules/shared/site-header/header-desktop.tsx#L34), [mega-menu-closer.tsx:11](modules/shared/site-header/mega-menu-closer.tsx#L11) | Use a disclosure-button pattern |
| U5 | Medium | Local-favorites carousel autoplays every 3.5 s with `stopOnInteraction:false`, has no pause button, and duplicates slides when there are fewer than 8 (screen readers hear duplicate links) | [local-favorites-carousel.tsx:38](modules/shared/components/homepage/local-favorites-carousel.tsx#L38) | Add pause/prev controls; respect reduced motion; mark duplicated slides `aria-hidden` |
| U6 | Medium | `Reveal` sets server-rendered, above-the-fold content (including the hero) to opacity 0 on mount, causing a flash and a worse LCP | [components/ui/reveal.tsx:24](components/ui/reveal.tsx#L24) | Don't wrap above-the-fold content in `Reveal` |
| U7 | Medium | Shared FAQ accordion builds ids from the index (`faq-trigger-${index}`), which collide if two instances share a page | [modules/shared/components/faq/faq-accordion.tsx:14](modules/shared/components/faq/faq-accordion.tsx#L14) | Use `useId()` |
| U8 | Medium | Placeholder content would ship: the itinerary FAQ fallback repeats one Chitwan answer 4 times, and the FAQ hero repeats `JUNGLE_WALK_ITEM` 4 times | [components/Itinerarypage/faq-accordion.tsx:8](components/Itinerarypage/faq-accordion.tsx#L8), [components/Faq/faq-hero.tsx:31](components/Faq/faq-hero.tsx#L31) | Remove the fallbacks or hide the section when the CMS returns no data |
| U9 | Medium | Hero rating hardcodes `FULL_STARS = 4` regardless of the CMS rating | [components/Homepage/hero-section.tsx:12](components/Homepage/hero-section.tsx#L12) | Derive the star count from the data |
| U10 | Medium | Hover-only cards get `tabIndex={0}`, creating tab stops with no role or action | [why-travel-section.tsx:96](components/Homepage/why-travel-section.tsx#L96), [about-mission-vision.tsx:52](components/Aboutpage/our-story/about-mission-vision.tsx#L52) | Remove `tabIndex` |
| U11 | Medium | Header logo link has no accessible name when `logo` is null | [components/layouts/site-header.tsx:95](components/layouts/site-header.tsx#L95) | Add `aria-label="Mountain Trail Nepal home"` |
| U12 | Low | Decorative icons have descriptive alt text ("Arrow Icon", "search icon", "hero-pattern", "whatsapp-icon"), which is announced twice next to `aria-label` | many files | Use `alt=""` for decorative images |
| U13 | Low | Blog share links render with an empty URL until hydration | [components/Single-blog/blog-sidebar.tsx:20](components/Single-blog/blog-sidebar.tsx#L20) | Build the URL on the server from `BASE_URL` + slug (this also fixes the lint error) |
| U14 | Low | Whole sections are client components just for hover state or one `<select>` (`why-travel-section`, `about-mission-vision`, `booking-card`) | — | Push `"use client"` down to small leaf components |

What works well: GSAP timelines, ScrollTriggers, SplitType, Embla listeners, and window listeners are all cleaned up correctly. No raw `<img>` tags, and no `Math.random` or `Date` in render.

### Low
- [app/contact/page.tsx:1-29](app/contact/page.tsx#L1-L29): a dead, commented-out copy of the page.
- [app/about-us/traveler-reviews/page.tsx:1](app/about-us/traveler-reviews/page.tsx#L1): the path comment is wrong, and the `.catch` is redundant on a function that never throws.
- [lib/api/contact.ts:43](lib/api/contact.ts#L43) duplicates the `FaqItem` type from `faq.ts`.
- The footer's `getCurrentYear` is cached for days, so the copyright year can lag at New Year.
- [lib/api/resolve-slug.ts:12](lib/api/resolve-slug.ts#L12): the comment mentions `generateMetadata`, which doesn't exist.

---

## 5. Folder Structure & Code Organisation

### Current layout
```
app/                 routes (App Router)
components/          page-section components, grouped by page
  Aboutpage/ All-blog/ Contactpage/ Faq/ Homepage/ Itinerarypage/
  ResponsibleTourism/ Single-Service/ Single-blog/ traveler-reviews/
  layouts/ ui/
lib/
  api/               one fetcher + types per CMS resource
  config.ts utils.ts types/
modules/shared/      page templates + some interactive components
  blog/ contact/ experiences/ faq/ services/ traveler-reviews/  (template/)
  components/ site-header/
```

### Findings

| # | Issue | Detail |
|---|---|---|
| S1 | **Mixed folder naming conventions** | PascalCase (`Homepage`, `Aboutpage`), Kebab-Pascal (`All-blog`, `Single-Service`, `Single-blog`), and kebab-case (`traveler-reviews`, `layouts`, `ui`). Standardise on kebab-case (`home/`, `about/`, `blog-list/`, `blog-detail/`, `service/`, `itinerary/`) |
| S2 | **Blurry `components/` vs `modules/` boundary** | Templates live in `modules/shared/**/template`, but interactive pieces are split between `components/*` and `modules/shared/components/*`. FAQ accordions exist in both [components/Itinerarypage/faq-accordion.tsx](components/Itinerarypage/faq-accordion.tsx) and [modules/shared/components/faq/faq-accordion.tsx](modules/shared/components/faq/faq-accordion.tsx). The "shared" folder isn't actually shared. Suggested rule: `components/ui` for primitives, `features/<domain>/` for sections and templates |
| S3 | **Duplicated / misplaced files** | [components/Contactpage/faq-hero.tsx](components/Contactpage/faq-hero.tsx) and [components/Faq/faq-hero.tsx](components/Faq/faq-hero.tsx) are **byte-identical**. The two FAQ accordions ([Itinerarypage/faq-accordion.tsx](components/Itinerarypage/faq-accordion.tsx), [modules/shared/components/faq/faq-accordion.tsx](modules/shared/components/faq/faq-accordion.tsx)) share the same logic. `Single-Service/team-grid-section.tsx` is used only by the About team page. Keep one copy of each, with a `headingLevel` prop where needed, in a shared folder |
| S4 | **Dead code (never imported)** | [components/Itinerarypage/journeys-section.tsx](components/Itinerarypage/journeys-section.tsx), [components/Aboutpage/our-story/service-guides-section.tsx](components/Aboutpage/our-story/service-guides-section.tsx) (still carries one of the lint errors), and [components/Single-Service/testimonials-section.tsx](components/Single-Service/testimonials-section.tsx) (100% commented out). Delete them; the Homepage and Single-Service versions are the ones in use |
| S5 | **Cross-page coupling** | Templates import sections from other pages' folders, e.g. the experience template imports `Homepage/journeys-section`, and four templates import `Homepage/testimonials-section`. Promote reused sections to a shared folder |
| S6 | **Barrel files used inconsistently** | `index.ts` exists only in `Itinerarypage/` (exports 1 of 10 files) and `Aboutpage/our-story/`. Use barrels consistently or drop them |
| S7 | **Mock data mixed into the API layer** | Large mock objects inside `lib/api/*.ts` (e.g. `itinerary.ts` is 519 lines). Move them to `lib/mocks/` |
| S8 | **Repo hygiene** | `public/images/services/images - Shortcut.lnk` is a committed Windows shortcut (delete). `CLAUDE.md` is empty. `README.md` is the unmodified create-next-app boilerplate. No `.env.example`. Only one commit ("pushed"), so history is unusable for review |

---

## 6. Testing & Process Gaps

- **No tests at all.** Recommended minimum:
  - Unit (Vitest): `lib/utils.ts` (`cn`, `parsePrice`), every `lib/api/*` mapper including `mapHeaderMenu`, and `resolveSlug` priority.
  - E2E (Playwright): smoke test each route for a 200 status and an `h1`; unknown slug returns 404; contact form submits; mobile menu opens and closes; carousels advance.
  - Accessibility: `@axe-core/playwright` on every route.
  - Lighthouse CI budgets (LCP is at risk from the 5.7 MB hero video).
- **No CI.** Add a GitHub Action running `lint`, `tsc --noEmit`, `next build`, and tests on each PR.
- **Dependencies:** minor updates available (`next` 16.5.1, `react` 19.3.1, `lucide-react` 1.89). `@types/node` is pinned to `^20`; align it with the deployment Node version.

---

## 7. Route Inventory

| Route | Data source | Live? | Metadata | 404 handling |
|---|---|---|---|---|
| `/` | `getHomepageData` | ❌ mock (null) | root default | n/a |
| `/[slug]` | `resolveSlug` → service / itinerary | ❌ mock | ❌ none | ✅ `notFound()` |
| `/about-us/our-story` | `getAboutUsPage` | ❌ stub | ✅ | n/a |
| `/about-us/team` | `getMeetOurTeamPage` | ❌ stub | ✅ | n/a |
| `/about-us/why-choose-us` | `getWhyChooseUsPage` | ❌ stub | ✅ | n/a |
| `/about-us/responsible-tourism` | `getResponsibleTourismPageData` | ❌ mock | ✅ | n/a |
| `/about-us/traveler-reviews` | `getTravelerReviewsPage` | ❌ stub | ✅ | n/a |
| `/blogs` | `getBlogPageData` | ❌ mock | ✅ | n/a |
| `/blog/[slug]` | `getBlogBySlug` | ❌ mock | ❌ none | ❌ never 404s (C2) |
| `/contact` | `getContactPage` | ❌ mock | ✅ | n/a |
| `/faq` | `getFaqPage` | ❌ mock | ✅ | n/a |
| `/blog`, `/about-us`, `/experiences`, `/destinations`, `/journal` | — | no page, but linked from nav and CTAs | — | ❌ 404 (H6) |

---

## 8. Prioritised Action Plan

1. **Before launch (blockers):** C1 wire up live data · C2 blog 404s · C3 form submission · H1 fix lint · H2 sanitise HTML · H3/H4 caching policy · H6 broken links · H7 blog slugs endpoint
2. **Launch quality:** H5/H8 error boundaries and error handling · M1–M3, M10–M12 SEO (metadata, sitemap, robots, titles, OG) · U1–U2 hidden headings and autoplay video · U3–U11 accessibility · M7 remote images · M8 media weight · M9 env validation
3. **Maintainability:** S1–S8 structure clean-up · add tests and CI (section 6)

---

## Appendix — Commands Run

```
npx tsc --noEmit        → exit 0
npx eslint .            → 4 errors, 2 warnings
npx next build          → success, 15 routes (static / partial prerender, 1d revalidate)
npm audit --omit=dev    → 0 vulnerabilities
npm outdated            → minor updates only
```
