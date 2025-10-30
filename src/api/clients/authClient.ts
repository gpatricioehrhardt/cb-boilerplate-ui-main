import axiosInstance from "../http/axiosInstance";

type AuthRequest = {
  username: string;
  password: string;
};

export type AuthResponse = {
  id: number;
  username: string;
  name: string;
  role: string;
  token?: string;
  refreshToken?: string;
  locale: string;
};

export async function authLogin(payload: AuthRequest): Promise<AuthResponse> {
  const { data } = await axiosInstance.post<AuthResponse>("/auth", payload);
  return data;
}


