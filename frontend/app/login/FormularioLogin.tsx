"use client";
// Formulario de login. Es un componente de cliente porque muestra
// el mensaje de error y el estado "Ingresando..." sin recargar la página.
import { useActionState } from "react";
import { LoaderCircle, Lock, User } from "lucide-react";
import { iniciarSesion, type EstadoLogin } from "./acciones";

const estadoInicial: EstadoLogin = { error: "" };

export default function FormularioLogin() {
  const [estado, accion, cargando] = useActionState(iniciarSesion, estadoInicial);

  return (
    <form action={accion} className="space-y-4">
      {/* Usuario */}
      <div>
        <label htmlFor="usuario" className="block text-sm font-medium text-slate-700 mb-1.5">
          Usuario
        </label>
        <div className="relative">
          <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="usuario"
            name="usuario"
            type="text"
            required
            autoComplete="username"
            placeholder="admin"
            className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-slate-700"
          />
        </div>
      </div>

      {/* Contraseña */}
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
          Contraseña
        </label>
        <div className="relative">
          <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-slate-700"
          />
        </div>
      </div>

      {/* Mensaje de error */}
      {estado.error && (
        <p aria-live="polite" className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {estado.error}
        </p>
      )}

      {/* Botón (mismo estilo que "Scan" del diseño) */}
      <button
        type="submit"
        disabled={cargando}
        className="w-full flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-semibold py-3 px-5 rounded-xl shadow-sm transition cursor-pointer"
      >
        {cargando && <LoaderCircle className="w-5 h-5 animate-spin" />}
        <span>{cargando ? "Ingresando..." : "Ingresar"}</span>
      </button>
    </form>
  );
}
