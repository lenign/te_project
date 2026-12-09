// ============================================================
// Proxy (antes "middleware"): se ejecuta ANTES de cada página.
// - Sin sesión válida   -> redirige a /login
// - Con sesión en /login -> redirige a la vista principal (/)
// ============================================================
import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_SESION, verificarToken } from "@/lib/sesion";

export function proxy(request: NextRequest) {
  const usuario = verificarToken(request.cookies.get(COOKIE_SESION)?.value);
  const enLogin = request.nextUrl.pathname === "/login";

  if (!usuario && !enLogin) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (usuario && enLogin) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Aplica a todas las rutas excepto API, archivos estáticos e imágenes.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
