import { useState } from "react";
import type { ProfileUser } from "../../types/profile.types";

export function useProfileForm(initialUser: ProfileUser) {
  const [form, setForm] = useState<ProfileUser>({ ...initialUser });

  const updateField = (field: keyof ProfileUser, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return { form, updateField };
}
