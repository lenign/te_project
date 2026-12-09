// Muestra el usuario de la sesión y el botón para cerrar sesión.
import { cookies } from "next/headers";
import { LogOut } from "lucide-react";
import { COOKIE_SESION, verificarToken } from "@/lib/sesion";
import { cerrarSesion } from "@/app/login/acciones";

export default async function UsuarioActual() {
  const usuario = verificarToken((await cookies()).get(COOKIE_SESION)?.value) ?? "";

  return (
    <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
      <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-semibold text-sm flex items-center justify-center uppercase">
        {usuario.charAt(0)}
      </div>
      <span className="text-sm font-medium text-slate-700 hidden sm:inline">{usuario}</span>

      {/* Un <form> con una acción del servidor: no necesita JavaScript extra. */}
      <form action={cerrarSesion}>
        <button
          type="submit"
          title="Cerrar sesión"
          className="p-2 text-slate-500 hover:bg-slate-100 hover:text-red-600 rounded-full transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
