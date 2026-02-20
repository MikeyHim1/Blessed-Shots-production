import { apiFetch } from "./apiClient";
import { getIdToken, syncUserToBackend } from "./authService";

// ─── Helper ──────────────────────────────────────────────
async function ensureAdminContext() {
  await syncUserToBackend();
  const token = await getIdToken();
  if (!token) throw new Error("Not logged in");
  return token;
}

// ─── Content Moderation ──────────────────────────────────

export async function fetchPendingContent() {
  const token = await ensureAdminContext();
  // GET /admin/content/pending
  const data = await apiFetch("/admin/content/pending", { token });
  return data.items || [];
}

export async function fetchAllContent() {
  const token = await ensureAdminContext();
  // GET /admin/content 
  const data = await apiFetch("/admin/content", { token });
  return data.items || data.content || [];
}

export async function setContentStatus(contentId, status) {
  const token = await ensureAdminContext();
  // PATCH /admin/content/:id/status
  const data = await apiFetch(`/admin/content/${contentId}/status`, {
    token,
    method: "PATCH",
    body: { status },
  });
  return data.content;
}

// ─── KPIs ────────────────────────────────────────────────

export async function fetchKPIs() {
  const token = await ensureAdminContext();
  // GET /admin/kpis
  const data = await apiFetch("/admin/kpis", { token });
  return data;
}

// ─── Pending Creators ────────────────────────────────────

export async function fetchPendingCreators() {
  const token = await ensureAdminContext();
  // GET /admin/creators/pending
  const data = await apiFetch("/admin/creators/pending", { token });
  return data.creators || data.items || [];
}

export async function fetchAllCreators() {
  const token = await ensureAdminContext();
  // GET /admin/creators (all creators - approved + pending)
  const data = await apiFetch("/admin/creators", { token });
  return data.creators || data.items || [];
}

export async function approveCreator(creatorId) {
  const token = await ensureAdminContext();
  // PATCH /admin/creators/:id/approve
  const data = await apiFetch(`/admin/creators/${creatorId}/approve`, {
    token,
    method: "PATCH",
  });
  return data;
}

// ─── Users ───────────────────────────────────────────────

export async function fetchUsers() {
  const token = await ensureAdminContext();
  // GET /admin/users
  const data = await apiFetch("/admin/users", { token });
  return data.users || [];
}

export async function updateUserRole(userId, newRole) {
  const token = await ensureAdminContext();
  // PATCH /admin/users/:id/role
  const data = await apiFetch(`/admin/users/${userId}/role`, {
    token,
    method: "PATCH",
    body: { role: newRole },
  });
  return data;
}