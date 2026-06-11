"use client";

import { Banknote, Calculator, CheckCircle2, CreditCard } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { useAppData } from "@/components/app-provider";
import { ModulePage } from "@/components/layout/module-page";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { currency, dateTime, isToday } from "@/lib/format";

export default function CashCutPage() {
  const { state, addCashCut } = useAppData();
  const [initialCash, setInitialCash] = useState(1000);
  const [actualCash, setActualCash] = useState(0);
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  const totals = useMemo(() => {
    const today = state.sales.filter((sale) => isToday(sale.createdAt));
    const cash = today.filter((sale) => sale.paymentMethod === "cash").reduce((sum, sale) => sum + sale.total, 0);
    const card = today.filter((sale) => sale.paymentMethod === "card").reduce((sum, sale) => sum + sale.total, 0);
    return { cash, card };
  }, [state.sales]);

  const expected = initialCash + totals.cash;
  const difference = actualCash - expected;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    addCashCut({ initialCash, actualCash, notes });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <ModulePage permission="create:cash-cut">
      <PageHeader title="Corte de caja" description="Compara el efectivo esperado con el conteo real al cierre." />

      {saved && (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          <CheckCircle2 size={18} /> Corte de caja guardado en la bitácora.
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={handleSubmit} className="card p-5 sm:p-6">
          <h2 className="font-bold text-stone-800">Conteo del día</h2>
          <p className="mt-1 text-sm text-stone-500">Los importes de venta se calculan automáticamente.</p>
          <div className="mt-6 space-y-4">
            <div>
              <label className="label" htmlFor="initialCash">Efectivo inicial</label>
              <input id="initialCash" className="field" type="number" min="0" step="0.01" value={initialCash} onChange={(event) => setInitialCash(Number(event.target.value))} required />
            </div>
            <div>
              <label className="label" htmlFor="actualCash">Efectivo real contado</label>
              <input id="actualCash" className="field" type="number" min="0" step="0.01" value={actualCash} onChange={(event) => setActualCash(Number(event.target.value))} required />
            </div>
            <div>
              <label className="label" htmlFor="notes">Notas</label>
              <textarea id="notes" className="field min-h-24 resize-none" placeholder="Observaciones o motivo de la diferencia..." value={notes} onChange={(event) => setNotes(event.target.value)} />
            </div>
            <button className="primary-button w-full" type="submit">
              <Calculator size={18} /> Guardar corte
            </button>
          </div>
        </form>

        <div className="space-y-6">
          <div className="card p-5 sm:p-6">
            <h2 className="font-bold text-stone-800">Resumen calculado</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-emerald-50 p-4">
                <Banknote size={20} className="text-emerald-700" />
                <p className="mt-3 text-xs font-medium text-emerald-700">Ventas en efectivo</p>
                <p className="mt-1 text-xl font-bold text-emerald-900">{currency.format(totals.cash)}</p>
              </div>
              <div className="rounded-2xl bg-blue-50 p-4">
                <CreditCard size={20} className="text-blue-700" />
                <p className="mt-3 text-xs font-medium text-blue-700">Ventas con tarjeta</p>
                <p className="mt-1 text-xl font-bold text-blue-900">{currency.format(totals.card)}</p>
              </div>
            </div>
            <div className="mt-5 divide-y divide-stone-100 rounded-2xl border border-stone-200 px-4">
              <div className="flex justify-between py-3.5 text-sm"><span className="text-stone-500">Efectivo inicial</span><strong>{currency.format(initialCash)}</strong></div>
              <div className="flex justify-between py-3.5 text-sm"><span className="text-stone-500">+ Ventas en efectivo</span><strong>{currency.format(totals.cash)}</strong></div>
              <div className="flex justify-between py-4"><span className="font-semibold text-stone-700">Efectivo esperado</span><strong className="text-lg">{currency.format(expected)}</strong></div>
              <div className="flex justify-between py-4"><span className="font-semibold text-stone-700">Diferencia</span><strong className={`text-lg ${difference < 0 ? "text-red-600" : difference > 0 ? "text-emerald-600" : "text-stone-700"}`}>{currency.format(difference)}</strong></div>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="border-b border-stone-100 px-5 py-4">
              <h2 className="font-bold text-stone-800">Cortes anteriores</h2>
            </div>
            <div className="divide-y divide-stone-100">
              {state.cashCuts.slice(0, 4).map((cut) => (
                <div key={cut.id} className="flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="text-sm font-semibold text-stone-700">{cut.userName}</p>
                    <p className="mt-1 text-xs text-stone-500">{dateTime.format(new Date(cut.createdAt))}</p>
                  </div>
                  <Badge tone={cut.difference === 0 ? "success" : Math.abs(cut.difference) <= 10 ? "warning" : "danger"}>
                    {currency.format(cut.difference)}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ModulePage>
  );
}
