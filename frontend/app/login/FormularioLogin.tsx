"use client";
// Formulario de login. Es un componente de cliente porque muestra
// el mensaje de error y el estado "verificando..." sin recargar la página.
import { useActionState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { iniciarSesion, type EstadoLogin } from "./acciones";
import { claseBotonPrimario, claseEtiqueta, claseInput } from "@/lib/estilos";

const estadoInicial: EstadoLogin = { error: "" };

export default function FormularioLogin() {
  const [estado, accion, cargando] = useActionState(iniciarSesion, estadoInicial);

  return (
    <form action={accion} className="space-y-4">
      <div>
        <label htmlFor="usuario" className={claseEtiqueta}>
          usuario
        </label>
        <input id="usuario" name="usuario" type="text" required autoComplete="username" placeholder="admin" className={claseInput} />
      </div>

      <div>
        <label htmlFor="password" className={claseEtiqueta}>
          contraseña
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" placeholder="••••••••" className={claseInput} />
      </div>

      {/* Mensaje de error, estilo salida de consola */}
      {estado.error && (
        <p aria-live="polite" className="text-xs text-error border-l-2 border-error pl-3 py-1">
          ✗ {estado.error}
        </p>
      )}

      <button type="submit" disabled={cargando} className={`${claseBotonPrimario} w-full`}>
        {cargando ? (
          <>
            <LoaderCircle className="w-4 h-4 animate-spin" /> verificando...
          </>
        ) : (
          <>
            ingresar <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
