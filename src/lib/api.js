export function apiBase() {
  return (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
}

export function apiConfigured() {
  return Boolean(apiBase());
}

async function getJson(path) {
  const base = apiBase();
  if (!base) throw new Error("VITE_API_URL is not set");
  const url = `${base}/api/v1${path.startsWith("/") ? path : `/${path}`}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`API ${res.status} for ${path}`);
  return res.json();
}

export function fetchBootstrap() {
  return getJson("/bootstrap");
}
