import React, { createContext, useEffect, useState } from "react";
import {
  saveTokens,
  getAccessToken,
  getRefreshToken,
  clearTokens,
} from "../services/tokenService";
import { loginRequest } from "../services/authService";

interface AuthContextType {
  user: any;
  loading: boolean;
  isAuthenticated: boolean;
  login: (admissionNumber: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user;

  // restore session on app start
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const accessToken = await getAccessToken();
        const refreshToken = await getRefreshToken();

        if (accessToken && refreshToken) {
          setUser({ restored: true });
        }
      } catch (error) {
        console.log("Session restore failed:", error);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (admissionNumber: string, password: string) => {
    try {

      const data = await loginRequest(admissionNumber, password);

      console.log("LOGIN RESPONSE:", data);

      if (data.user.role?.toUpperCase() !== "STUDENT") {
        throw new Error("Only students can login in this app");
      }

      await saveTokens(data.accessToken, data.refreshToken);

      setUser(data.user);

    } catch (error: any) {

      console.log("LOGIN ERROR:", error?.response?.data || error.message);

      throw error;
    }
  };

  const logout = async () => {
    try {
      await clearTokens();
    } catch (error) {
      console.log("Logout error:", error);
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};