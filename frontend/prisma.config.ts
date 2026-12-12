// Configuración de Prisma (Prisma 7+).
// Le indica a Prisma dónde está el esquema y las migraciones,
// que viven en la carpeta /database (fuera del frontend).
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "../database/schema.prisma",
  migrations: {
    path: "../database/migrations",
  },
  datasource: {
    // Ej. local:  file:../database/data/productos.db
    // Ej. Docker: file:/database/data/productos.db
    url: env("DATABASE_URL"),
  },
});
