import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "../actions";

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand/10 pb-4">
        <nav className="flex gap-6 text-sm font-medium">
          <Link href="/admin" className="hover:text-accent">
            Panel
          </Link>
          <Link href="/admin/productos" className="hover:text-accent">
            Productos
          </Link>
        </nav>

        <form action={logout} className="flex items-center gap-3">
          <span className="text-xs text-brand/50">{user.email}</span>
          <button
            type="submit"
            className="rounded-full border border-brand/20 px-4 py-1.5 text-sm transition hover:border-accent hover:text-accent"
          >
            Cerrar sesión
          </button>
        </form>
      </div>

      <div className="mt-8">{children}</div>
    </div>
  );
}