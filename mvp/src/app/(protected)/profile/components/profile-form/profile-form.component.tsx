"use client";

import { Input } from "@/shared/components/ui/input";
import { useProfileForm } from "../../hooks/use-profile-form/use-profile-form.hook";
import type { ProfileUser } from "../../types/profile.types";

interface ProfileFormProps {
  user: ProfileUser;
  onChange: (user: ProfileUser) => void;
}

export function ProfileForm({ user, onChange }: ProfileFormProps) {
  const { form, updateField } = useProfileForm(user);

  const handleChange = (field: keyof ProfileUser, value: string) => {
    updateField(field, value);
    onChange({ ...form, [field]: value });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="text-muted-foreground font-semibold">Nome Completo</label>
        <Input
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className="mt-1 h-9 text-xs"
        />
      </div>
      <div>
        <label className="text-muted-foreground font-semibold">Empresa / Razão Social</label>
        <Input
          value={form.company}
          onChange={(e) => handleChange("company", e.target.value)}
          className="mt-1 h-9 text-xs"
        />
      </div>
      <div>
        <label className="text-muted-foreground font-semibold">Telefone WhatsApp</label>
        <Input
          value={form.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          className="mt-1 h-9 text-xs"
        />
      </div>
      <div>
        <label className="text-muted-foreground font-semibold">E-mail</label>
        <Input
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="mt-1 h-9 text-xs"
          disabled
        />
      </div>
    </div>
  );
}
