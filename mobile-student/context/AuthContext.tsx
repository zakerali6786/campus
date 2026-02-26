import React, { createContext, useEffect, useState } from "react";
import { saveTokens, getAccessToken, clearTokens } from "../services/tokenService";
import { loginRequest } from "../services/authService";

interface AuthContextType {
  user: any;
  loading: boolean;
  login: (admissionNumber: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType
);

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user;

  useEffect(() => {
    const loadToken = async () => {
      const token = await getAccessToken();
      if (token) {
        setUser({ token });
      }
      setLoading(false);
    };
    loadToken();
  }, []);

  const login = async (admissionNumber: string, password: string) => {
    const data = await loginRequest(admissionNumber, password);

    await saveTokens(data.accessToken, data.refreshToken);

    setUser(data.user);
  };

  const logout = async () => {
    await clearTokens();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};