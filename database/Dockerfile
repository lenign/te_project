# ============================================================
# Imagen "database" (SQLite + Prisma)
# ------------------------------------------------------------
# SQLite no es un servidor: es un archivo .db. Esta imagen se
# encarga de CREAR/ACTUALIZAR ese archivo aplicando las
# migraciones, y luego termina. El archivo queda en /app/data,
# que es un volumen compartido con el frontend.
#
# Construir solo esta imagen (desde la carpeta database/):
#   docker build -t te-database .
# ============================================================
FROM node:20-slim

WORKDIR /app

# Ruta al archivo SQLite dentro del contenedor.
ENV DATABASE_URL="file:./data/productos.db"

# 1) Dependencias (solo el CLI de Prisma).
COPY package.json package-lock.json ./
RUN npm ci

# 2) Esquema, migraciones y configuración de Prisma.
COPY schema.prisma prisma.config.ts ./
COPY migrations ./migrations

# Carpeta donde vivirá el .db (se monta como volumen).
RUN mkdir -p data
VOLUME ["/app/data"]

# Aplica las migraciones pendientes (crea el .db si no existe) y termina.
CMD ["npx", "prisma", "migrate", "deploy"]
