export type ViewKey = "loading" | "view" | "edit";

export interface ProfileUser {
  name: string;
  company: string;
  phone: string;
  email: string;
  cnpj: string;
}

export interface MenuItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
  destructive?: boolean;
}

export interface QuoteItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Quote {
  id: string;
  title: string;
  createdAt: string;
  total: number;
  status: "sent" | "draft" | "approved";
  items: QuoteItem[];
}

export interface ProfileViewProps {
  user: ProfileUser;
  quotes: Quote[];
  menuItems: MenuItem[];
  onEdit: () => void;
  onDeleteQuote: (id: string) => void;
}

export interface ProfileEditViewProps {
  user: ProfileUser;
  onSave: (user: ProfileUser) => void;
  onCancel: () => void;
  isSaving: boolean;
}

export interface ProfileLoadingViewProps {
  title: string;
}

export type ProfilePageResult =
  | { view: "loading"; props: ProfileLoadingViewProps }
  | { view: "edit"; props: ProfileEditViewProps }
  | { view: "view"; props: ProfileViewProps };
