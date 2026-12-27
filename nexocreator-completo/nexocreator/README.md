# NexoCreator — Proyecto Completo Listo para Vercel

## Archivos incluidos
- `index.html`: App web completa (Feed, Panel de Creador, Nueva Publicación y botón real de Mercado Pago).
- `package.json`: Dependencias de Mercado Pago y Supabase.
- `supabase.sql`: Script SQL para crear las tablas `posts` y `compras` en Supabase.
- `api/crear-pago.js`: Endpoint serverless de Vercel que genera el link de Checkout Pro en ARS.
- `api/webhook.js`: Webhook que confirma el pago aprobado y lo registra en Supabase.

## Pasos para subirla
1. Descomprimí este ZIP y subí la carpeta `nexocreator` a un repositorio nuevo en GitHub.
2. En **Supabase** → **SQL Editor**, pegá el contenido de `supabase.sql` y tocá **Run**.
3. En **Vercel**, importá el repositorio de GitHub.
4. En **Vercel** → **Settings → Environment Variables**, agregá:
   - `MP_ACCESS_TOKEN` (de Mercado Pago Developers → Credenciales de producción)
   - `SUPABASE_URL` (de Supabase → Settings → API)
   - `SUPABASE_SERVICE_ROLE_KEY` (de Supabase → Settings → API)
5. Tocá **Deploy** y ya queda online con cobros reales.
