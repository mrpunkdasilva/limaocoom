import { redirect } from "next/navigation";

/** Raiz do app: encaminha para o catálogo/home (usado também pela WebView). */
export default function RootPage() {
  redirect("/home");
}
