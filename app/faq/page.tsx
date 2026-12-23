import type { Metadata } from "next";
import { getFaqPage } from "@/lib/api/faq";
import FaqTemplate from "@/modules/shared/faq/template/faq-template";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about booking, preparation and what to expect on a Mountain Trail Nepal journey.",
};

export const instant = false;

export default async function Faq() {
  const faq = await getFaqPage();

  return <FaqTemplate faq={faq} />;
}