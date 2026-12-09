// Cliente de base de datos (Prisma + SQLite).
// Se crea UNA sola instancia y se reutiliza en toda la app.
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "./generated/prisma/client";

// Adaptador que conecta Prisma con el archivo SQLite indicado en DATABASE_URL.
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:../database/data/productos.db",
});

// En desarrollo, Next.js recarga los módulos en cada cambio; guardamos el
// cliente en globalThis para no abrir una conexión nueva cada vez.
const globalParaPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalParaPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalParaPrisma.prisma = prisma;
}
