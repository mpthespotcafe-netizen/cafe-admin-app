"use client";

import { CreditCard, Receipt, Trash2, WalletCards } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { useAppData } from "@/components/app-provider";
import { ModulePage } from "@/components/layout/module-page";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { currency, dateTime } from "@/lib/format";
import { can } from "@/lib/permissions";
import { PaymentMethod } from "@/lib/types";

export default function SalesPage() {
  const { products, state, currentUser, addSale, deleteSale } = useAppData();
  const [productId, setProductId] = useState(products[0].id);
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const selectedProduct = products.find((item) => item.id === productId)!;
  const total = selectedProduct.price * quantity;
  const recentSales = useMemo(() => state.sales.slice(0, 12), [state.sales]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    addSale({ productId, quantity, paymentMethod });
    setQuantity(1);
  };

  return (
    <ModulePage permission="create:sale">
      <PageHeader title="Ventas" description="Registra una venta y consulta las operaciones más recientes." />

      <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <form onSubmit={handleSubmit} className="card h-fit p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="font-bold text-stone-800">Nueva venta</h2>
            <p className="mt-1 text-sm text-stone-500">Completa los datos de la operación.</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="product">Producto</label>
              <select id="product" className="field" value={productId} onChange={(event) => setProductId(event.target.value)}>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} · {currency.format(product.price)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="quantity">Cantidad</label>
              <input id="quantity" className="field" type="number" min="1" max="99" value={quantity} onChange={(event) => setQuantity(Math.max(1, Number(event.target.value)))} required />
            </div>
            <fieldset>
              <legend className="label">Método de pago</legend>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setPaymentMethod("cash")} className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${paymentMethod === "cash" ? "border-coffee-500 bg-coffee-50 text-coffee-700" : "border-stone-200 text-stone-500 hover:bg-stone-50"}`}>
                  <WalletCards size={18} /> Efectivo
                </button>
                <button type="button" onClick={() => setPaymentMethod("card")} className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${paymentMethod === "card" ? "border-coffee-500 bg-coffee-50 text-coffee-700" : "border-stone-200 text-stone-500 hover:bg-stone-50"}`}>
                  <CreditCard size={18} /> Tarjeta
                </button>
              </div>
            </fieldset>
            <div className="flex items-center justify-between rounded-xl bg-stone-50 p-4">
              <span className="text-sm text-stone-500">Total de la venta</span>
              <strong className="text-xl text-ink">{currency.format(total)}</strong>
            </div>
            <button className="primary-button w-full" type="submit">
              <Receipt size={18} /> Registrar venta
            </button>
          </div>
        </form>

        <div className="card overflow-hidden">
          <div className="border-b border-stone-100 px-5 py-4">
            <h2 className="font-bold text-stone-800">Ventas recientes</h2>
            <p className="mt-0.5 text-xs text-stone-500">{state.sales.length} operaciones en total</p>
          </div>
          {recentSales.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-400">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Fecha y hora</th>
                    <th className="px-5 py-3 font-semibold">Producto</th>
                    <th className="px-5 py-3 font-semibold">Usuario</th>
                    <th className="px-5 py-3 font-semibold">Pago</th>
                    <th className="px-5 py-3 text-right font-semibold">Total</th>
                    {can(currentUser?.role, "delete:sale") && <th className="w-12 px-3 py-3" />}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {recentSales.map((sale) => (
                    <tr key={sale.id} className="hover:bg-stone-50/60">
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-stone-500">{dateTime.format(new Date(sale.createdAt))}</td>
                      <td className="px-5 py-4 font-semibold text-stone-700">{sale.quantity} × {sale.productName}</td>
                      <td className="px-5 py-4 text-stone-500">{sale.userName}</td>
                      <td className="px-5 py-4"><Badge tone={sale.paymentMethod === "cash" ? "success" : "info"}>{sale.paymentMethod === "cash" ? "Efectivo" : "Tarjeta"}</Badge></td>
                      <td className="px-5 py-4 text-right font-bold text-stone-700">{currency.format(sale.total)}</td>
                      {can(currentUser?.role, "delete:sale") && (
                        <td className="px-3 py-4">
                          <button aria-label="Eliminar venta" onClick={() => deleteSale(sale.id)} className="rounded-lg p-2 text-stone-300 transition hover:bg-red-50 hover:text-red-600"><Trash2 size={16} /></button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState icon={Receipt} title="Aún no hay ventas" description="Registra la primera venta para verla aquí." />
          )}
        </div>
      </div>
    </ModulePage>
  );
}
