import { authLogin, AuthResponse } from "../api/clients/authClient";

const AUTH_TOKEN_KEY = "auth_token";

export async function login(username: string, password: string): Promise<AuthResponse> {
  const resp = await authLogin({ username, password });
  if (resp.token) {
    localStorage.setItem(AUTH_TOKEN_KEY, resp.token);
  }
  return resp;
}

export function getToken(): string | null {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function logout(): void {
  localStorage.removeItem(AUTH_TOKEN_KEY);
}


