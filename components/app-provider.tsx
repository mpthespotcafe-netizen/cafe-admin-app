"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { initialState, products, users } from "@/lib/data/mock-data";
import {
  AppState,
  CashCut,
  Expense,
  InventoryItem,
  PaymentMethod,
  Role,
  Sale,
  User,
} from "@/lib/types";
import { can } from "@/lib/permissions";

const STORAGE_KEY = "cafe-admin-state-v1";
const SESSION_KEY = "cafe-admin-session-v1";

interface SaleInput {
  productId: string;
  quantity: number;
  paymentMethod: PaymentMethod;
}

interface CashCutInput {
  initialCash: number;
  actualCash: number;
  notes: string;
}

interface InventoryInput {
  name: string;
  quantity: number;
  unit: string;
  minimum: number;
}

interface ExpenseInput {
  date: string;
  concept: string;
  category: string;
  amount: number;
}

interface AppContextValue {
  hydrated: boolean;
  currentUser: User | null;
  state: AppState;
  users: User[];
  products: typeof products;
  loginAs: (role: Role) => void;
  logout: () => void;
  addSale: (input: SaleInput) => void;
  deleteSale: (id: string) => void;
  addCashCut: (input: CashCutInput) => void;
  addInventoryItem: (input: InventoryInput) => void;
  updateInventoryQuantity: (id: string, quantity: number) => void;
  addExpense: (input: ExpenseInput) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const id = () => crypto.randomUUID();

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<AppState>(initialState);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const storedState = localStorage.getItem(STORAGE_KEY);
    const storedUser = localStorage.getItem(SESSION_KEY);
    if (storedState) setState(JSON.parse(storedState));
    if (storedUser) setCurrentUser(JSON.parse(storedUser));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  const loginAs = (role: Role) => {
    const user = users.find((item) => item.role === role) ?? users[0];
    setCurrentUser(user);
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const requireUser = () => {
    if (!currentUser) throw new Error("Debes iniciar sesión.");
    return currentUser;
  };

  const addActivity = (
    previous: AppState,
    user: User,
    action: string,
    detail: string,
  ) => ({
    ...previous,
    activities: [
      {
        id: id(),
        createdAt: new Date().toISOString(),
        userId: user.id,
        userName: user.name,
        action,
        detail,
      },
      ...previous.activities,
    ],
  });

  const addSale = (input: SaleInput) => {
    const user = requireUser();
    if (!can(user.role, "create:sale")) throw new Error("Sin permiso.");
    const product = products.find((item) => item.id === input.productId);
    if (!product) throw new Error("Producto inválido.");
    const sale: Sale = {
      id: id(),
      createdAt: new Date().toISOString(),
      userId: user.id,
      userName: user.name,
      productId: product.id,
      productName: product.name,
      quantity: input.quantity,
      paymentMethod: input.paymentMethod,
      total: product.price * input.quantity,
    };
    setState((previous) =>
      addActivity(
        { ...previous, sales: [sale, ...previous.sales] },
        user,
        "Registró una venta",
        `${sale.quantity} × ${sale.productName} · $${sale.total}`,
      ),
    );
  };

  const deleteSale = (saleId: string) => {
    const user = requireUser();
    if (!can(user.role, "delete:sale")) throw new Error("Sin permiso.");
    const sale = state.sales.find((item) => item.id === saleId);
    if (!sale) return;
    setState((previous) =>
      addActivity(
        { ...previous, sales: previous.sales.filter((item) => item.id !== saleId) },
        user,
        "Eliminó una venta",
        `${sale.quantity} × ${sale.productName} · $${sale.total}`,
      ),
    );
  };

  const addCashCut = (input: CashCutInput) => {
    const user = requireUser();
    if (!can(user.role, "create:cash-cut")) throw new Error("Sin permiso.");
    const todaySales = state.sales.filter(
      (sale) => new Date(sale.createdAt).toDateString() === new Date().toDateString(),
    );
    const cashSales = todaySales
      .filter((sale) => sale.paymentMethod === "cash")
      .reduce((sum, sale) => sum + sale.total, 0);
    const cardSales = todaySales
      .filter((sale) => sale.paymentMethod === "card")
      .reduce((sum, sale) => sum + sale.total, 0);
    const expectedCash = input.initialCash + cashSales;
    const cashCut: CashCut = {
      id: id(),
      createdAt: new Date().toISOString(),
      userId: user.id,
      userName: user.name,
      initialCash: input.initialCash,
      cashSales,
      cardSales,
      expectedCash,
      actualCash: input.actualCash,
      difference: input.actualCash - expectedCash,
      notes: input.notes,
    };
    setState((previous) =>
      addActivity(
        { ...previous, cashCuts: [cashCut, ...previous.cashCuts] },
        user,
        "Realizó un corte de caja",
        `Diferencia: $${cashCut.difference}`,
      ),
    );
  };

  const addInventoryItem = (input: InventoryInput) => {
    const user = requireUser();
    if (!can(user.role, "manage:inventory")) throw new Error("Sin permiso.");
    const item: InventoryItem = {
      id: id(),
      updatedAt: new Date().toISOString(),
      ...input,
    };
    setState((previous) =>
      addActivity(
        { ...previous, inventory: [item, ...previous.inventory] },
        user,
        "Agregó un ingrediente",
        `${item.name} · ${item.quantity} ${item.unit}`,
      ),
    );
  };

  const updateInventoryQuantity = (itemId: string, quantity: number) => {
    const user = requireUser();
    if (!can(user.role, "manage:inventory")) throw new Error("Sin permiso.");
    const current = state.inventory.find((item) => item.id === itemId);
    if (!current) return;
    setState((previous) =>
      addActivity(
        {
          ...previous,
          inventory: previous.inventory.map((item) =>
            item.id === itemId
              ? { ...item, quantity, updatedAt: new Date().toISOString() }
              : item,
          ),
        },
        user,
        "Actualizó inventario",
        `${current.name} · ${quantity} ${current.unit}`,
      ),
    );
  };

  const addExpense = (input: ExpenseInput) => {
    const user = requireUser();
    if (!can(user.role, "create:expense")) throw new Error("Sin permiso.");
    const expense: Expense = {
      id: id(),
      userId: user.id,
      userName: user.name,
      ...input,
    };
    setState((previous) =>
      addActivity(
        { ...previous, expenses: [expense, ...previous.expenses] },
        user,
        "Registró un gasto",
        `${expense.concept} · $${expense.amount}`,
      ),
    );
  };

  const value = useMemo(
    () => ({
      hydrated,
      currentUser,
      state,
      users,
      products,
      loginAs,
      logout,
      addSale,
      deleteSale,
      addCashCut,
      addInventoryItem,
      updateInventoryQuantity,
      addExpense,
    }),
    [hydrated, currentUser, state],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppData debe usarse dentro de AppDataProvider.");
  return context;
}
