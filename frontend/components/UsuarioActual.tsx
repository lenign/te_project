// Muestra el usuario de la sesión y el botón para cerrar sesión.
import { cookies } from "next/headers";
import { LogOut } from "lucide-react";
import { COOKIE_SESION, verificarToken } from "@/lib/sesion";
import { cerrarSesion } from "@/app/login/acciones";

export default async function UsuarioActual() {
  const usuario = verificarToken((await cookies()).get(COOKIE_SESION)?.value) ?? "";

  return (
    <div className="flex items-center gap-3">
      <span className="text-tenue">
        <span className="text-acento">@</span>
        {usuario}
      </span>

      {/* Un <form> con una acción del servidor: no necesita JavaScript extra. */}
      <form action={cerrarSesion}>
        <button
          type="submit"
          title="Cerrar sesión"
          className="h-7 px-2 flex items-center gap-1.5 border border-borde text-tenue hover:text-error hover:border-error transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">salir</span>
        </button>
      </form>
    </div>
  );
}
