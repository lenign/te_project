# Inventario IA

Aplicación web para reconocer frijol, maíz o arroz desde una imagen de la
cámara. El reconocimiento se realiza con Gemini API y los datos se guardan en
una base SQLite mediante Prisma.

## Requisitos

- Docker Desktop o Docker Engine con Compose, o
- Node.js 22 y npm
- Una clave de Gemini API

## Configuración

Desde la raíz del proyecto, crea `frontend/.env.local`:

```env
GEMINI_API_KEY=tu_clave_de_gemini
SESSION_SECRET=tu_secreto_largo_y_aleatorio
DATABASE_URL=file:../database/data/productos.db
```

Genera un secreto aleatorio para `SESSION_SECRET`:

```bash
openssl rand -hex 32
```

No uses el prefijo `NEXT_PUBLIC_` para ninguna variable, porque estas variables
se utilizan en el servidor. `frontend/.env.local` está excluido de Git.

## Ejecutar con Docker

Esta opción aplica las migraciones de SQLite y levanta el frontend.

```bash
docker compose up --build
```

Abre:

- [http://localhost:3000](http://localhost:3000)

La primera vista es el login. Por el momento, cualquier usuario y contraseña
permiten acceder a `/inventario`.

Para detener los contenedores:

```bash
docker compose down
```

Los datos quedan en `database/data/productos.db`.

## Ejecutar localmente

### 1. Preparar la base de datos

```bash
cd database
npm install
cp .env.example .env
npm run migrate
```

El archivo `.env` de `database` debe contener:

```env
DATABASE_URL="file:./data/productos.db"
```

### 2. Preparar el frontend

Desde la raíz del proyecto:

```bash
cd frontend
npm install
DATABASE_URL=file:../database/data/productos.db npx prisma generate
npm run dev
```

Si no estás en macOS/Linux, puedes establecer `DATABASE_URL` en tu terminal
antes de ejecutar `npx prisma generate`.

Abre [http://localhost:3000](http://localhost:3000).

Para detener el servidor, presiona `Ctrl+C`.

## Ejecutar una compilación de producción local

```bash
cd frontend
DATABASE_URL=file:../database/data/productos.db npx prisma generate
npm run build
npm run start
```

## Rutas principales

- `/`: redirige a `/login` si no hay sesión.
- `/login`: formulario de acceso.
- `/inventario`: cámara, reconocimiento, formulario de registro y tabla.
- `/api/reconocer`: recibe una imagen en `multipart/form-data` y devuelve
  `classification` y `explanation`.

## Comandos útiles

Desde `frontend`:

```bash
npm run lint
npm run build
```

Desde `database`:

```bash
npm run migrate
npm run migrate:dev
```

## Solución de problemas

### Falta `SESSION_SECRET`

Verifica que `frontend/.env.local` contenga `SESSION_SECRET`. Reinicia el
servidor después de modificar el archivo.

### Falta `GEMINI_API_KEY`

Verifica que `frontend/.env.local` contenga una clave válida de Gemini.

### No se encuentra el archivo SQLite

Ejecuta las migraciones desde `database`:

```bash
cd database
npm run migrate
```

### Puerto 3000 ocupado

Detén el proceso que usa el puerto o ejecuta Next.js con otro puerto:

```bash
cd frontend
npm run dev -- -p 3001
```
