# Café Admin

Prototipo funcional para administrar una cafetería con ventas, corte de caja,
inventario, gastos, reportes, roles y bitácora.

## Tecnología

- Next.js con App Router
- TypeScript
- Tailwind CSS
- Supabase preparado para la siguiente etapa
- Persistencia mock en `localStorage`

## Ejecutar localmente

Requisitos: Node.js 20 o superior y npm.

```bash
cd /Users/mariapaulaguarro/cafe-admin
npm install
npm run dev
```

Abrir `http://localhost:3000`.

La primera pantalla permite entrar como Dueño, Administrador, Barista o
Gerente. Los datos creados se conservan en el navegador.

## Comandos

```bash
npm run dev
npm run typecheck
npm run build
npm start
```

## Conectar Supabase

1. Crear un proyecto en Supabase.
2. Ejecutar `supabase/schema.sql` en el SQL Editor.
3. Copiar `.env.example` como `.env.local`.
4. Agregar `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Reemplazar las operaciones de `components/app-provider.tsx` por un
   repositorio que use `lib/supabase/client.ts`.
6. Sustituir el selector de rol por Supabase Auth y obtener el rol de
   `profiles`.
7. Completar las políticas RLS por rol antes de usar datos reales.

Las pantallas dependen del proveedor de datos, no del almacenamiento. Esto
permite cambiar la implementación sin rehacer la interfaz.

## Desplegar en Vercel

1. Subir la carpeta `cafe-admin` a un repositorio de GitHub.
2. En Vercel, elegir **Add New > Project** e importar el repositorio.
3. Si el repositorio contiene más carpetas, seleccionar `cafe-admin` como
   **Root Directory**.
4. Vercel detectará Next.js automáticamente.
5. Agregar las variables de Supabase en **Settings > Environment Variables**
   cuando se habilite el backend.
6. Ejecutar **Deploy**.

La versión mock funciona en Vercel sin variables, pero sus datos viven sólo en
el navegador de cada usuario.

## Estructura

```text
app/                 Rutas y pantallas
components/          Layout, proveedor de datos y UI reutilizable
lib/data/            Catálogo y datos mock
lib/supabase/        Cliente preparado para Supabase
lib/types.ts         Modelo de dominio
lib/permissions.ts   Matriz de permisos
supabase/schema.sql  Esquema inicial de base de datos
```

## Alcance del prototipo

- El acceso por rol es simulado.
- No hay sincronización entre dispositivos.
- Los reportes se calculan en el cliente.
- El catálogo de productos es fijo en `lib/data/mock-data.ts`.
- Las reglas sensibles deben reforzarse con RLS y funciones de base de datos
  antes de pasar a producción.
