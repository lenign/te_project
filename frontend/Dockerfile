# ============================================================
# Imagen "frontend" (Next.js + cliente de Prisma)
# ------------------------------------------------------------
# Necesita el esquema de la carpeta database/ solo para generar
# el cliente de Prisma. Se recibe como un "contexto adicional"
# llamado "database" (ver docker-compose.yml).
#
# Construir solo esta imagen (desde la carpeta frontend/):
#   docker build --build-context database=../database -t te-frontend .
# ============================================================
FROM node:20-slim

# Estructura dentro del contenedor (igual que en el repo):
#   /app/frontend        -> la app de Next.js
#   /app/database/data   -> el archivo .db (volumen compartido)
WORKDIR /app/frontend

# Ruta al archivo SQLite (relativa a /app/frontend).
ENV DATABASE_URL="file:../database/data/productos.db"

# 1) Dependencias (se copian primero para aprovechar la caché).
COPY package.json package-lock.json ./
RUN npm ci

# 2) Esquema de la BD, tomado del contexto adicional "database".
COPY --from=database schema.prisma /app/database/schema.prisma

# 3) Código del frontend, cliente de Prisma y build de producción.
COPY . ./
RUN npx prisma generate && npm run build

EXPOSE 3000

# Las migraciones las aplica la imagen "database"; aquí solo se arranca.
CMD ["npm", "start"]
