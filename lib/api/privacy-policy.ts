import { cacheLife } from "next/cache";
import { fetchJson } from "./client";
import { API_ENDPOINTS } from "./endpoints";

type WpPage = {
  title: { rendered: string };
  content: { rendered: string };
};

export async function getPrivacyPolicy() {
  "use cache";
  cacheLife("minutes");

  const [page] = await fetchJson<WpPage[]>(API_ENDPOINTS.page("privacy-policy"));
  if (!page) return null;

  return { title: page.title.rendered, content: page.content.rendered };
}
