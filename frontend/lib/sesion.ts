// ============================================================
// Manejo de sesión (versión simple para el MVP)
// ------------------------------------------------------------
// Al iniciar sesión guardamos una cookie con el formato:
//     usuario.firma
// La "firma" es un HMAC-SHA256 del usuario usando SESSION_SECRET.
// Así nadie puede falsificar la cookie escribiendo otro usuario
// a mano, porque no conoce el secreto para firmarlo.
// ============================================================
import { createHmac } from "node:crypto";

export const COOKIE_SESION = "sesion";

// Duración de la sesión: 8 horas (en segundos).
export const DURACION_SESION = 60 * 60 * 8;

function secreto(): string {
  const valor = process.env.SESSION_SECRET;
  if (!valor) throw new Error("Falta SESSION_SECRET en el archivo .env");
  return valor;
}

function firmar(usuario: string): string {
  return createHmac("sha256", secreto()).update(usuario).digest("hex");
}

// Crea el valor de la cookie para un usuario.
export function crearToken(usuario: string): string {
  return `${usuario}.${firmar(usuario)}`;
}

// Verifica la cookie. Devuelve el usuario si es válida, o null si no.
export function verificarToken(token: string | undefined): string | null {
  if (!token) return null;
  const punto = token.lastIndexOf(".");
  if (punto <= 0) return null;

  const usuario = token.slice(0, punto);
  const firma = token.slice(punto + 1);
  return firma === firmar(usuario) ? usuario : null;
}

// Revisa usuario y contraseña contra los valores del .env.
// (Para el MVP hay un solo usuario administrador.)
export function credencialesValidas(usuario: string, password: string): boolean {
  return (
    usuario === process.env.ADMIN_USUARIO &&
    password === process.env.ADMIN_PASSWORD
  );
}
