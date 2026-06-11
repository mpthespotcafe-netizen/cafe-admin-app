"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { useAppData } from "@/components/app-provider";
import { can } from "@/lib/permissions";
import { Permission } from "@/lib/types";

export function ModulePage({
  children,
  permission,
}: {
  children: ReactNode;
  permission?: Permission;
}) {
  const { currentUser, hydrated } = useAppData();
  const router = useRouter();

  const isDenied = Boolean(
    hydrated &&
      currentUser &&
      permission &&
      !can(currentUser.role, permission),
  );

  useEffect(() => {
    if (isDenied) router.replace("/dashboard");
  }, [isDenied, router]);

  return <AppShell>{isDenied ? null : children}</AppShell>;
}
