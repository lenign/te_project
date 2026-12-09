"use server";
// Acción del servidor que guarda el formulario en la base de datos.
import { prisma } from "@/lib/db";
import { TIPOS } from "@/lib/tipos";

export type EstadoFormulario = { ok: boolean; mensaje: string };

export async function guardarRegistro(
  _estadoAnterior: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const tipo = String(formData.get("tipo") ?? "");
  const peso = Number(formData.get("peso"));
  const observaciones = String(formData.get("observaciones") ?? "").trim();

  // Validaciones (se repiten en el servidor porque el navegador se puede saltar).
  if (!TIPOS.includes(tipo)) {
    return { ok: false, mensaje: "Selecciona un tipo de producto válido." };
  }
  if (!Number.isFinite(peso) || peso <= 0) {
    return { ok: false, mensaje: "El peso debe ser un número mayor a 0." };
  }

  await prisma.registro.create({
    data: { tipo, peso, observaciones: observaciones || null },
  });

  return { ok: true, mensaje: `Registro guardado: ${tipo}, ${peso} lb.` };
}
