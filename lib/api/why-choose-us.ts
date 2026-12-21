import { fetchApi } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";

/** The "Why Choose Us" page (null if the CMS can't be reached). */
export async function getWhyChooseUsPage(): Promise<CmsPage | null> {
  return fetchApi<CmsPage>(API_ENDPOINTS.whyChooseUs).catch(() => null);
}
