import { apiFetch } from "./apiClient";
import { getIdToken, syncUserToBackend } from "./authService";

//Admin API
async function ensureAdminContext() {
    await syncUserToBackend()

    const token = await getIdToken()
    if (!token) throw new Error("Not logged in");
    return token
}

export async function fetchPendingContext() {
    const token = await ensureAdminContext()
    //endpoint ni GET /admin/content/pending
    const data = await apiFetch("/admin/content/pending", {token})
    return data.items || [];
}

export async function setContentStatus(contentId,status) {
    const token = await ensureAdminContext()
    //PATCH /admin/content/:id/status
    const data = await apiFetch(`/admin/content/${contentId}/status`, {
        token, method: "PATCH", body: {status},
    });
    return data.content
}