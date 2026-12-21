# QA Report — Mountain Trail Nepal (Next.js)

**Last checked:** 2026-12-21 · commit `f289290` + uncommitted work (live services, destinations, blog under `/[slug]`, trip page clean-up)

---

## 1. Quick status

| Check | Result |
|---|---|
| TypeScript | ✅ 0 errors |
| ESLint | ❌ 1 error, 1 warning |
| Build (`next build`) | ✅ Passes |
| Broken links | ❌ 12 links go to a 404 page |
| Unused images | ✅ None (54 files, ~35 MB deleted; `public/` is now 27 MB) |
| Tests / CI | ❌ None |
| Pages with real CMS data | ⚠️ 24 of 41 pages |

---

## 2. ✅ What is DONE

**Pages now using live WordPress data**
- Homepage `/`
- All trip pages (`/{trip-slug}`) and the `/experiences` list with search
- All destination pages (`/{destination-slug}`)
- **New:** all 6 service pages (`/{service-slug}`): hero, intro, trips, activities and experts come from the CMS
- **New:** `/why-choose-us`: reasons and testimonials come from the homepage API

**Trip pages cleaned up (new)**
- The fake "You May Also Like" trips are removed
- Trip facts (activity, difficulty, etc.) all come from the CMS
- Booking card shows the CMS expert (photo, name, phone, "travel with us" points)
- The share / save / download buttons that did nothing are removed

**Clean-up done today (2026-12-21)**
- 54 unused files deleted from `public/` (~35 MB, including the 30 MB `images.zip`); `public/` went from 62 MB to 27 MB
- Empty `types/` folder removed
- Dev server cache cleared (`.next/dev` deleted) and the server restarted; pages load with the latest files
- Build still passes after the clean-up

**Fixed earlier**
- Mock-data switch removed; CMS errors now throw instead of showing a fake page
- Blog posts moved to `/{slug}`; unknown blog slugs return 404
- `/experiences` and `/destinations` pages exist; search form works
- Navbar destination links point to `/{slug}`; dropdown triggers no longer navigate
- Sitemap includes services, trips, destinations and blogs
- WordPress image domains allowed in `next.config`

---

## 3. ❌ What is LEFT

### 🔴 Must fix before launch

