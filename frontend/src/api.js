const BASE = import.meta.env.VITE_API_URL || "";

export async function predict(file) {
  const body = new FormData();
  body.append("image", file);
  let res;
  try {
    res = await fetch(`${BASE}/api/predict`, { method: "POST", body });
  } catch {
    throw new Error("Cannot reach the backend. Is the Flask server running on port 5000?");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}
