import React, { createContext, useEffect, useState } from "react";
import {
  saveTokens,
  getAccessToken,
  getRefreshToken,
  clearTokens,
} from "../services/tokenService";
import { loginRequest } from "../services/authService";
import { useContext } from "react";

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

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const accessToken = await getAccessToken();
        const refreshToken = await getRefreshToken();

        if (accessToken && refreshToken) {
          setUser({ role: "DRIVER" });
        }
      } catch (error) {
        console.log("Session restore failed:", error);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (busNumber: string, password: string) => {
    try {
        const data = await loginRequest(busNumber, password);

        if (data.user.role !== "DRIVER") {
        throw new Error("Only drivers can login in this app");
        }

        await saveTokens(data.accessToken, data.refreshToken);

        setUser(data.user);
    } catch (error: any) {
        console.log("Login error:", error?.response?.data || error.message);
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

export const useAuth = () => {
  return useContext(AuthContext);
};