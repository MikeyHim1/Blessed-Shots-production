import { apiFetch } from "./apiClient";
import { getIdToken, syncUserToBackend } from "./authService";

//PUBLIC (NO AUTH)

//GET/content - list published content.
export async function listPublishedContent() {
  const data = await apiFetch("/content");
  return data.items || [];
}

// GET/content/{slug} - get published content by slug.
export async function getPublishedContentBySlug(slug) {
  const data = await apiFetch(`/content/${encodeURIComponent(slug)}`);
  return data.item || null;
}

//Creator (AUTH REQUIRED)

async function ensureCreatorContext() {
  await syncUserToBackend()
  const token = await getIdToken()
  if (!token) throw new Error("No authentication token available");
  return token;
}

//GET/content/me/list - list my content
export async function listMyContent() {
  const token =await ensureCreatorContext();
  const data = await apiFetch("/content/me/list", {token});
  return data.items ||[];
}

//POST/content/me - create new content(draft)
export async function createContent(contentData) {
  const token = await ensureCreatorContext();
  const data= await apiFetch("/content/me", {
    token,
    method: "POST",
    body: contentData,
  });
  return data.item || null;
}

//PATCH/content/me/:id - update content(draft)
export async function updateContent(contentId, updates) {
  const token = await ensureCreatorContext();
  const data = await apiFetch(`/content/me/${contentId}`,{
    token,
    method: "PATCH",
    body: updates,
  });
  return data.item || null;
}

// DELETE /content/me/:id - Delete draft or rejected content
export async function deleteDraftContent(contentId) {
  const token = await ensureCreatorContext();
  const data = await apiFetch(`/content/me/${contentId}`, {
    token,
    method: "DELETE",
  });
  return data;
}

//POST/content/me/:id/submit - submit content for review
export async function submitContentForReview(contentId) {
  const token =await ensureCreatorContext();
  const data = await apiFetch(`/content/me/${contentId}/submit`, {
    token,
    method: "POST",
  });
  return data.item || null;
}
