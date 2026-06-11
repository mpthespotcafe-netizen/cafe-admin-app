import { Permission, Role } from "@/lib/types";

export const roleLabels: Record<Role, string> = {
  owner: "Dueño",
  admin: "Administrador",
  barista: "Barista",
  manager: "Gerente",
};

const permissions: Record<Role, Permission[]> = {
  owner: [
    "view:all",
    "create:sale",
    "delete:sale",
    "create:cash-cut",
    "manage:inventory",
    "create:expense",
    "view:reports",
    "manage:users",
  ],
  admin: [
    "view:all",
    "create:sale",
    "delete:sale",
    "create:cash-cut",
    "manage:inventory",
    "create:expense",
    "view:reports",
    "manage:users",
  ],
  barista: ["create:sale", "create:cash-cut"],
  manager: ["create:sale"],
};

export function can(role: Role | undefined, permission: Permission) {
  return role ? permissions[role].includes(permission) : false;
}
