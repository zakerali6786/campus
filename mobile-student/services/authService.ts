import { api } from "./api";

export const loginRequest = async (
  admissionNumber: string,
  password: string
) => {

  const response = await api.post("/auth/login", {
    admissionNumber,
    password,
  });

  return response.data;
};