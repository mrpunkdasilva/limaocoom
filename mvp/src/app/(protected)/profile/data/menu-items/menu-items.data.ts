import { Pencil, LogOut } from "lucide-react";
import type { MenuItem } from "../../types/profile.types";
import { signOut } from "next-auth/react";

export const menuItems: MenuItem[] = [
  {
    label: "Editar perfil",
    icon: Pencil,
    onClick: () => {},
  },
  {
    label: "Sair",
    icon: LogOut,
    onClick: () => signOut({ callbackUrl: "/login" }),
    destructive: true,
  },
];
