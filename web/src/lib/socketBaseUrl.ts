/** Socket.IO runs on the API host (not under `/api`). Mirrors the API base URL in api/client.ts. */
export function getSocketBaseUrl(): string {
  const configured = String(import.meta.env.VITE_API_BASE_URL ?? "").trim();
  if (configured) return configured.replace(/\/+$/, "").replace(/\/api$/, "");
  // Production: the deployed API. Dev: same origin, forwarded to the API by the Vite proxy.
  return import.meta.env.PROD ? "https://digital-ajo.onrender.com" : window.location.origin;
}
