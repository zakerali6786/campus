import { api } from "./api";

export const loginRequest = async (
  busNumber: string,
  password: string
) => {

  const response = await api.post("/auth/login", {
    admissionNumber: busNumber, // IMPORTANT
    password,
  });

  return response.data;
};