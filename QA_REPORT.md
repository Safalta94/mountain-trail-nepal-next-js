# QA Report — Mountain Trail Nepal (Next.js)

**Last checked:** 2026-12-15, commit `c9c76eb`
**Stack:** Next.js 16.4.6 (Turbopack, App Router, `cacheComponents`, `partialPrefetching`) · React 19.3 · Tailwind CSS 4.3 · GSAP · Embla Carousel · headless WordPress (`/wp-json/site/v1`)

This report lists **only the issues that are still open**. Fixed items have been removed.

---

## 1. Summary

| Area | Status |
|---|---|
| TypeScript (`tsc --noEmit`) | ✅ 0 errors |
| ESLint (`npm run lint`) | ❌ 1 error, 1 warning |
| Production build (`next build`) | ✅ Passes (17 routes) |
| Automated tests | ❌ None |
| CI pipeline | ❌ None |
| Live CMS integration | ❌ Every API module still uses mock data |

---

## 2. Critical Issues

### C1. All API calls are disabled by `USE_MOCK_DATA = true`
`const USE_MOCK_DATA = true` is hard-coded in 9 files: [header.ts:24](lib/api/header.ts#L24), [homepage.ts:124](lib/api/homepage.ts#L124), [blog.ts:49](lib/api/blog.ts#L49), [single-blog.ts:52](lib/api/single-blog.ts#L52), [itinerary.ts:125](lib/api/itinerary.ts#L125), [service.ts:72](lib/api/service.ts#L72), [faq.ts:13](lib/api/faq.ts#L13), [contact.ts:54](lib/api/contact.ts#L54), [responsible-tourism.ts:62](lib/api/responsible-tourism.ts#L62).

These functions are stubs that always return `null`: [about.ts:63](lib/api/about.ts#L63), [meet-our-team.ts:10](lib/api/meet-our-team.ts#L10), [traveler-reviews.ts:21](lib/api/traveler-reviews.ts#L21). Their endpoints (`about`, `team`, `travelerReviews`) exist in `API_ENDPOINTS` but nothing calls them.

**Fix:** use one env-driven flag (`process.env.USE_MOCK_DATA === "true"` in `lib/config.ts`) and implement the three stubs.

### C2. `/blog/[slug]` never returns 404
[single-blog.ts:156](lib/api/single-blog.ts#L156) returns `{ slug, ...MOCK_BLOG }` for any slug, so `/blog/anything` renders an article with HTTP 200.

### C3. Contact and newsletter forms don't submit
- [contact-form.tsx:144](modules/shared/components/contact-us/contact-form.tsx#L144) is a `TODO`, yet it calls `setSent(true)` and **shows a success message** for an enquiry that is thrown away.
- [newsletter-form.tsx:16](components/ui/newsletter-form.tsx#L16) is a `TODO`.

**Fix:** add a Server Action or route handler, validate on the server, add spam protection, and show real success and error states.

---

## 3. High Severity

### H1. ESLint fails
- **Error:** [testimonials-section.tsx:170](components/Homepage/testimonials-section.tsx#L170) calls `onSelect(emblaApi)` synchronously inside `useEffect` (`react-hooks/set-state-in-effect`).
- **Warning:** [components/Contactpage/faq-hero.tsx:1](components/Contactpage/faq-hero.tsx#L1) has an unused `Image` import. The whole file is unused (see S3).

### H2. Unsanitised HTML injection
- [site-footer.tsx:263](components/layouts/site-footer.tsx#L263): `dangerouslySetInnerHTML={{ __html: copyrightHtml }}`
- [single-hero-blog.tsx:53](components/Single-blog/single-hero-blog.tsx#L53): `dangerouslySetInnerHTML={{ __html: hero.date }}`

Once data is live, a compromised or mis-edited CMS field becomes stored XSS. Sanitise the HTML on the server, or render plain text.

### H3. Caching strategy is inconsistent with `cacheComponents`
All 9 API modules use `cache: "no-store"`. Only the footer and the traveler-reviews page opt into `"use cache"`. When the mocks are turned off, routes will become dynamic or fail the build. Decide a policy per resource (`"use cache"` + `cacheLife` + `cacheTag`) and revalidate from a WordPress webhook.

### H4. Root layout blocks every page on the header API
[app/layout.tsx:53](app/layout.tsx#L53) awaits `getHeaderData()` on every route, and [header.ts](lib/api/header.ts) is not cached. Add `"use cache"` or stream the header in Suspense.

### H5. No error or loading boundaries
- There is no `error.tsx`, `global-error.tsx` or `loading.tsx` in `app/`.
- Fetchers swallow errors silently (`catch { return null; }`, for example [faq.ts:29](lib/api/faq.ts#L29)).

### H6. Broken internal links (404s)
- `/experiences` (no such route) is linked in 9 places: [about-hero.tsx:11](components/Aboutpage/our-story/about-hero.tsx#L11), [why-choose-us.tsx:14](components/Aboutpage/why-choose-us/why-choose-us.tsx#L14), [experiences-section.tsx:70](components/Homepage/experiences-section.tsx#L70), [itinerary-hero.tsx:9](components/Itinerarypage/itinerary-hero.tsx#L9), [site-header.tsx:67](components/layouts/site-header.tsx#L67), [experience-detail-template.tsx:24](modules/shared/experiences/template/experience-detail-template.tsx#L24), [header-desktop.tsx:70](modules/shared/site-header/header-desktop.tsx#L70), [header-mobile.tsx:61](modules/shared/site-header/header-mobile.tsx#L61), and the search form's default `action` ([search-form.tsx:21](components/ui/search-form.tsx#L21)). Nothing reads the `q` search param.
- `/destinations` is linked from [site-header.tsx:68](components/layouts/site-header.tsx#L68).
- The pages are at `/team` and `/why-choose-us`, but links point to `/about-us/team` and `/about-us/why-choose-us`: [site-footer.tsx:69-70](components/layouts/site-footer.tsx#L69-L70), [site-header.tsx:48-52](components/layouts/site-header.tsx#L48-L52).
- The mock header menu ([header.ts:36-51](lib/api/header.ts#L36-L51)) uses `/experiences`, `/destinations`, `/about-us` and `/journal`, and child slugs that don't match the real services. `mapHeaderMenu` drops `children`.
- Footer policy links (`/booking-information`, `/payment-policy`, `/cancellation-policy`, `/privacy-policy`, `/terms-and-conditions`) 404 until those pages exist in the CMS.
- The Responsible Tourism values cards link to `#` ([responsible-tourism-values-section.tsx:12](components/ResponsibleTourism/responsible-tourism-values-section.tsx#L12), `TODO`).

**Fix:** settle on one URL scheme (the content is flat `/[slug]`), align every link with it, and add a link checker to E2E tests.

### H7. `getAllBlogSlugs` reads the wrong endpoint
[single-blog.ts:184](lib/api/single-blog.ts#L184) fetches `API_ENDPOINTS.blog` and expects `Blog[]`, but [blog.ts](lib/api/blog.ts) reads the same endpoint as a `BlogPage` object. With live data it falls back to `[]`.

### H8. API outages become 404s
Fetchers return `null` on any failure, and [resolve-slug.ts:16-17](lib/api/resolve-slug.ts#L16-L17) adds `.catch(() => null)`. A WordPress outage therefore triggers `notFound()`. Return `null` only on an upstream 404 and throw on everything else.

---

## 4. Medium Severity

| # | Issue | Location | Recommendation |
|---|---|---|---|
| M1 | `/[slug]` has no `generateMetadata` | [app/[slug]/page.tsx](app/[slug]/page.tsx) | Add it using `resolveSlug` (already wrapped in `cache()`) |
| M2 | `/blog/[slug]` has no per-post metadata | [app/blog/[slug]/page.tsx](app/blog/[slug]/page.tsx) | Add `generateMetadata` with title, description, OG image |
| M3 | No default OG image | `app/` | Add `app/opengraph-image.*` |
| M4 | Slug not URL-encoded | [itinerary.ts:487](lib/api/itinerary.ts#L487), [service.ts:113](lib/api/service.ts#L113) | Use `API_ENDPOINTS.itinerarySlug({ slug })`; same for services |
| M5 | `resolveSlug` calls two APIs on every hit and hides failures | [lib/api/resolve-slug.ts](lib/api/resolve-slug.ts) | Long-term, use a single `/resolve/{slug}` endpoint |
| M6 | `/blogs` (list) vs `/blog/[slug]` (detail) | `app/blogs`, `app/blog` | Pick one prefix and redirect the other |
| M7 | No `images.remotePatterns` | [next.config.ts](next.config.ts) | Add the WordPress host before images come from the CMS |
| M8 | Large media: `footer-bg.mp4` 9.2 MB, `hero-bg.mp4` 6.0 MB, `banner.jpg` 2.3 MB, `leaf-right.svg` 1.3 MB | `public/images/` | Re-encode video (under 2 MB, WebM + MP4, `poster`); convert heavy SVGs to WebP/AVIF |
| M9 | `BASE_URL` silently defaults to production; no `.env.example` | [lib/config.ts](lib/config.ts) | Fail the build if `NEXT_PUBLIC_BASE_URL` is unset outside dev |
| M11 | Every page inherits the root `openGraph`; no Twitter card | [app/layout.tsx:40](app/layout.tsx#L40) | Set `openGraph` per page |
| M12 | `/[slug]` has no `generateStaticParams` | [app/[slug]/page.tsx](app/[slug]/page.tsx) | Combine `getAllServiceSlugs` + `getAllItinerarySlugs` |
| M13 | Service template fetches the whole homepage for testimonials | [service-detailed-template.tsx:18](modules/shared/services/template/service-detailed-template.tsx#L18) | Use a dedicated, cached testimonials endpoint |
| M14 | API JSON is cast, not validated | all `lib/api/*.ts` | Validate with zod, or mark nested fields optional |
| M15 | Endpoints `footer`, `itinerarySlug`, `blogSlug`, `about`, `team`, `travelerReviews` are unused; `getFooterSettings` and `getWhyChooseUsPage` are stubs | [lib/api/endpoints.ts](lib/api/endpoints.ts) | Wire them up |

---

## 5. UI, Accessibility & Performance

| # | Severity | Issue | Location | Recommendation |
|---|---|---|---|---|
| U1 | High | Animated headings (including the hero `<h1>`) stay hidden without JS. SplitType still splits text into character spans under reduced motion, so screen readers may read it letter by letter | [letters-slide-up.tsx](components/ui/letters-slide-up.tsx) | Skip the split under reduced motion; `aria-label` on the parent, `aria-hidden` on chars; add a no-JS fallback |
| U2 | High | Background videos autoplay with no pause control (WCAG 2.2.2) and no reduced-motion check | [footer-background.tsx:15](modules/shared/components/homepage/footer-background.tsx#L15), [banner-video.tsx:12](modules/shared/components/homepage/banner-video.tsx#L12) | Lazy-mount the footer video; respect reduced motion and Save-Data; add a pause button |
| U3 | Medium | Mobile menu has no focus trap or focus return | [header-mobile.tsx](modules/shared/site-header/header-mobile.tsx) | Trap focus, restore it to the toggle, make the background `inert` |
| U4 | Medium | Mega menu has no `aria-haspopup` / `aria-expanded`; Escape doesn't close it | [header-desktop.tsx](modules/shared/site-header/header-desktop.tsx), [mega-menu-closer.tsx](modules/shared/site-header/mega-menu-closer.tsx) | Use a disclosure-button pattern |
| U5 | Medium | Favourites carousel autoplays (`stopOnInteraction: false`) with no pause; duplicated slides are read twice | [local-favorites-carousel.tsx:41](modules/shared/components/homepage/local-favorites-carousel.tsx#L41) | Add pause controls; respect reduced motion; `aria-hidden` on duplicates |
| U6 | Medium | `Reveal` hides above-the-fold hero content on mount | [hero-section.tsx:63](components/Homepage/hero-section.tsx#L63) | Don't wrap above-the-fold content in `Reveal` |
| U7 | Medium | FAQ ids built from the index collide if two accordions share a page | [faq-accordion.tsx:14](modules/shared/components/faq/faq-accordion.tsx#L14) | Use `useId()` |
| U8 | Medium | Placeholder content would ship: the itinerary FAQ repeats the Chitwan answer; the FAQ hero repeats `JUNGLE_WALK_ITEM` 4 times | [Itinerarypage/faq-accordion.tsx](components/Itinerarypage/faq-accordion.tsx), [Faq/faq-hero.tsx:31](components/Faq/faq-hero.tsx#L31) | Remove the fallbacks or hide the section when there is no data |
| U9 | Medium | Hero hardcodes `FULL_STARS = 4` | [hero-section.tsx:12](components/Homepage/hero-section.tsx#L12) | Derive from the CMS rating |
| U10 | Medium | Hover card has `tabIndex={0}` with no role | [why-travel-section.tsx:95](components/Homepage/why-travel-section.tsx#L95) | Give it a role / button semantics, or remove `tabIndex` |
| U11 | Medium | Header logo link has no accessible name when `logo` is null | [site-header.tsx:95](components/layouts/site-header.tsx#L95) | Add `aria-label="Mountain Trail Nepal home"` |
| U12 | Low | 7 decorative icons have descriptive alt text ("Arrow Icon", "search icon", "hero-pattern", "whatsapp-icon") | many files | Use `alt=""` |
| U14 | Low | `why-travel-section` and `booking-card` are whole client components for small interactions | — | Push `"use client"` down to leaf components |
| U15 | Low | `aria-label` passed to `<Section>`, which doesn't accept it, so it never renders | [features-bar-section.tsx](components/Homepage/features-bar-section.tsx) | Add the prop to `Section`, or remove it |
| U16 | Low | Undefined CSS class `grid-centered-3-sm` does nothing | [why-travel-section.tsx:85](components/Homepage/why-travel-section.tsx#L85) | Remove it, or define it |

### Low
- [app/traveler-reviews/page.tsx](app/traveler-reviews/page.tsx) starts with a commented-out copy of the page.
- [contact.ts:43](lib/api/contact.ts#L43) duplicates the `FaqItem` type from `faq.ts`.
- [resolve-slug.ts:12](lib/api/resolve-slug.ts#L12) mentions `generateMetadata`, which doesn't exist yet.

---

## 6. Folder Structure & Code Organisation

| # | Issue | Detail |
|---|---|---|
| S1 | Mixed folder naming | `Homepage`, `Aboutpage`, `All-blog`, `Single-Service`, `traveler-reviews`, `layouts`. Standardise on kebab-case; case-sensitive Linux builds are at risk |
| S2 | Unclear `components/` vs `modules/shared/` boundary | Interactive pieces are split between both. Two FAQ accordions exist: [Itinerarypage/faq-accordion.tsx](components/Itinerarypage/faq-accordion.tsx) and [modules/shared/components/faq/faq-accordion.tsx](modules/shared/components/faq/faq-accordion.tsx) |
| S3 | Unused duplicate file | [components/Contactpage/faq-hero.tsx](components/Contactpage/faq-hero.tsx) is never imported (both templates use `Faq/faq-hero`). Delete it |
| S5 | Cross-page coupling | The services template imports `Itinerarypage/booking-bar`; the experience template imports `Homepage/journeys-section`; several templates import `Homepage/testimonials-section`. Move shared sections to a shared folder |
| S6 | Inconsistent barrel files | `index.ts` exists only in `Itinerarypage/` and `Aboutpage/our-story/` |
| S7 | Mock data mixed into the API layer | Large mock objects in `lib/api/*.ts` (`itinerary.ts` is 524 lines). Move them to `lib/mocks/` |
| S8 | Repo hygiene | `CLAUDE.md` is empty, `README.md` is create-next-app boilerplate, no `.env.example`, all commits are named "pushed" |
| S9 | `globals.css` is ~3,500 lines in one file | Split by section with `@import` (Tailwind v4 supports it) |
| S10 | Two type folders | `types/api/` and `lib/types/`. Merge into one |

---

## 7. Testing & Process Gaps

- **No tests.** Minimum: Vitest for `lib/utils.ts` and the `lib/api/*` mappers; Playwright smoke tests per route (200 + `h1`, unknown slug → 404, forms, mobile menu, carousels); `@axe-core/playwright`; Lighthouse CI budgets.
- **No CI.** Add a GitHub Action running `lint`, `tsc --noEmit`, `next build` and tests on each PR.
- **Dependencies:** minor updates available (`next` 16.5.1, `react` 19.3.1, `lucide-react` 1.92, `@tailwindcss/turbopack` 4.3.5). `@types/node` is pinned to `^20`.

---

## 8. Route Inventory

| Route | Data source | Live? | Metadata | 404 handling |
|---|---|---|---|---|
| `/` | `getHomepageData` | ❌ mock (null) | root default | n/a |
| `/[slug]` | `resolveSlug` → service / itinerary | ❌ mock | ❌ none | ✅ `notFound()` |
| `/about-us/our-story` | `getAboutUsPage` | ❌ stub | ✅ | n/a |
| `/team` | `getMeetOurTeamPage` | ❌ stub | ✅ | n/a |
| `/why-choose-us` | `getWhyChooseUsPage` | ❌ stub | ✅ | n/a |
| `/responsible-tourism` | `getResponsibleTourismPageData` | ❌ mock | ✅ | n/a |
| `/traveler-reviews` | `getTravelerReviewsPage` | ❌ stub | ✅ | n/a |
| `/blogs` | `getBlogPageData` | ❌ mock | ✅ | n/a |
| `/blog/[slug]` | `getBlogBySlug` | ❌ mock | ❌ none | ❌ never 404s (C2) |
| `/contact` | `getContactPage` | ❌ mock | ✅ | n/a |
| `/faq` | `getFaqPage` | ❌ mock | ✅ | n/a |
| `/experiences`, `/destinations`, `/journal`, `/about-us/team`, `/about-us/why-choose-us` | — | no page, but linked | — | ❌ 404 (H6) |

---

## 9. Prioritised Action Plan

1. **Quick wins (minutes each):**
   - Delete `components/Contactpage/faq-hero.tsx` (S3; clears the lint warning).
   - Fix the lint error in `testimonials-section.tsx:170` (H1).
   - Fix the `/about-us/team` and `/about-us/why-choose-us` links (H6).
   - Add an `aria-label` to the logo link (U11).
   - Fix the `aria-label` prop on `<Section>` (U15) and the `grid-centered-3-sm` class (U16).
   - Remove the commented-out code in `traveler-reviews/page.tsx`.
2. **Before launch (blockers):** C1 live data · C2 blog 404s · C3 form submission · H2 sanitise HTML · H3/H4 caching policy · H6 `/experiences` and `/destinations` links · H7 blog slugs endpoint.
3. **Launch quality:**
   - Error handling: H5/H8 `error.tsx` and error logging.
   - SEO: M1–M3, M11, M12.
   - Media and performance: U1/U2, M7, M8.
   - Configuration: M9 env validation.
   - Accessibility: U3–U12.
4. **Maintainability:** S1–S10 structure clean-up · add tests and CI (section 7).
