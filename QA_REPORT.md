# QA Report — Mountain Trail Nepal (Next.js)

**Last updated:** 2026-12-24 · only the developer's work; WordPress content is not listed here

---

## 1. 🔴 Must fix before launch

- **Wrong site address.** The sitemap, canonical and share-image links use `cms.mountaintrailnepal.com.np`, which doesn't exist. Set `NEXT_PUBLIC_BASE_URL` to the real public website address, in `.env` and on the hosting. ([config.ts](lib/config.ts))
- **Contact form doesn't send.** It shows "success", but the message is lost. Connect it to Contact Form 7 on the CMS. _Waiting for the backend developer: form ID and field names._ ([contact-form.tsx](modules/shared/components/contact-us/contact-form.tsx))
- **Newsletter form doesn't send.** It clears the email and does nothing else. _Waiting for the backend developer: where the emails should go._ ([newsletter-form.tsx](components/ui/newsletter-form.tsx))

---

## 2. 🟡 Should fix

- **New policy pages can't be shown.** Only `/privacy-policy` works. Terms, booking, payment and cancellation pages would show "Page Not Found" if they are added in WordPress. ([privacy-policy/page.tsx](app/privacy-policy/page.tsx), [proxy.ts](proxy.ts))
- **Node.js 20 is out of support.** Move to Node 22.12 or newer on this computer and the hosting, then run `npm install sanitize-html@latest`. `npm audit` lists 3 warnings until then; the affected code isn't used by this site. ([client.ts](lib/api/client.ts))
- **Blog card links only work for the newest 100 posts.** The homepage and blogs APIs send posts without a `slug`. _Waiting for the backend developer to add it;_ then use it instead of the lookup by ID. ([single-blog.ts](lib/api/single-blog.ts))
