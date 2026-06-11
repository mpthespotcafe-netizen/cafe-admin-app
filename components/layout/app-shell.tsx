"use client";

import {
  BarChart3,
  Boxes,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  Coffee,
  LayoutDashboard,
  LogOut,
  Menu,
  ReceiptText,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { useAppData } from "@/components/app-provider";
import { can, roleLabels } from "@/lib/permissions";
import { Permission } from "@/lib/types";

const navigation: Array<{
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  permission?: Permission;
}> = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Ventas", href: "/ventas", icon: CircleDollarSign, permission: "create:sale" },
  { label: "Corte de caja", href: "/corte-caja", icon: ClipboardCheck, permission: "create:cash-cut" },
  { label: "Inventario", href: "/inventario", icon: Boxes, permission: "manage:inventory" },
  { label: "Gastos", href: "/gastos", icon: ReceiptText, permission: "create:expense" },
  { label: "Reportes", href: "/reportes", icon: BarChart3, permission: "view:reports" },
  { label: "Usuarios", href: "/usuarios", icon: Users, permission: "manage:users" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { hydrated, currentUser, logout } = useAppData();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (hydrated && !currentUser) router.replace("/");
  }, [hydrated, currentUser, router]);

  if (!hydrated || !currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-coffee-200 border-t-coffee-700" />
      </div>
    );
  }

  const visibleNavigation = navigation.filter(
    (item) => !item.permission || can(currentUser.role, item.permission),
  );

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-[#241c18] text-white">
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <div className="rounded-xl bg-coffee-400 p-2.5 text-white">
          <Coffee size={22} strokeWidth={2.2} />
        </div>
        <div>
          <p className="font-bold tracking-tight">Café Admin</p>
          <p className="text-xs text-stone-400">Sucursal Centro</p>
        </div>
        <button
          className="ml-auto rounded-lg p-2 text-stone-400 hover:bg-white/10 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Cerrar menú"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {visibleNavigation.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${
                active
                  ? "bg-white text-ink"
                  : "text-stone-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/5 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-coffee-400 text-xs font-bold">
            {currentUser.initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{currentUser.name}</p>
            <p className="text-xs text-stone-400">{roleLabels[currentUser.role]}</p>
          </div>
          <ChevronDown size={16} className="text-stone-500" />
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-stone-400 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut size={17} />
          Cambiar usuario
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        {sidebar}
      </aside>
      {mobileOpen && (
        <>
          <button
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Cerrar menú"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden">
            {sidebar}
          </aside>
        </>
      )}
      <main className="lg:pl-64">
        <header className="flex h-16 items-center border-b border-stone-200 bg-white/80 px-4 backdrop-blur sm:px-8 lg:hidden">
          <button
            className="rounded-lg border border-stone-200 p-2 text-stone-600"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu size={20} />
          </button>
          <span className="ml-3 font-bold">Café Admin</span>
        </header>
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-10">{children}</div>
      </main>
    </div>
  );
}
