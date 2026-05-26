"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { supabase } from "@/lib/supabase";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
  instagramConnected?: boolean;
  instagramHandle?: string | null;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  instagramConnected: boolean;
  instagramHandle: string | null;
  connectInstagram: (handle: string) => Promise<void>;
  disconnectInstagram: () => Promise<void>;
  updateProfile: (name: string, email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [instagramConnected, setInstagramConnected] = useState(false);
  const [instagramHandle, setInstagramHandle] = useState<string | null>(null);

  // Sync profile details from public.profiles table
  const fetchProfile = useCallback(async (authUserId: string, authUserEmail: string) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authUserId)
        .single();

      if (error) {
        if (error.code === "PGRST116") {
          // Profile does not exist - self-heal by inserting one!
          const { data: newProfile, error: insertError } = await supabase
            .from("profiles")
            .insert({
              id: authUserId,
              name: authUserEmail.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
              email: authUserEmail,
              instagram_connected: false,
              instagram_handle: null
            })
            .select()
            .single();

          if (insertError) {
            console.error("Error creating fallback profile:", insertError);
            return null;
          }

          if (newProfile) {
            setInstagramConnected(newProfile.instagram_connected || false);
            setInstagramHandle(newProfile.instagram_handle || null);
            return {
              id: newProfile.id,
              name: newProfile.name || authUserEmail.split("@")[0],
              email: newProfile.email || authUserEmail,
              avatar: newProfile.avatar_url || undefined,
              createdAt: newProfile.created_at,
              instagramConnected: newProfile.instagram_connected,
              instagramHandle: newProfile.instagram_handle,
            };
          }
        }

        console.error("Error fetching user profile:", error);
        return null;
      }

      if (data) {
        setInstagramConnected(data.instagram_connected || false);
        setInstagramHandle(data.instagram_handle || null);
        return {
          id: data.id,
          name: data.name || authUserEmail.split("@")[0],
          email: data.email || authUserEmail,
          avatar: data.avatar_url || undefined,
          createdAt: data.created_at,
          instagramConnected: data.instagram_connected || false,
          instagramHandle: data.instagram_handle || null,
        };
      }
    } catch (err) {
      console.error("Failed to sync profile:", err);
    }
    return null;
  }, []);

  // Listen to Auth changes
  useEffect(() => {
    let mounted = true;

    async function getInitialSession() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session && session.user && mounted) {
          const profile = await fetchProfile(session.user.id, session.user.email || "");
          if (profile && mounted) {
            setUser(profile);
          } else if (mounted) {
            setUser({
              id: session.user.id,
              name: session.user.email?.split("@")[0] || "User",
              email: session.user.email || "",
              createdAt: session.user.created_at,
            });
          }
        }
      } catch (err) {
        console.error("Session fetching error:", err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    getInitialSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if ((event === "SIGNED_IN" || event === "INITIAL_SESSION") && session?.user) {
          const profile = await fetchProfile(session.user.id, session.user.email || "");
          if (profile && mounted) {
            setUser(profile);
          } else if (mounted) {
            setUser({
              id: session.user.id,
              name: session.user.email?.split("@")[0] || "User",
              email: session.user.email || "",
              createdAt: session.user.created_at,
            });
          }
          setIsLoading(false);
        } else if (event === "SIGNED_OUT") {
          if (mounted) {
            setUser(null);
            setInstagramConnected(false);
            setInstagramHandle(null);
            setIsLoading(false);
          }
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [fetchProfile]);

  const login = useCallback(async (email: string, password: string) => {
    if (!email || !password) {
      throw new Error("Email and password are required");
    }
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      throw new Error(error.message);
    }
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    if (!name || !email || !password) {
      throw new Error("All fields are required");
    }
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name,
        },
      },
    });
    if (error) {
      throw new Error(error.message);
    }
  }, []);

  const logout = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Signout error:", error);
    }
  }, []);

  const connectInstagram = useCallback(async (handle: string) => {
    if (!user) return;
    const { error } = await supabase
      .from("profiles")
      .update({
        instagram_connected: true,
        instagram_handle: handle,
      })
      .eq("id", user.id);

    if (error) {
      throw new Error(error.message);
    }

    setInstagramConnected(true);
    setInstagramHandle(handle);
    setUser(prev => prev ? { ...prev, instagramConnected: true, instagramHandle: handle } : null);
  }, [user]);

  const disconnectInstagram = useCallback(async () => {
    if (!user) return;
    const { error } = await supabase
      .from("profiles")
      .update({
        instagram_connected: false,
        instagram_handle: null,
      })
      .eq("id", user.id);

    if (error) {
      throw new Error(error.message);
    }

    setInstagramConnected(false);
    setInstagramHandle(null);
    setUser(prev => prev ? { ...prev, instagramConnected: false, instagramHandle: null } : null);
  }, [user]);

  const updateProfile = useCallback(async (name: string, email: string) => {
    if (!user) return;
    const { error } = await supabase
      .from("profiles")
      .update({
        name,
        email,
      })
      .eq("id", user.id);

    if (error) {
      throw new Error(error.message);
    }

    setUser(prev => prev ? { ...prev, name, email } : null);
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        instagramConnected,
        instagramHandle,
        connectInstagram,
        disconnectInstagram,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
