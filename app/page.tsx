"use client";

import { ArrowRight, BarChart3, Coffee, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAppData } from "@/components/app-provider";
import { roleLabels } from "@/lib/permissions";
import { Role } from "@/lib/types";

const roleDescriptions: Record<Role, string> = {
  owner: "Acceso total al negocio, reportes y usuarios.",
  admin: "Opera el negocio, inventario y gastos.",
  barista: "Registra ventas y realiza cortes de caja.",
  manager: "Registra y consulta sus ventas.",
};

export default function LoginPage() {
  const { hydrated, currentUser, users, loginAs } = useAppData();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && currentUser) router.replace("/dashboard");
  }, [hydrated, currentUser, router]);

  const chooseRole = (role: Role) => {
    loginAs(role);
    router.push("/dashboard");
  };

  if (!hydrated || currentUser) return null;

  return (
    <main className="grid min-h-screen bg-cream lg:grid-cols-[0.9fr_1.1fr]">
      <section className="relative hidden overflow-hidden bg-[#241c18] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-coffee-500/20 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="rounded-2xl bg-coffee-400 p-3">
            <Coffee size={26} />
          </div>
          <span className="text-xl font-bold">Café Admin</span>
        </div>
        <div className="relative max-w-lg">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-coffee-300">
            Tu cafetería, en orden
          </p>
          <h1 className="text-5xl font-bold leading-[1.08] tracking-tight">
            Menos hojas de cálculo. Más tiempo para servir café.
          </h1>
          <p className="mt-6 text-lg leading-8 text-stone-300">
            Ventas, inventario, caja y gastos reunidos en una experiencia simple.
          </p>
        </div>
        <div className="relative flex gap-8 text-sm text-stone-400">
          <span className="flex items-center gap-2"><ShieldCheck size={17} /> Control por roles</span>
          <span className="flex items-center gap-2"><BarChart3 size={17} /> Datos claros</span>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-xl">
          <div className="mb-8 lg:hidden">
            <div className="mb-6 inline-flex rounded-2xl bg-coffee-700 p-3 text-white">
              <Coffee size={24} />
            </div>
          </div>
          <p className="text-sm font-semibold text-coffee-600">PROTOTIPO 1</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            Selecciona un perfil
          </h2>
          <p className="mt-2 text-stone-500">
            El acceso es simulado para probar los permisos de cada rol.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {users.map((user) => (
              <button
                key={user.id}
                onClick={() => chooseRole(user.role)}
                className="group rounded-2xl border border-stone-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-coffee-300 hover:shadow-card"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-coffee-100 text-sm font-bold text-coffee-700">
                    {user.initials}
                  </div>
                  <ArrowRight size={19} className="text-stone-300 transition group-hover:translate-x-1 group-hover:text-coffee-600" />
                </div>
                <p className="mt-4 font-bold text-stone-800">
                  {roleLabels[user.role]}
                </p>
                <p className="mt-1 text-sm text-stone-500">{user.name}</p>
                <p className="mt-3 text-xs leading-5 text-stone-400">
                  {roleDescriptions[user.role]}
                </p>
              </button>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-stone-400">
            Demo local · No se requiere contraseña
          </p>
        </div>
      </section>
    </main>
  );
}
