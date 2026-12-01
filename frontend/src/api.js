const BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

async function get(path, params = {}) {
  const clean = Object.entries(params).filter(([, v]) => v !== "" && v != null);
  const qs = new URLSearchParams(clean).toString();
  const res = await fetch(`${BASE}${path}${qs ? `?${qs}` : ""}`);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

export const getCategories = () => get("/categories/");
export const getCategory = (slug) => get(`/categories/${slug}/`);
export const getAchievements = (params) => get("/achievements/", params);
export const getAchievement = (slug) => get(`/achievements/${slug}/`);
