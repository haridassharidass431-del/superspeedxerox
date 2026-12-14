import React, { createContext, useContext, useEffect, useState } from "react";

const LOCAL_SESSION_KEY = "ssx_local_admin_session";
const EXPECTED_USER_SHA256 =
  "2bff1f37c7fba360247ba3da320b86acb0752181b5f785f1077a008ade69f077";
const EXPECTED_PASS_SHA256 =
  "ddbccecb6dcfd976c867a551d22fb65254e2f4c665ebae069eac181afb69641c";

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await window.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

interface AdminAuthContextValue {
  adminLabel: string | null;
  isAdmin: boolean;
  isLoading: boolean;
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [adminLabel, setAdminLabel] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(LOCAL_SESSION_KEY) === "1"
    ) {
      setAdminLabel("superspeedxerox@gmail.com");
      setIsAdmin(true);
    }
    setIsLoading(false);
  }, []);

  const signIn = async (username: string, password: string) => {
    const trimmedUser = username.trim().toLowerCase();
    const [userHash, passHash] = await Promise.all([
      sha256Hex(trimmedUser),
      sha256Hex(password),
    ]);

    if (userHash !== EXPECTED_USER_SHA256 || passHash !== EXPECTED_PASS_SHA256) {
      throw new Error("Invalid admin username or password.");
    }

    window.sessionStorage.setItem(LOCAL_SESSION_KEY, "1");
    setAdminLabel("superspeedxerox@gmail.com");
    setIsAdmin(true);
  };

  const signOut = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(LOCAL_SESSION_KEY);
    }
    setAdminLabel(null);
    setIsAdmin(false);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        adminLabel,
        isAdmin,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return ctx;
}
