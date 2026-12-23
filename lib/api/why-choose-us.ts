import { fetchApi } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";

export async function getWhyChooseUsPage(): Promise<CmsPage | null> {
  return fetchApi<CmsPage>(API_ENDPOINTS.whyChooseUs).catch(() => null);
}
