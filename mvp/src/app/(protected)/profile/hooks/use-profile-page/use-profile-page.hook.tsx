"use client";

import { useProfile } from "../use-profile/use-profile.hook";
import { useQuoteStore } from "@/infrastructure/store/quote";
import type { ProfilePageResult } from "../../types/profile.types";

export function useProfilePage(): ProfilePageResult {
  const { mode, setMode, user, isLoading, isSaving, handleSave, handleBack } = useProfile();
  const { quotes, deleteQuote } = useQuoteStore();

  if (isLoading) {
    return { view: "loading", props: { title: "Perfil" } };
  }

  if (mode === "edit") {
    return {
      view: "edit",
      props: {
        user,
        onSave: handleSave,
        onCancel: handleBack,
        isSaving,
      },
    };
  }

  return {
    view: "view",
    props: {
      user,
      quotes,
      menuItems: [],
      onEdit: () => setMode("edit"),
      onDeleteQuote: deleteQuote,
    },
  };
}
