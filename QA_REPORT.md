# QA Report — Mountain Trail Nepal (Next.js)

**Last checked:** 2026-12-23 · only the work that is still left

---

## 1. Open checks

| Check | Result |
|---|---|
| ESLint | ⚠️ 1 warning (`<img>` in the homepage review badges) |
| TypeScript / production build | ✅ Pass |
| Broken links | ❌ 11 links lead to the "Page Not Found" page |
| Unknown URLs | ❌ Show "Page Not Found" but return status **200** (not 404) |
| Tests / CI | ❌ None |

---

## 2. 🔴 Must fix before launch

| # | What | Where |
|---|---|---|
| 1 | **Contact form doesn't send.** It shows "success" but the message is thrown away. Newsletter form also does nothing. Needs an endpoint from the backend developer. | [contact-form.tsx:138](modules/shared/components/contact-us/contact-form.tsx#L138), [newsletter-form.tsx:14](components/ui/newsletter-form.tsx#L14) |
| 3 | **11 broken links:** 5 policy pages in the footer, the footer button (`/plan-my-journey`, used because the CMS link is `#`), 5 navbar destinations not in the CMS (`kathmandu`, `bhaktapur`, `champadevi`, `namo-buddha`, `kaskikot`) | [site-footer.tsx:44](components/layouts/site-footer.tsx#L44), [site-footer.tsx:142](components/layouts/site-footer.tsx#L142), [site-header.tsx:25](components/layouts/site-header.tsx#L25) |
| 4 | **Unknown URLs return status 200.** `/{slug}` pages that don't exist show "Page Not Found" with a `noindex` tag, but the status is 200 instead of 404, for browsers and Googlebot. The site frame is sent before the page knows the slug is missing. Needs a slug check in `proxy.ts` before the page renders. | [app/[slug]/page.tsx](app/[slug]/page.tsx) |
| 5 | **CMS HTML is not cleaned** (62 `dangerouslySetInnerHTML` uses). A bad CMS field could inject scripts. | e.g. [blog-card.tsx](components/ui/blog-card.tsx), [trip-card.tsx](components/ui/trip-card.tsx) |

---

## 3. 🟡 Should fix

| # | What | Where |
|---|---|---|
| 8 | Errors are hidden: a failed service call looks like "not found", a failed trip list drops all trips from the sitemap, a failed blog list drops all blogs from it and sends blog cards to `/blogs` | [service.ts:125](lib/api/service.ts#L125), [itinerary.ts:98](lib/api/itinerary.ts#L98), [single-blog.ts:54](lib/api/single-blog.ts#L54) |
| 10 | Destination photos are set in code, not in the CMS | [single-destination.ts](lib/api/single-destination.ts) |
| 11 | Big videos/images: `footer-bg.mp4` 8.7 MB, `hero-bg.mp4` 5.7 MB, `banner.jpg` 2.2 MB, `leaf-right.svg` 1.2 MB | `public/images/` |
| 12 | No `generateStaticParams` for slug pages | `app/[slug]/` |
| 13 | ESLint warning: `<img>` instead of `next/image` for trust badges | [hero-section.tsx:66](components/Homepage/hero-section.tsx#L66) |
| 14 | `BASE_URL` silently falls back to production when `.env` is missing | [lib/config.ts](lib/config.ts) |
| 15 | Page hero button link falls back to `/experiences` when the CMS link is `#` (Our Story, Why Choose Us, Our Team and Responsible Tourism all send `#` today). Decide: keep or remove. | [cms-page-hero.tsx](components/ui/cms-page-hero.tsx) |
| 16 | Single blog: the read time is hidden for now (commented out). Later: calculate it from the article or add it to the API, then show it again. | [single-blog-content.tsx](components/Single-blog/single-blog-content.tsx), [blog-sidebar.tsx](components/Single-blog/blog-sidebar.tsx) |
| 17 | Homepage and blogs APIs send posts without a `slug`, so the site looks it up by ID (newest 100 blogs only). Ask the backend developer to add `slug`. | [single-blog.ts](lib/api/single-blog.ts) |
| 18 | Images in a blog gallery show stacked at full width; the design has no gallery layout. Kept this way for now. | [single-blog-content.tsx](components/Single-blog/single-blog-content.tsx) |

---

## 4. 🟢 Accessibility (a11y)

- Animated headings are hidden without JavaScript and may be read letter by letter ([letters-slide-up.tsx](components/ui/letters-slide-up.tsx))
- Background videos and the favourites carousel autoplay with no pause button
- Mobile menu: focus is not trapped; mega menu: no `aria-expanded`, Escape doesn't close it
- ~14 decorative icons should use `alt=""`

---

## 5. 📝 To do in WordPress (client, no code)

- Set the footer button link, now `#` (part of #3)
- Service "meditation-spirituality" has no page: create one, or delete the service if it isn't needed
- Create the 5 policy pages and add the 5 missing destinations (rest of #3)
- Ghandruk yoga trip is tagged "Nepal", so `/ghandruk` shows no trips
- Blogs page: add hero image and text, and a real button link (now `#`)
- Responsible Tourism page: add hero image (shows the logo until then)
- Our Story page: add the story photo (`image_url`; hidden until uploaded)
- Contact page: fill in the page heading and the map section's title and text (current wording shows until then)
- Footer social links (Facebook, Instagram, YouTube): replace `#` with the real profile links; X is empty
- Hero button links are `#` on Our Story, Why Choose Us, Our Team and Responsible Tourism
- The Dhulikhel and Chitwan trips contain leftover "Meta description" text; service and destination descriptions are empty

---

## 6. 🧩 Still fixed in code (no CMS field yet)

- Header: logo, menu, WhatsApp / Viber numbers; footer links
- `/experiences` and `/destinations` heroes; destination photos
- Trip pages: "Back" link, "Reserve Retreat Space" button
- Service pages: the level icon
- Our Story: "Our mission" / "Our vision" labels and icons
- Blogs: "Editor's pick" and "Articles" headings, "Read more" labels
- Single blog: "Keep reading" heading, "Explore all Blogs" button
- Contact: the form (fields, button, messages), "Let's connect" and the detail labels
- Responsible Tourism: the traveler photo, "Do" / "Don't" headings and icons

---

## 7. ⚪ Clean-up (no user impact)

- Folder names are mixed (`Homepage`, `All-blog`, `Single-Service`…); pick kebab-case
- Add tests (Vitest + Playwright) and a GitHub Action (lint, typecheck, build)
- Update `README.md`; use real commit messages instead of "pushed"

---

## 8. Next steps (in order)

1. **Quick wins:** WordPress to-do list (section 5)
2. **Before launch:** contact + newsletter forms (#1) · broken links (#3) · real 404 with `proxy.ts` (#4) · clean CMS HTML (#5)
3. **After launch:** #8–#18 · accessibility list · tests and CI · folder clean-up

---

### 💡 Tip: slug clash warning

Trips, services, destinations and blog posts share the `/{slug}` address. If two of them get the same slug, only one can be opened and the server log shows a warning. If that happens, ask the client to rename one of them in WordPress. No clashes right now (checked 2026-12-23).

### 💡 Tip: dev server shows old files

If a change doesn't show up:
1. Stop the server (Ctrl + C)
2. Delete the `.next/dev` folder
3. Run `npm run dev` again
