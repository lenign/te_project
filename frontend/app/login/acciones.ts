"use server";
// Acciones del servidor para iniciar y cerrar sesión.
// Se ejecutan SOLO en el servidor (nunca en el navegador).
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  COOKIE_SESION,
  DURACION_SESION,
  crearToken,
} from "@/lib/sesion";

export type EstadoLogin = { error: string };

function obtenerTexto(formData: FormData, campo: string): string {
  const valor = formData.get(campo);
  return typeof valor === "string" ? valor : "";
}

export async function iniciarSesion(
  _estadoAnterior: EstadoLogin,
  formData: FormData,
): Promise<EstadoLogin> {
  const usuario = obtenerTexto(formData, "usuario").trim();

  // Guardamos la sesión en una cookie que JavaScript del navegador no puede leer.
  (await cookies()).set(COOKIE_SESION, crearToken(usuario), {
    httpOnly: true,
    sameSite: "lax",
    // Solo se envía por HTTPS si así se configura (COOKIE_SECURE=true).
    // En localhost (http) debe ser false o Safari no guarda la cookie.
    secure: process.env.COOKIE_SECURE === "true",
    maxAge: DURACION_SESION,
    path: "/",
  });

  redirect("/inventario");
}

export async function cerrarSesion() {
  (await cookies()).delete(COOKIE_SESION);
  redirect("/login");
}
