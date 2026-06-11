"use client";

import {
  AlertTriangle,
  Banknote,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  PackageX,
  ReceiptText,
} from "lucide-react";
import { useAppData } from "@/components/app-provider";
import { StatCard } from "@/components/dashboard/stat-card";
import { ModulePage } from "@/components/layout/module-page";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { currency, dateTime, isToday, startOfWeek } from "@/lib/format";

export default function DashboardPage() {
  const { state, currentUser } = useAppData();
  const weekStart = startOfWeek();
  const todaySales = state.sales.filter((sale) => isToday(sale.createdAt));
  const weekSales = state.sales.filter((sale) => new Date(sale.createdAt) >= weekStart);
  const weekExpenses = state.expenses.filter(
    (expense) => new Date(expense.date) >= weekStart,
  );
  const lowStock = state.inventory.filter(
    (item) => item.quantity < item.minimum,
  );
  const todayTotal = todaySales.reduce((sum, sale) => sum + sale.total, 0);
  const weekTotal = weekSales.reduce((sum, sale) => sum + sale.total, 0);
  const expectedCash = todaySales
    .filter((sale) => sale.paymentMethod === "cash")
    .reduce((sum, sale) => sum + sale.total, 0);
  const expensesTotal = weekExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  return (
    <ModulePage>
      <PageHeader
        title={`Hola, ${currentUser?.name.split(" ")[0] ?? ""}`}
        description="Este es el resumen de tu cafetería al día de hoy."
        action={
          <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm text-stone-600">
            <CalendarDays size={17} />
            {new Intl.DateTimeFormat("es-MX", {
              weekday: "long",
              day: "numeric",
              month: "long",
            }).format(new Date())}
          </div>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Ventas de hoy" value={currency.format(todayTotal)} icon={CircleDollarSign} detail={`${todaySales.length} operaciones registradas`} trend="up" />
        <StatCard label="Ventas de la semana" value={currency.format(weekTotal)} icon={CalendarDays} detail="Acumulado desde el lunes" trend="up" />
        <StatCard label="Efectivo esperado" value={currency.format(expectedCash)} icon={Banknote} detail="Sólo ventas en efectivo" trend="neutral" />
        <StatCard label="Gastos de la semana" value={currency.format(expensesTotal)} icon={ReceiptText} detail={`${weekExpenses.length} gastos registrados`} trend="down" />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-stone-800">Actividad reciente</h2>
              <p className="mt-0.5 text-xs text-stone-500">Bitácora de acciones del equipo</p>
            </div>
            <Badge tone="info">En vivo</Badge>
          </div>
          <div className="divide-y divide-stone-100">
            {state.activities.slice(0, 6).map((activity) => (
              <div key={activity.id} className="flex gap-3 px-5 py-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-50 text-sage-700">
                  <Clock3 size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-stone-700">
                    <span className="font-semibold">{activity.userName}</span>{" "}
                    {activity.action.toLowerCase()}
                  </p>
                  <p className="mt-1 truncate text-xs text-stone-500">{activity.detail}</p>
                </div>
                <time className="shrink-0 text-xs text-stone-400">
                  {dateTime.format(new Date(activity.createdAt))}
                </time>
              </div>
            ))}
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-stone-800">Inventario bajo</h2>
              <p className="mt-0.5 text-xs text-stone-500">Requiere atención</p>
            </div>
            <div className="rounded-xl bg-amber-50 p-2 text-amber-600">
              <AlertTriangle size={18} />
            </div>
          </div>
          {lowStock.length ? (
            <div className="divide-y divide-stone-100">
              {lowStock.map((item) => (
                <div key={item.id} className="flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="text-sm font-semibold text-stone-700">{item.name}</p>
                    <p className="mt-1 text-xs text-stone-500">
                      Mínimo: {item.minimum} {item.unit}
                    </p>
                  </div>
                  <Badge tone="danger">{item.quantity} {item.unit}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-52 flex-col items-center justify-center text-center">
              <PackageX size={24} className="text-stone-300" />
              <p className="mt-3 text-sm text-stone-500">Sin alertas de inventario</p>
            </div>
          )}
        </div>
      </section>
    </ModulePage>
  );
}
