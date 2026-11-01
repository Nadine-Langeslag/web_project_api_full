const AUTH_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function authRequest(path, options = {}) {
  const res = await fetch(`${AUTH_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || error.message || "Error de autenticación");
  }
  return res.json();
}

// ---------- Registro: crear una cuenta nueva ----------
export async function registerUser(email, password) {
  const { data } = await authRequest("/signup", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  return data;
}

// ---------- ¿Quién es esta persona? (con el token) ----------
export async function getCurrentUser(token) {
  return authRequest("/users/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ---------- Login: pedir el token ----------
export async function loginUser(email, password) {
  const { token } = await authRequest("/signin", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const user = await getCurrentUser(token);

  return { token, user };
}
