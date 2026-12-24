# QA Report — Mountain Trail Nepal (Next.js)

**Last updated:** 2026-12-24 (404 status and CMS HTML cleaning fixed; unused photos and code removed; CMS data, header and footer links, page statuses, forms, file sizes, build and TypeScript re-checked) · only what still needs fixing

---

## 1. 🔴 Must fix before launch

- **3 links in the Experiences menu are broken:** Cultural Experiences, Customized Journeys and Forest & Nature Escapes open "Page Not Found". The pages exist in WordPress, but have no matching service (section 5).
- **Contact and newsletter forms don't send.** The contact form shows "success", but the message is lost. Contact Form 7 is installed on the CMS: ask the backend developer for the form ID and field names, and where newsletter emails should go. ([contact-form.tsx](modules/shared/components/contact-us/contact-form.tsx), [newsletter-form.tsx](components/ui/newsletter-form.tsx))
- **Wrong site address for Google.** The sitemap, canonical and share-image links use `cms.mountaintrailnepal.com.np`, which doesn't respond. Set `NEXT_PUBLIC_BASE_URL` to the real public website address, in `.env` and on the hosting. ([config.ts](lib/config.ts))
- **Privacy Policy shows placeholder text.** The page now works (`/privacy-policy`), but the text is still the WordPress "Suggested text" template. Replace it with the real policy in WordPress. No code change needed.

---

## 2. 🟡 Should fix

- **CMS errors are hidden.** If a request fails, a service page shows "not found", and trips or blogs drop out of the sitemap. ([service.ts](lib/api/service.ts), [itinerary.ts](lib/api/itinerary.ts), [single-blog.ts](lib/api/single-blog.ts))
- **Node.js 20 is out of support.** Move to Node 22.12 or newer on this computer and the hosting, then run `npm install sanitize-html@latest`. `npm audit` lists 3 warnings until then; the affected code isn't used by this site. ([client.ts](lib/api/client.ts))
- **Files are too big.** `hero-bg.mp4` 5.7 MB, `banner.jpg` 2.2 MB, `leaf-right.svg` 1.2 MB.
- **Blog posts come without a `slug`** in the homepage and blogs APIs, so links only work for the newest 100 posts. Ask the backend developer to add it. ([single-blog.ts](lib/api/single-blog.ts))

---

## 3. ✅ Dynamic (from the CMS)

- **Header:** menu and dropdowns (`/menus`); logo, WhatsApp and Viber numbers, "Explore Experiences" link (`/header`)
- **Footer:** background video and image, heading, text and buttons, menus, social links, copyright year, Genesis link
- **Homepage:** all sections
- **Our Story, Why Choose Us, Our Team, Responsible Tourism, Reviews, FAQ:** main content
- **Blogs and single blog:** posts, categories, content, images and gallery, related posts
- **Services and trips:** main content
- **Contact:** contact details, map
- **Privacy Policy:** title and text (WordPress page `privacy-policy`)
- **Experiences:** top banner and trip list with duration (`/all-experiences`); search and filters (WordPress posts). The banner shows the backup text and image until it is filled in (section 5)
- **Destinations:** names, descriptions
- **Single destination:** banner, trips heading and text, trips (`/destination-single/{slug}`). Only Nagarkot has a matching page so far; the others show backup text and photos (section 5)

---

## 4. 🔒 Static (still in the code)

**Needs a new CMS field:**

<!-- - **Responsible Tourism:** traveler photo -->
- **Contact:** form fields and messages

**Fine to keep in the code:**

- Icons and decorative images
- Small labels and headings ("Read more", "Back", "Trip overview", "Editor's pick", "Our mission")
- Header button text
- Footer: column titles, "Follow us for updates", newsletter heading and text, copyright and credit wording (decided 2026-12-24)
- All Destinations page (`/destinations`): banner, heading and card photos; the page is not used for now (decided 2026-12-24)
- Homepage search placeholder texts
- Backup text, links and images used when a CMS field is empty

---

## 5. 📝 To do in WordPress (client, no code)

- Set the two footer button links, now `#` (both open `/contact` until then)
- Footer background: the CMS sends the homepage banner video (`hero-bg.mp4`); upload the footer's own video if it should be different
- Service "meditation-spirituality" has no page: create one, or delete the service if it isn't needed
- Privacy Policy page: replace the WordPress "Suggested text" with the real policy (section 1). Terms, booking, payment and cancellation policies are no longer linked: add them to the footer menu once they exist
- Header menu (`/menus`): the About Us menu is missing. Add it with Our Story, Why Choose Us, Our Team, Reviews, FAQs and Responsible Tourism; nothing in the header or footer links to Responsible Tourism. The Experiences item has the "Ayurveda & Sound Healing" page selected: select All Experiences instead
- Experiences menu: create a service for Cultural Experiences, Customized Journeys and Forest & Nature Escapes and connect it to each page (section 1), or remove them from the menu
- Nature Experiences: the page slug changed to `nature-experiences`, but the service is still "Nature & cultural experiences" (`nature-cultural-experiences`). Rename the service and its slug to match, or the page shows the old name and stays out of the sitemap
- Header: replace the placeholder WhatsApp and Viber number (`+977-1234567890`)
- Header logo: add alt text
- If wanted, add the 5 destinations the old menu listed (Kathmandu, Bhaktapur, Champadevi, Namo Buddha, Kaskikot); nothing links to them now
- Ghandruk yoga trip is tagged "Nepal", so `/ghandruk` shows no trips
- All Experiences page: fill in the banner title, text, button text, button link and image (all empty; current wording and image show until then)
- Dhulikhel trip: add an image (shows the logo until then) and a duration
- Destination pages: only `nagarkot` works. The page slug must match the destination slug:
  - Rename `chandragiri-2`, `hattiban-2`, `phulchowki-2` and `shivapuri-3` to remove the number, then fill in their empty fields
  - Create pages for Chitwan, Dhulikhel, Ghandruk, Pokhara and Nepal (or delete "Nepal" if it isn't needed)
  - Nagarkot: the banner text (`content`) is empty and the button link is `#` (opens `/experiences` until then)
- Blogs page: add hero image and text
- Responsible Tourism, Our Team and Reviews pages: add hero image (shows the logo until then)
- Our Story page: add the story photo (`image_url`; hidden until uploaded)
- Contact page: fill in the page heading and the map section's title and text (current wording shows until then)
- Footer social links (Facebook, Instagram, YouTube): replace `#` with the real profile links; X is empty. All four icons go nowhere until then
- Hero button links are `#` on Our Story, Why Choose Us, Our Team, Responsible Tourism, Reviews and Blogs
- The Dhulikhel and Chitwan trips contain leftover "Meta description" text; service and destination descriptions are empty
- Service pages: the banner title, text and button are empty on most of them; Yoga, Meditation & Spirituality has a title and button, but no text and its link is `#`
