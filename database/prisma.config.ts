// Configuración de Prisma para el proyecto "database".
// Se usa para crear y aplicar migraciones sobre el archivo SQLite.
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "schema.prisma",
  migrations: {
    path: "migrations",
  },
  datasource: {
    // El archivo .db vive en la carpeta data/ (volumen en Docker).
    url: env("DATABASE_URL"),
  },
});
