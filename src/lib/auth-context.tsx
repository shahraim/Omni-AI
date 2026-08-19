"use client";

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { profileToPublicUser } from "@/lib/profile";
import type { ProfileRow, UserPublic } from "@/types";

interface AuthContextType {
  user: UserPublic | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  refreshUser: async () => {},
  logout: async () => {},
});

function userFromSession(session: Session): UserPublic {
  const u = session.user;
  return {
    id: u.id,
    email: u.email || "",
    full_name:
      (u.user_metadata?.full_name as string) ||
      u.email?.split("@")[0] ||
      "User",
    role: "user",
    avatar_url:
      (u.user_metadata?.avatar_url as string) ||
      (u.user_metadata?.picture as string) ||
      undefined,
    auth_provider:
      (u.app_metadata?.provider as string) === "google" ? "google" : "email",
    created_date: u.created_at || new Date().toISOString(),
  };
}

const AUTH_TIMEOUT_MS = 4000;

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const [user, setUser] = useState<UserPublic | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProfile = useCallback(
    async (userId: string): Promise<UserPublic | null> => {
      try {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", userId)
          .single();

        if (!data) return null;
        return profileToPublicUser(data as ProfileRow);
      } catch {
        return null;
      }
    },
    [supabase]
  );

  const refreshUser = useCallback(async () => {
    try {
      const sessionPromise = supabase.auth.getSession();
      const timeoutPromise = new Promise<null>((resolve) =>
        setTimeout(() => resolve(null), AUTH_TIMEOUT_MS)
      );

      const result = await Promise.race([
        sessionPromise.then((r: { data: { session: Session | null } }) => r),
        timeoutPromise,
      ]);

      if (!result || !("data" in result) || !result.data.session?.user) {
        setUser(null);
        return;
      }

      const session = result.data.session;
      const profile = await Promise.race([
        fetchProfile(session.user.id),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 2500)),
      ]);

      setUser(profile || userFromSession(session));
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, [supabase, fetchProfile]);

  useEffect(() => {
    refreshUser();

    // Hard safety: never leave the UI stuck on a spinner
    const failSafe = setTimeout(() => setIsLoading(false), AUTH_TIMEOUT_MS + 1000);

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event: AuthChangeEvent, session: Session | null) => {
      if (event === "INITIAL_SESSION") return;

      if (session?.user) {
        const profile = await fetchProfile(session.user.id);
        setUser(profile || userFromSession(session));
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => {
      clearTimeout(failSafe);
      subscription.unsubscribe();
    };
  }, [supabase, refreshUser, fetchProfile]);

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore network errors on logout
    }
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        refreshUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
