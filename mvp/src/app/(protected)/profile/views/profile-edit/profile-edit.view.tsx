"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { ProfileForm } from "../../components/profile-form/profile-form.component";
import type { ProfileEditViewProps, ProfileUser } from "../../types/profile.types";

export function ProfileEditView({ user, onSave, onCancel, isSaving }: ProfileEditViewProps) {
  const [formUser, setFormUser] = useState<ProfileUser>({ ...user });

  return (
    <div className="flex flex-col p-4 sm:p-6 pb-28 gap-8">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={onCancel}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="font-bold text-lg">Editar Perfil</h1>
      </div>

      <Card className="border shadow-xs">
        <CardContent className="p-4">
          <ProfileForm user={formUser} onChange={setFormUser} />
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
        <Button className="flex-1" onClick={() => onSave(formUser)} disabled={isSaving}>
          {isSaving ? "Salvando..." : "Salvar"}
        </Button>
      </div>
    </div>
  );
}
