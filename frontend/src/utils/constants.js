export const CONTENT_STATUS = {
  DRAFT: "DRAFT",
  PENDING_REVIEW: "PENDING_REVIEW",
  PUBLISHED: "PUBLISHED",
  REJECTED: "REJECTED",
  ARCHIVED: "ARCHIVED",
};

// User Roles
export const USER_ROLES = {
  ADMIN: "ADMIN",
  CREATOR: "CREATOR",
  VIEWER: "VIEWER",
};

// Content Types
export const CONTENT_TYPES = {
  VIDEO: "video",
  AUDIO: "audio",
};

// Content Access
export const CONTENT_ACCESS = {
  FREE: "FREE",
  PAID: "PAID",
};

// Transaction Status
export const TRANSACTION_STATUS = {
  PENDING: "PENDING",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED",
  REFUNDED: "REFUNDED",
};

// Status Badge Colors (for UI)
export const STATUS_COLORS = {
  [CONTENT_STATUS.DRAFT]: "#6b7280", 
  [CONTENT_STATUS.PENDING_REVIEW]: "#f59e0b", 
  [CONTENT_STATUS.PUBLISHED]: "#10b981", 
  [CONTENT_STATUS.REJECTED]: "#ef4444", 
  [CONTENT_STATUS.ARCHIVED]: "#8b5cf6",
};

// API Routes
export const API_ROUTES = {
  // Admin
  ADMIN_KPIS: "/admin/kpis",
  ADMIN_USERS: "/admin/users",
  ADMIN_PENDING_CREATORS: "/admin/creators/pending",
  ADMIN_APPROVE_CREATOR: (id) => `/admin/creators/${id}/approve`,
  ADMIN_PENDING_CONTENT: "/admin/content/pending",
  ADMIN_CONTENT_STATUS: (id) => `/admin/content/${id}/status`,
  ADMIN_USER_ROLE: (id) => `/admin/users/${id}/role`,

  // Creator
  CREATOR_CONTENT: "/creator/my-content",
  CREATOR_UPLOAD: "/creator/my-content",
  CREATOR_SUBMIT: (id) => `/creator/content/${id}/submit`,

  // Public
  PUBLIC_CONTENT: "/content",
  CONTENT_DETAIL: (slug) => `/content/${slug}`,
};