import { createContext, useContext, useState, useEffect, ReactNode, createElement } from "react";
import { authService, type AuthUser, type LoginCredentials, type SignupCredentials } from "./supabase";

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signIn: (credentials: LoginCredentials) => Promise<void>;
  signUp: (credentials: SignupCredentials) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const signIn = async (credentials: LoginCredentials) => {
    setLoading(true);
    try {
      const user = await authService.signIn(credentials);
      setUser(user);
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (credentials: SignupCredentials) => {
    setLoading(true);
    try {
      const user = await authService.signUp(credentials);
      setUser(user);
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      await authService.signOut();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  return createElement(AuthContext.Provider, {
    value: { user, loading, signIn, signUp, signOut }
  }, children);
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}