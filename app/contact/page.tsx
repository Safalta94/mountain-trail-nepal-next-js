// import { SiteHeader } from "@/components/layouts/site-header";
// import { getContactPage } from "@/lib/api/contact";
// import {
//   getHeaderData,
//   getViberHref,
//   getWhatsappHref,
//   mapHeaderMenu,
// } from "@/lib/api/header";
// import ContactTemplate from "@/modules/shared/contact/template/contact-template";

// export default async function Contact() {
//   const [header, contact] = await Promise.all([
//     getHeaderData(),
//     getContactPage(),
//   ]);

//   return (
//     <>
//       <SiteHeader
//         navigation={mapHeaderMenu(header?.menu)}
//         logo={header?.header_logo || null}
//         whatsappHref={getWhatsappHref(header?.whatsapp_number)}
//         viberHref={getViberHref(header?.viber_number)}
//       />

//       <ContactTemplate contact={contact} />
//     </>
//   );
// }

import type { Metadata } from "next";
import { getContactPage } from "@/lib/api/contact";
import ContactTemplate from "@/modules/shared/contact/template/contact-template";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Mountain Trail Nepal to plan your wellness trek, yoga retreat or guided journey.",
};

export default async function Contact() {
  const contact = await getContactPage();

  return <ContactTemplate contact={contact} />;
}