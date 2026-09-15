import { useCallback, useEffect, useState } from "react";
import type { ProfileUser } from "../../types/profile.types";

export type Mode = "view" | "edit";

export function useProfile() {
  const [mode, setMode] = useState<Mode>("view");
  const [user, setUser] = useState<ProfileUser>({
    name: "",
    company: "",
    phone: "",
    email: "",
    cnpj: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await fetch("/api/users/profile");
        if (res.ok) {
          const data = await res.json();
          setUser(data.data ?? data);
        }
      } catch {
      } finally {
        setIsLoading(false);
      }
    }
    loadProfile();
  }, []);

  const handleSave = useCallback(async (updated: ProfileUser) => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/users/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (res.ok) {
        setUser(updated);
        setMode("view");
      }
    } catch {
    } finally {
      setIsSaving(false);
    }
  }, []);

  const handleBack = useCallback(() => setMode("view"), []);

  return { mode, setMode, user, isLoading, isSaving, handleSave, handleBack };
}
