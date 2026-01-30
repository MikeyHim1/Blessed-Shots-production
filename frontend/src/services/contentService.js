import { apiFetch } from "./apiClient";

/**
 * PUBLIC (NO AUTH))
 * Backend returns: { items: [...] }
 */
export async function listPublishedContent() {
  const data = await apiFetch("/content");
  return data.items || [];
}

//details. Backend returns: { item: {...} }
export async function getPublishedContentBySlug(slug) {
  const data = await apiFetch(`/content/${encodeURIComponent(slug)}`);
  return data.item || null;
}
