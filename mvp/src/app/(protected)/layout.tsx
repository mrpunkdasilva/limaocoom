import { BottomNav } from "@/shared/components/layout/bottom-nav/bottom-nav.component";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <BottomNav />
    </>
  );
}
