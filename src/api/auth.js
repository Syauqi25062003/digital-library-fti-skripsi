import { api } from "./http";

export async function apiRegister(payload) {
  const { data } = await api.post("/auth/register", payload);
  return data;
}

export async function apiLogin(email, password) {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
}

export async function apiMe() {
  const { data } = await api.get("/auth/me");
  return data;
}

export async function apiUpdateProfile(name) {
  const { data } = await api.patch("/auth/profile", {
    name,
  });
  return data;
}

export async function apiChangePassword(payload) {
  const { data } = await api.patch("/auth/change-password", payload);
  return data;
}