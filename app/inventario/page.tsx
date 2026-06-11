"use client";

import { AlertTriangle, Boxes, Pencil, Plus, Save, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { useAppData } from "@/components/app-provider";
import { ModulePage } from "@/components/layout/module-page";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { shortDate } from "@/lib/format";

export default function InventoryPage() {
  const { state, addInventoryItem, updateInventoryQuantity } = useAppData();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingQuantity, setEditingQuantity] = useState(0);
  const [form, setForm] = useState({ name: "", quantity: 0, unit: "kg", minimum: 0 });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    addInventoryItem(form);
    setForm({ name: "", quantity: 0, unit: "kg", minimum: 0 });
    setShowForm(false);
  };

  const startEditing = (id: string, quantity: number) => {
    setEditingId(id);
    setEditingQuantity(quantity);
  };

  const saveQuantity = () => {
    if (editingId) updateInventoryQuantity(editingId, editingQuantity);
    setEditingId(null);
  };

  return (
    <ModulePage permission="manage:inventory">
      <PageHeader
        title="Inventario"
        description="Controla existencias y detecta ingredientes por debajo del mínimo."
        action={
          <button className="primary-button" onClick={() => setShowForm((value) => !value)}>
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Cancelar" : "Agregar ingrediente"}
          </button>
        }
      />

      {showForm && (
        <form onSubmit={handleSubmit} className="card mb-6 grid gap-4 p-5 md:grid-cols-5 md:items-end">
          <div className="md:col-span-2">
            <label className="label" htmlFor="name">Ingrediente o producto</label>
            <input id="name" className="field" placeholder="Ej. Chocolate en polvo" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </div>
          <div>
            <label className="label" htmlFor="quantity">Cantidad actual</label>
            <input id="quantity" className="field" type="number" min="0" step="0.1" value={form.quantity} onChange={(event) => setForm({ ...form, quantity: Number(event.target.value) })} required />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label" htmlFor="unit">Unidad</label>
              <select id="unit" className="field" value={form.unit} onChange={(event) => setForm({ ...form, unit: event.target.value })}>
                <option>kg</option><option>g</option><option>L</option><option>ml</option><option>pzas</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="minimum">Mínimo</label>
              <input id="minimum" className="field" type="number" min="0" step="0.1" value={form.minimum} onChange={(event) => setForm({ ...form, minimum: Number(event.target.value) })} required />
            </div>
          </div>
          <button className="primary-button" type="submit"><Plus size={18} /> Agregar</button>
        </form>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-400">
              <tr>
                <th className="px-5 py-3 font-semibold">Ingrediente</th>
                <th className="px-5 py-3 font-semibold">Cantidad actual</th>
                <th className="px-5 py-3 font-semibold">Mínimo</th>
                <th className="px-5 py-3 font-semibold">Estado</th>
                <th className="px-5 py-3 font-semibold">Actualizado</th>
                <th className="w-24 px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {state.inventory.map((item) => {
                const low = item.quantity < item.minimum;
                const editing = editingId === item.id;
                return (
                  <tr key={item.id} className={low ? "bg-red-50/30" : "hover:bg-stone-50/60"}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-xl p-2 ${low ? "bg-red-50 text-red-600" : "bg-sage-50 text-sage-700"}`}>
                          {low ? <AlertTriangle size={18} /> : <Boxes size={18} />}
                        </div>
                        <span className="font-semibold text-stone-700">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      {editing ? (
                        <input className="field max-w-28 py-1.5" type="number" min="0" step="0.1" value={editingQuantity} onChange={(event) => setEditingQuantity(Number(event.target.value))} autoFocus />
                      ) : (
                        <strong className={low ? "text-red-600" : "text-stone-700"}>{item.quantity} {item.unit}</strong>
                      )}
                    </td>
                    <td className="px-5 py-4 text-stone-500">{item.minimum} {item.unit}</td>
                    <td className="px-5 py-4"><Badge tone={low ? "danger" : "success"}>{low ? "Stock bajo" : "Disponible"}</Badge></td>
                    <td className="px-5 py-4 text-stone-500">{shortDate.format(new Date(item.updatedAt))}</td>
                    <td className="px-5 py-4 text-right">
                      {editing ? (
                        <button onClick={saveQuantity} className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50" aria-label="Guardar cantidad"><Save size={17} /></button>
                      ) : (
                        <button onClick={() => startEditing(item.id, item.quantity)} className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-700" aria-label="Editar cantidad"><Pencil size={17} /></button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </ModulePage>
  );
}
