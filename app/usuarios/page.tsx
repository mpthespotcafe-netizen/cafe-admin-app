"use client";

import { Check, ShieldCheck } from "lucide-react";
import { useAppData } from "@/components/app-provider";
import { ModulePage } from "@/components/layout/module-page";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { roleLabels } from "@/lib/permissions";
import { Role } from "@/lib/types";

const roleCapabilities: Record<Role, string[]> = {
  owner: ["Ve todos los módulos", "Administra usuarios", "Consulta reportes", "Registra operaciones"],
  admin: ["Ve todos los módulos", "Registra gastos", "Administra inventario", "Elimina ventas"],
  barista: ["Registra ventas", "Realiza corte de caja", "No elimina ventas"],
  manager: ["Registra ventas", "Acceso limitado a ventas"],
};

export default function UsersPage() {
  const { users, currentUser } = useAppData();

  return (
    <ModulePage permission="manage:users">
      <PageHeader title="Usuarios y roles" description="Simulación de accesos para validar permisos en el prototipo." />

      <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
        <strong>Modo prototipo:</strong> los usuarios son locales y el selector de rol reemplaza temporalmente la autenticación de Supabase.
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {users.map((user) => (
          <div key={user.id} className="card p-5">
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-coffee-100 font-bold text-coffee-700">{user.initials}</div>
              {currentUser?.id === user.id && <Badge tone="success">Sesión actual</Badge>}
            </div>
            <h2 className="mt-4 font-bold text-stone-800">{user.name}</h2>
            <p className="mt-1 text-sm font-medium text-coffee-600">{roleLabels[user.role]}</p>
            <div className="mt-5 space-y-2.5 border-t border-stone-100 pt-4">
              {roleCapabilities[user.role].map((capability) => (
                <div key={capability} className="flex items-start gap-2 text-xs text-stone-500">
                  <Check size={14} className="mt-0.5 shrink-0 text-sage-600" />
                  {capability}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <section className="card mt-6 overflow-hidden">
        <div className="flex items-center gap-3 border-b border-stone-100 px-5 py-4">
          <div className="rounded-xl bg-stone-100 p-2 text-stone-600"><ShieldCheck size={19} /></div>
          <div><h2 className="font-bold text-stone-800">Matriz de acceso</h2><p className="text-xs text-stone-500">Resumen de permisos de la V1</p></div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-400"><tr><th className="px-5 py-3">Rol</th><th className="px-5 py-3">Ventas</th><th className="px-5 py-3">Caja</th><th className="px-5 py-3">Inventario</th><th className="px-5 py-3">Gastos</th><th className="px-5 py-3">Reportes</th></tr></thead>
            <tbody className="divide-y divide-stone-100">
              {(["owner", "admin", "barista", "manager"] as Role[]).map((role) => {
                const values: Record<Role, string[]> = {
                  owner: ["Total", "Sí", "Sí", "Sí", "Sí"],
                  admin: ["Total", "Sí", "Sí", "Sí", "Sí"],
                  barista: ["Crear", "Sí", "No", "No", "No"],
                  manager: ["Crear", "No", "No", "No", "No"],
                };
                return <tr key={role}><td className="px-5 py-4 font-semibold text-stone-700">{roleLabels[role]}</td>{values[role].map((value, index) => <td key={index} className="px-5 py-4 text-stone-500">{value}</td>)}</tr>;
              })}
            </tbody>
          </table>
        </div>
      </section>
    </ModulePage>
  );
}
