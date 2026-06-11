"use client";

import { BarChart3, Package, ReceiptText, Scale } from "lucide-react";
import { useMemo } from "react";
import { useAppData } from "@/components/app-provider";
import { ModulePage } from "@/components/layout/module-page";
import { PageHeader } from "@/components/ui/page-header";
import { currency, startOfWeek } from "@/lib/format";

const dayNames = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export default function ReportsPage() {
  const { state } = useAppData();

  const weeklySales = useMemo(() => {
    const start = startOfWeek();
    return dayNames.map((day, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      const total = state.sales
        .filter((sale) => new Date(sale.createdAt).toDateString() === date.toDateString())
        .reduce((sum, sale) => sum + sale.total, 0);
      return { day, total };
    });
  }, [state.sales]);

  const productSales = useMemo(() => {
    const grouped = state.sales.reduce<Record<string, number>>((result, sale) => {
      result[sale.productName] = (result[sale.productName] ?? 0) + sale.quantity;
      return result;
    }, {});
    return Object.entries(grouped).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [state.sales]);

  const expensesByCategory = useMemo(() => {
    const grouped = state.expenses.reduce<Record<string, number>>((result, expense) => {
      result[expense.category] = (result[expense.category] ?? 0) + expense.amount;
      return result;
    }, {});
    return Object.entries(grouped).sort((a, b) => b[1] - a[1]);
  }, [state.expenses]);

  const maxDay = Math.max(...weeklySales.map((item) => item.total), 1);
  const maxProduct = Math.max(...productSales.map((item) => item[1]), 1);
  const totalExpenses = expensesByCategory.reduce((sum, item) => sum + item[1], 0);
  const averageDifference = state.cashCuts.length
    ? state.cashCuts.reduce((sum, cut) => sum + cut.difference, 0) / state.cashCuts.length
    : 0;

  return (
    <ModulePage permission="view:reports">
      <PageHeader title="Reportes" description="Indicadores básicos para entender el desempeño del negocio." />

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-coffee-50 p-2.5 text-coffee-700"><BarChart3 size={20} /></div>
            <div><h2 className="font-bold text-stone-800">Ventas por semana</h2><p className="text-xs text-stone-500">Total por día</p></div>
          </div>
          <div className="mt-8 flex h-56 items-end gap-3 border-b border-stone-200">
            {weeklySales.map((item) => (
              <div key={item.day} className="flex h-full flex-1 flex-col justify-end">
                <p className="mb-2 text-center text-[10px] font-semibold text-stone-500">{item.total ? currency.format(item.total) : ""}</p>
                <div className="mx-auto w-full max-w-12 rounded-t-lg bg-coffee-500 transition-all" style={{ height: `${Math.max((item.total / maxDay) * 80, item.total ? 8 : 1)}%` }} />
                <p className="py-3 text-center text-xs font-medium text-stone-500">{item.day}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-sage-50 p-2.5 text-sage-700"><Package size={20} /></div>
            <div><h2 className="font-bold text-stone-800">Productos más vendidos</h2><p className="text-xs text-stone-500">Unidades acumuladas</p></div>
          </div>
          <div className="mt-7 space-y-5">
            {productSales.map(([name, quantity], index) => (
              <div key={name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-stone-700">{index + 1}. {name}</span>
                  <strong>{quantity} uds.</strong>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-stone-100">
                  <div className="h-full rounded-full bg-sage-500" style={{ width: `${(quantity / maxProduct) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-700"><ReceiptText size={20} /></div>
            <div><h2 className="font-bold text-stone-800">Gastos por categoría</h2><p className="text-xs text-stone-500">Distribución de egresos</p></div>
          </div>
          <div className="mt-7 space-y-4">
            {expensesByCategory.map(([category, amount]) => (
              <div key={category} className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex justify-between text-sm"><span className="text-stone-600">{category}</span><strong>{currency.format(amount)}</strong></div>
                  <div className="h-2 rounded-full bg-stone-100"><div className="h-full rounded-full bg-amber-500" style={{ width: `${(amount / totalExpenses) * 100}%` }} /></div>
                </div>
                <span className="w-10 text-right text-xs text-stone-400">{Math.round((amount / totalExpenses) * 100)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700"><Scale size={20} /></div>
            <div><h2 className="font-bold text-stone-800">Diferencia de caja</h2><p className="text-xs text-stone-500">Historial de cortes</p></div>
          </div>
          <div className="mt-7 rounded-2xl bg-stone-50 p-5 text-center">
            <p className="text-sm text-stone-500">Diferencia promedio</p>
            <p className={`mt-2 text-3xl font-bold ${averageDifference < 0 ? "text-red-600" : "text-emerald-600"}`}>{currency.format(averageDifference)}</p>
          </div>
          <div className="mt-4 divide-y divide-stone-100">
            {state.cashCuts.slice(0, 3).map((cut) => (
              <div key={cut.id} className="flex justify-between py-3 text-sm">
                <span className="text-stone-500">{new Date(cut.createdAt).toLocaleDateString("es-MX")} · {cut.userName}</span>
                <strong className={cut.difference < 0 ? "text-red-600" : "text-emerald-600"}>{currency.format(cut.difference)}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ModulePage>
  );
}
