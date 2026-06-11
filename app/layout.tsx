import type { Metadata } from "next";
import "@/app/globals.css";
import { AppDataProvider } from "@/components/app-provider";

export const metadata: Metadata = {
  title: "Café Admin",
  description: "Administración simple para cafeterías",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <AppDataProvider>{children}</AppDataProvider>
      </body>
    </html>
  );
}
