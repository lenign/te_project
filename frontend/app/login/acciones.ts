"use server";
// Acciones del servidor para iniciar y cerrar sesión.
// Se ejecutan SOLO en el servidor (nunca en el navegador).
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  COOKIE_SESION,
  DURACION_SESION,
  credencialesValidas,
  crearToken,
} from "@/lib/sesion";

export type EstadoLogin = { error: string };

export async function iniciarSesion(
  _estadoAnterior: EstadoLogin,
  formData: FormData,
): Promise<EstadoLogin> {
  const usuario = String(formData.get("usuario") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!credencialesValidas(usuario, password)) {
    return { error: "Usuario o contraseña incorrectos." };
  }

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
