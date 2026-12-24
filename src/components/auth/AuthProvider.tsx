"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ApiError } from "@/lib/api";
import {
  exchangeGoogleAuthCode,
  fetchCurrentUser,
  loginCustomer,
  registerCustomer,
  createGoogleLinkTicket,
  getGoogleLinkUrl,
} from "@/lib/auth-api";
import {
  AUTH_STORAGE_KEY,
  clearStoredSession,
  getTokenExpiry,
  isSessionValid,
  readStoredSession,
  UNAUTHORIZED_EVENT,
  writeStoredSession,
} from "@/lib/auth-storage";
import type {
  AuthSession,
  AuthUser,
  LoginInput,
  RegisterInput,
} from "@/types/auth";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  readonly user: AuthUser | null;
  readonly status: AuthStatus;
  readonly sessionExpired: boolean;
  readonly register: (input: RegisterInput) => Promise<AuthUser>;
  readonly login: (input: LoginInput) => Promise<AuthUser>;
  readonly loginWithGoogleCode: (code: string) => Promise<AuthUser>;
  readonly linkGoogleAccount: () => Promise<void>;
  readonly refreshUser: () => Promise<AuthUser | null>;
  readonly logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [sessionExpired, setSessionExpired] = useState(false);

  const sessionRef = useRef<AuthSession | null>(null);

  const applySession = useCallback((next: AuthSession | null) => {
    sessionRef.current = next;
    setSession(next);
    setStatus(next ? "authenticated" : "unauthenticated");
  }, []);

  const expireSession = useCallback(() => {
    clearStoredSession();
    applySession(null);
    setSessionExpired(true);
  }, [applySession]);

  const establishSession = useCallback(
    (next: AuthSession) => {
      writeStoredSession(next);
      setSessionExpired(false);
      applySession(next);
    },
    [applySession],
  );

  // Restore the existing session when the app loads.
  useEffect(() => {
    let cancelled = false;

    const initialize = async () => {
      await Promise.resolve();

      if (cancelled) return;

      const stored = readStoredSession();

      if (!stored) {
        applySession(null);
        return;
      }

      sessionRef.current = stored;
      setSession(stored);

      try {
        const user = await fetchCurrentUser(stored.accessToken);

        if (cancelled) return;

        const next = {
          accessToken: stored.accessToken,
          user,
        };

        if (!isSessionValid(next)) {
          expireSession();
          return;
        }

        writeStoredSession(next);
        applySession(next);
      } catch (error) {
        if (cancelled) return;

        if (error instanceof ApiError && error.status === 401) {
          expireSession();
          return;
        }

        if (
          isSessionValid(stored) &&
          sessionRef.current?.accessToken === stored.accessToken
        ) {
          applySession(stored);
          return;
        }

        expireSession();
      }
    };

    void initialize();

    return () => {
      cancelled = true;
    };
  }, [applySession, expireSession]);

  // Automatically expire the session when its access token expires.
  useEffect(() => {
    if (!session) return;

    const expiresAt = getTokenExpiry(session.accessToken);
    const delay = expiresAt === null ? 0 : expiresAt - Date.now();

    const timeoutId = window.setTimeout(
      expireSession,
      delay <= 0 ? 0 : Math.min(delay, 2_147_483_647),
    );

    return () => window.clearTimeout(timeoutId);
  }, [expireSession, session]);

  // Handle unauthorized API responses.
  useEffect(() => {
    const handleUnauthorized = () => {
      if (!sessionRef.current) return;
      expireSession();
    };

    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);

    return () =>
      window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
  }, [expireSession]);

  // Keep sessions synchronized across browser tabs.
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== AUTH_STORAGE_KEY && event.key !== null) return;

      const stored = readStoredSession();

      applySession(stored);

      if (stored) {
        setSessionExpired(false);
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);
  }, [applySession]);

  // Register a customer and immediately establish an authenticated session.
  const register = useCallback(
    async (input: RegisterInput) => {
      const next = await registerCustomer({
        name: input.name.trim(),
        email: input.email.trim(),
        password: input.password,
      });

      establishSession(next);

      return next.user;
    },
    [establishSession],
  );

  // Sign in with email and password.
  const login = useCallback(
    async (input: LoginInput) => {
      const next = await loginCustomer({
        email: input.email.trim(),
        password: input.password,
      });

      establishSession(next);

      return next.user;
    },
    [establishSession],
  );

  // Sign in after exchanging the Google OAuth authorization code.
  const loginWithGoogleCode = useCallback(
    async (code: string) => {
      const next = await exchangeGoogleAuthCode(code);

      establishSession(next);

      return next.user;
    },
    [establishSession],
  );

  // Start Google account linking without replacing the current session.
  const linkGoogleAccount = useCallback(async () => {
    const current = sessionRef.current;

    if (!current || !isSessionValid(current)) {
      throw new Error("Please log in again before connecting Google.");
    }

    const { ticket } = await createGoogleLinkTicket(current.accessToken);

    window.location.assign(getGoogleLinkUrl(ticket));
  }, []);

  // Fetch the latest authenticated user information.
  const refreshUser = useCallback(async () => {
    const current = sessionRef.current;

    if (!current) return null;

    try {
      const user = await fetchCurrentUser(current.accessToken);

      const next = {
        accessToken: current.accessToken,
        user,
      };

      writeStoredSession(next);
      applySession(next);

      return user;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        expireSession();
        return null;
      }

      throw error;
    }
  }, [applySession, expireSession]);

  // Sign out and clear the stored session.
  const logout = useCallback(() => {
    clearStoredSession();
    setSessionExpired(false);
    applySession(null);
  }, [applySession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      status,
      sessionExpired,
      register,
      login,
      loginWithGoogleCode,
      linkGoogleAccount,
      refreshUser,
      logout,
    }),
    [
      session,
      status,
      sessionExpired,
      register,
      login,
      loginWithGoogleCode,
      linkGoogleAccount,
      refreshUser,
      logout,
    ],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
