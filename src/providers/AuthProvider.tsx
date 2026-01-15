"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { User, SignInDto, SignUpDto, AuthResponse } from "@common/types";
import { STORAGE_KEYS } from "@common/constants";
import { authService } from "@services/index";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (data: SignInDto) => Promise<void>;
  signUp: (data: SignUpDto) => Promise<string>;
  signOut: () => Promise<void>;
  refreshAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps): React.ReactElement {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = user !== null;

  const clearAuth = useCallback((): void => {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    setUser(null);
  }, []);

  const setAuth = useCallback((authResponse: AuthResponse): void => {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, authResponse.accessToken);
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, authResponse.refreshToken);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(authResponse.user));
    setUser(authResponse.user);
  }, []);

  const refreshAuth = useCallback(async (): Promise<boolean> => {
    const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);

    if (!refreshToken) {
      clearAuth();

      return false;
    }

    try {
      const response = await authService.refreshToken({ refreshToken });
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, response.accessToken);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, response.refreshToken);

      return true;
    } catch {
      clearAuth();

      return false;
    }
  }, [clearAuth]);

  const signIn = useCallback(
    async (data: SignInDto): Promise<void> => {
      const response = await authService.signIn(data);
      setAuth(response);
    },
    [setAuth]
  );

  const signUp = useCallback(async (data: SignUpDto): Promise<string> => {
    const response = await authService.signUp(data);

    return response.message;
  }, []);

  const signOut = useCallback(async (): Promise<void> => {
    try {
      await authService.signOut();
    } catch {
      // Ignore errors on sign out
    } finally {
      clearAuth();
    }
  }, [clearAuth]);

  useEffect(() => {
    const initAuth = async (): Promise<void> => {
      const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
      const accessToken = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);

      if (storedUser && accessToken) {
        try {
          const parsedUser = JSON.parse(storedUser) as User;
          setUser(parsedUser);
        } catch {
          clearAuth();
        }
      }

      setIsLoading(false);
    };

    initAuth();
  }, [clearAuth]);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    signIn,
    signUp,
    signOut,
    refreshAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
