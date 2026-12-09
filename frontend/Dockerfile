# ============================================================
# Imagen del frontend (Next.js + Prisma/SQLite)
# Se construye desde la RAÍZ del repo (ver docker-compose.yml),
# porque necesita la carpeta /database (esquema y migraciones).
# ============================================================
FROM node:20-slim

# Estructura dentro del contenedor (igual que en el repo):
#   /app/frontend  -> la app de Next.js
#   /app/database  -> esquema, migraciones y datos (.db)
WORKDIR /app

# Ruta al archivo SQLite (relativa a /app/frontend).
ENV DATABASE_URL="file:../database/data/productos.db"

# 1) Esquema y migraciones de la base de datos.
COPY database/schema.prisma ./database/schema.prisma
COPY database/migrations ./database/migrations

# 2) Dependencias del frontend (se copian primero para aprovechar la caché).
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

# 3) Código del frontend, cliente de Prisma y build de producción.
COPY frontend/ ./
RUN npx prisma generate && npm run build

EXPOSE 3000

# Al arrancar: aplica migraciones pendientes (crea el .db si no existe)
# y luego levanta el servidor de Next.js.
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
