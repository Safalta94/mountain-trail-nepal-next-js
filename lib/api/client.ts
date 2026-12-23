type ApiResponse<T> = {
  success: boolean;
  data: T;
};

export async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status} ${response.statusText} (${url})`,
    );
  }

  return response.json();
}

export async function fetchApi<T>(url: string): Promise<T> {
  const payload = await fetchJson<ApiResponse<T>>(url);

  if (!payload.success) {
    throw new Error(`API returned an unsuccessful response (${url})`);
  }

  return payload.data;
}
