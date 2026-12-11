const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getToken = () => localStorage.getItem("careergpt_token");
export const getUser = () => JSON.parse(localStorage.getItem("careergpt_user") || "null");

export function setSession(token, user) {
  localStorage.setItem("careergpt_token", token);
  localStorage.setItem("careergpt_user", JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem("careergpt_token");
  localStorage.removeItem("careergpt_user");
}

export async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs || 30000);
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
      signal: options.signal || controller.signal,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
  } catch (error) {
    if (error.name === "AbortError") throw new Error("The request timed out. Please make sure the CareerGPT server and database are running.");
    throw new Error("Unable to reach the CareerGPT server. Please make sure the backend is running.");
  } finally {
    clearTimeout(timeout);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "We couldn't complete that request. Please try again.");
  return data;
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
