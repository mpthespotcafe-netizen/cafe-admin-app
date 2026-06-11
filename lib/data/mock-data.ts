import { AppState, Product, User } from "@/lib/types";

const now = new Date();
const hoursAgo = (hours: number) =>
  new Date(now.getTime() - hours * 60 * 60 * 1000).toISOString();
const daysAgo = (days: number) =>
  new Date(now.getTime() - days * 24 * 60 * 60 * 1000).toISOString();

export const users: User[] = [
  { id: "u-owner", name: "Mariana López", role: "owner", initials: "ML" },
  { id: "u-admin", name: "Carlos Ruiz", role: "admin", initials: "CR" },
  { id: "u-barista", name: "Ana Torres", role: "barista", initials: "AT" },
  { id: "u-manager", name: "Diego Vega", role: "manager", initials: "DV" },
];

export const products: Product[] = [
  { id: "p-latte", name: "Latte", price: 68 },
  { id: "p-americano", name: "Americano", price: 48 },
  { id: "p-cappuccino", name: "Cappuccino", price: 65 },
  { id: "p-cold-brew", name: "Cold Brew", price: 72 },
  { id: "p-croissant", name: "Croissant", price: 52 },
  { id: "p-matcha", name: "Matcha Latte", price: 78 },
];

export const initialState: AppState = {
  sales: [
    { id: "s1", createdAt: hoursAgo(1), userId: "u-barista", userName: "Ana Torres", productId: "p-latte", productName: "Latte", quantity: 2, paymentMethod: "cash", total: 136 },
    { id: "s2", createdAt: hoursAgo(2), userId: "u-manager", userName: "Diego Vega", productId: "p-americano", productName: "Americano", quantity: 1, paymentMethod: "card", total: 48 },
    { id: "s3", createdAt: hoursAgo(3), userId: "u-barista", userName: "Ana Torres", productId: "p-cappuccino", productName: "Cappuccino", quantity: 2, paymentMethod: "cash", total: 130 },
    { id: "s4", createdAt: daysAgo(1), userId: "u-manager", userName: "Diego Vega", productId: "p-cold-brew", productName: "Cold Brew", quantity: 3, paymentMethod: "card", total: 216 },
    { id: "s5", createdAt: daysAgo(2), userId: "u-barista", userName: "Ana Torres", productId: "p-latte", productName: "Latte", quantity: 4, paymentMethod: "cash", total: 272 },
    { id: "s6", createdAt: daysAgo(3), userId: "u-manager", userName: "Diego Vega", productId: "p-matcha", productName: "Matcha Latte", quantity: 2, paymentMethod: "card", total: 156 },
    { id: "s7", createdAt: daysAgo(4), userId: "u-barista", userName: "Ana Torres", productId: "p-croissant", productName: "Croissant", quantity: 5, paymentMethod: "cash", total: 260 },
  ],
  inventory: [
    { id: "i1", name: "Café en grano", quantity: 8.5, unit: "kg", minimum: 5, updatedAt: hoursAgo(4) },
    { id: "i2", name: "Leche entera", quantity: 9, unit: "L", minimum: 12, updatedAt: hoursAgo(2) },
    { id: "i3", name: "Leche de avena", quantity: 4, unit: "L", minimum: 6, updatedAt: hoursAgo(5) },
    { id: "i4", name: "Vasos 12 oz", quantity: 84, unit: "pzas", minimum: 50, updatedAt: daysAgo(1) },
    { id: "i5", name: "Jarabe de vainilla", quantity: 1.2, unit: "L", minimum: 1, updatedAt: daysAgo(1) },
  ],
  expenses: [
    { id: "e1", date: daysAgo(1), concept: "Compra de leche", category: "Insumos", amount: 680, userId: "u-admin", userName: "Carlos Ruiz" },
    { id: "e2", date: daysAgo(3), concept: "Servicio de internet", category: "Servicios", amount: 549, userId: "u-owner", userName: "Mariana López" },
    { id: "e3", date: daysAgo(5), concept: "Productos de limpieza", category: "Operación", amount: 320, userId: "u-admin", userName: "Carlos Ruiz" },
  ],
  cashCuts: [
    { id: "c1", createdAt: daysAgo(1), userId: "u-barista", userName: "Ana Torres", initialCash: 1000, cashSales: 488, cardSales: 216, expectedCash: 1488, actualCash: 1480, difference: -8, notes: "Diferencia menor en monedas." },
  ],
  activities: [
    { id: "a1", createdAt: hoursAgo(1), userId: "u-barista", userName: "Ana Torres", action: "Registró una venta", detail: "2 × Latte · $136" },
    { id: "a2", createdAt: hoursAgo(2), userId: "u-manager", userName: "Diego Vega", action: "Registró una venta", detail: "1 × Americano · $48" },
    { id: "a3", createdAt: daysAgo(1), userId: "u-admin", userName: "Carlos Ruiz", action: "Registró un gasto", detail: "Compra de leche · $680" },
  ],
};
