export type Role = "owner" | "admin" | "barista" | "manager";
export type PaymentMethod = "cash" | "card";

export interface User {
  id: string;
  name: string;
  role: Role;
  initials: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface Sale {
  id: string;
  createdAt: string;
  userId: string;
  userName: string;
  productId: string;
  productName: string;
  quantity: number;
  paymentMethod: PaymentMethod;
  total: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  minimum: number;
  updatedAt: string;
}

export interface Expense {
  id: string;
  date: string;
  concept: string;
  category: string;
  amount: number;
  userId: string;
  userName: string;
}

export interface CashCut {
  id: string;
  createdAt: string;
  userId: string;
  userName: string;
  initialCash: number;
  cashSales: number;
  cardSales: number;
  expectedCash: number;
  actualCash: number;
  difference: number;
  notes: string;
}

export interface Activity {
  id: string;
  createdAt: string;
  userId: string;
  userName: string;
  action: string;
  detail: string;
}

export interface AppState {
  sales: Sale[];
  inventory: InventoryItem[];
  expenses: Expense[];
  cashCuts: CashCut[];
  activities: Activity[];
}

export type Permission =
  | "view:all"
  | "create:sale"
  | "delete:sale"
  | "create:cash-cut"
  | "manage:inventory"
  | "create:expense"
  | "view:reports"
  | "manage:users";