| # | What | Where |
|---|---|---|
| 1 | **Contact form doesn't send.** It shows "success" but the message is thrown away. Newsletter form also does nothing. | [contact-form.tsx:144](modules/shared/components/contact-us/contact-form.tsx#L144), [newsletter-form.tsx:16](components/ui/newsletter-form.tsx#L16) |
| 2 | **9 pages still show sample content** (no CMS yet): Our Story, Team, Responsible Tourism, Traveler Reviews, Blogs list, Contact, FAQ, `/destinations`, and all 9 blog posts (one mock post) | `lib/api/about.ts`, `blog.ts`, `contact.ts`, `faq.ts`, `meet-our-team.ts`, `responsible-tourism.ts`, `single-blog.ts` |
| 3 | **12 broken links (404):** 5 policy pages in the footer, 5 navbar destinations not in the CMS (`kathmandu`, `bhaktapur`, `champadevi`, `namo-buddha`, `kaskikot`), `/experiences/forest-escapes`, `/guides` | [site-footer.tsx:44](components/layouts/site-footer.tsx#L44), [site-header.tsx:14-39](components/layouts/site-header.tsx#L14-L39), [about-template.tsx:25](modules/shared/components/about/about-template.tsx#L25) |
| 4 | **No error page.** If WordPress is down, visitors see Next.js's default error. Add `app/error.tsx` and `app/global-error.tsx`. | `app/` |
| 5 | **CMS HTML is not cleaned** (37 `dangerouslySetInnerHTML` uses). A bad CMS field could inject scripts. | e.g. [overview-section.tsx](components/Itinerarypage/overview-section.tsx), [trip-card.tsx](components/ui/trip-card.tsx) |
| 6 | **Homepage API is not cached**, and it is now called by `/`, `/why-choose-us` **and every service page** (for testimonials). Each visit hits WordPress. Add `"use cache"`. | [homepage.ts:154](lib/api/homepage.ts#L154) |
| 7 | **All slug pages share the default page title** (no `generateMetadata`). Bad for SEO. | [app/[slug]/page.tsx](app/[slug]/page.tsx) |
| 8 | **ESLint error:** `setState` called directly inside `useEffect` | [testimonials-section.tsx:133](components/Homepage/testimonials-section.tsx#L133) |

### 🟡 Should fix

| # | What | Where |
|---|---|---|
| 9 | Same URL `/{slug}` is shared by services, trips, destinations and blogs. If two use the same slug, one can never be opened. Each request can make up to 4 CMS calls. | [resolve-slug.ts](lib/api/resolve-slug.ts) |
| 10 | Errors are hidden: a failed service call looks like "not found", a failed trip list drops all trips from the sitemap | [service.ts:127](lib/api/service.ts#L127), [itinerary.ts](lib/api/itinerary.ts) |
| 11 | Service slugs are still a hard-coded list of 6 (a new service in WordPress won't appear in the sitemap) | [service.ts:115](lib/api/service.ts#L115) |
| 12 | Homepage blog cards all link to `/blogs` (API has no post slug) | [blog-section.tsx:46](components/Homepage/blog-section.tsx#L46) |
| 13 | Destination photos are set in code, not in the CMS | [single-destination.ts](lib/api/single-destination.ts) |
| 14 | WordPress: the Ghandruk yoga trip is tagged "Nepal", so `/ghandruk` shows no trips | WordPress |
| 15 | Big videos/images: `footer-bg.mp4` 8.7 MB, `hero-bg.mp4` 5.7 MB, `banner.jpg` 2.2 MB, `leaf-right.svg` 1.2 MB | `public/images/` |
| 16 | No caching refresh from WordPress (pages update only after the cache expires) | all `lib/api` |
| 17 | SEO extras: no default share image, no Twitter card, no `generateStaticParams` for slug pages | `app/` |
| 18 | ESLint warning: `<img>` instead of `next/image` for trust badges | [hero-section.tsx:66](components/Homepage/hero-section.tsx#L66) |
| 19 | `BASE_URL` silently falls back to production; no `.env.example` | [lib/config.ts](lib/config.ts) |

### 🟢 Accessibility (a11y)

- Animated headings are hidden without JavaScript and may be read letter by letter ([letters-slide-up.tsx](components/ui/letters-slide-up.tsx))
- Background videos and the favourites carousel autoplay with no pause button
- Mobile menu: focus is not trapped; mega menu: no `aria-expanded`, Escape doesn't close it
- Logo link has no accessible name if the logo is missing ([site-header.tsx](components/layouts/site-header.tsx))
- ~14 decorative icons should use `alt=""`
- FAQ fallback repeats Chitwan answers ([faq-hero.tsx](components/Faq/faq-hero.tsx))

### ⚪ Clean-up (no user impact)

- Recheck `globals.css` for dead CSS (service, trip and journeys sections were rewritten; not rechecked this round)
- Decide on the `/destinations` list page: nothing links to it and its 4 cards are hard-coded
- Folder names are mixed (`Homepage`, `All-blog`, `Single-Service`…); pick kebab-case
- Add tests (Vitest + Playwright) and a GitHub Action (lint, typecheck, build)
- Update `README.md`; use real commit messages instead of "pushed"

### 💡 Tip: dev server shows old files

This can happen again; it is not a code bug. If a change doesn't show up:
1. Stop the server (Ctrl + C)
2. Delete the `.next/dev` folder
3. Run `npm run dev` again

---

## 4. Pages at a glance

| Page | Data | Notes |
|---|---|---|
| `/` | ✅ Live | Not cached |
| `/experiences` | ✅ Live | |
| `/{trip}` (5) | ✅ Live | Booking buttons and "Back" link are fixed text |
| `/{destination}` (10) | ✅ Live | Photo set in code |
| `/{service}` (6) | ✅ Live | **New.** Testimonials borrowed from homepage |
| `/why-choose-us` | ✅ Live | **New.** Hero text is fixed |
| `/{blog}` (9) | ❌ Sample | One mock post for all 9 |
| `/blogs` | ❌ Sample | |
| `/about-us/our-story` | ❌ Sample | |
| `/team` | ❌ Sample | |
| `/responsible-tourism` | ❌ Sample | Value cards link to `#` |
| `/traveler-reviews` | ❌ Sample | |
| `/contact` | ❌ Sample | Form doesn't send |
| `/faq` | ❌ Sample | |
| `/destinations` | ❌ Sample | Not linked anywhere |
| Policy pages, `/guides`, 5 destinations | ❌ Missing | 404 |

**Live: 24 pages · Sample: 17 pages** (of 41)

---

## 5. Next steps (in order)

1. **Quick wins (today):** fix the ESLint error · cache `getHomepageData` · add `app/error.tsx` · fix `/guides` and `/experiences/forest-escapes` links · fix the Ghandruk tag in WordPress
2. **Before launch:** contact + newsletter forms · CMS data for the 9 sample pages · policy pages · 5 missing destinations in WordPress · page titles for slug pages · clean CMS HTML
3. **After launch:** SEO extras · video sizes · accessibility list · tests and CI · folder clean-up
