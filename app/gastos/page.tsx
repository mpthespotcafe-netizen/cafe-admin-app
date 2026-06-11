"use client";

import { Plus, ReceiptText, Tags } from "lucide-react";
import { FormEvent, useState } from "react";
import { useAppData } from "@/components/app-provider";
import { ModulePage } from "@/components/layout/module-page";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { currency, shortDate } from "@/lib/format";

const categories = ["Insumos", "Servicios", "Operación", "Mantenimiento", "Nómina", "Otro"];

export default function ExpensesPage() {
  const { state, addExpense } = useAppData();
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    concept: "",
    category: categories[0],
    amount: 0,
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    addExpense({ ...form, date: new Date(`${form.date}T12:00:00`).toISOString() });
    setForm({ ...form, concept: "", amount: 0 });
  };

  return (
    <ModulePage permission="create:expense">
      <PageHeader title="Gastos" description="Registra egresos y consulta en qué se utiliza el dinero del negocio." />
      <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <form onSubmit={handleSubmit} className="card h-fit p-5 sm:p-6">
          <h2 className="font-bold text-stone-800">Registrar gasto</h2>
          <p className="mt-1 text-sm text-stone-500">El usuario se asigna automáticamente.</p>
          <div className="mt-6 space-y-4">
            <div>
              <label className="label" htmlFor="date">Fecha</label>
              <input id="date" className="field" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} required />
            </div>
            <div>
              <label className="label" htmlFor="concept">Concepto</label>
              <input id="concept" className="field" placeholder="Ej. Compra de vasos" value={form.concept} onChange={(event) => setForm({ ...form, concept: event.target.value })} required />
            </div>
            <div>
              <label className="label" htmlFor="category">Categoría</label>
              <select id="category" className="field" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="amount">Monto</label>
              <input id="amount" className="field" type="number" min="0.01" step="0.01" value={form.amount} onChange={(event) => setForm({ ...form, amount: Number(event.target.value) })} required />
            </div>
            <button className="primary-button w-full" type="submit"><Plus size={18} /> Guardar gasto</button>
          </div>
        </form>

        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-stone-800">Historial de gastos</h2>
              <p className="mt-0.5 text-xs text-stone-500">{state.expenses.length} movimientos registrados</p>
            </div>
            <div className="rounded-xl bg-coffee-50 p-2 text-coffee-700"><ReceiptText size={19} /></div>
          </div>
          <div className="divide-y divide-stone-100">
            {state.expenses.map((expense) => (
              <div key={expense.id} className="flex items-center gap-4 px-5 py-4">
                <div className="hidden rounded-xl bg-stone-100 p-2.5 text-stone-500 sm:block"><Tags size={18} /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-stone-700">{expense.concept}</p>
                  <p className="mt-1 text-xs text-stone-500">{expense.userName} · {shortDate.format(new Date(expense.date))}</p>
                </div>
                <Badge>{expense.category}</Badge>
                <strong className="min-w-20 text-right text-sm text-stone-700">{currency.format(expense.amount)}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModulePage>
  );
}
