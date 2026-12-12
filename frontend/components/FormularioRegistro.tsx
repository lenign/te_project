"use client";
// Formulario de registro: tipo de producto, peso y observaciones.
// Va al lado de la cámara; al guardar se escribe en la tabla Registro.
import { useActionState, useEffect, useRef } from "react";
import { LoaderCircle, Save } from "lucide-react";
import Panel from "./Panel";
import { guardarRegistro, type EstadoFormulario } from "@/app/acciones";
import { TIPOS } from "@/lib/tipos";
import { claseBotonPrimario, claseEtiqueta, claseInput } from "@/lib/estilos";

const estadoInicial: EstadoFormulario = { ok: false, mensaje: "" };

export type ProductoReconocido = {
  tipo: string;
  descripcion: string;
};

type Props = Readonly<{
  producto?: ProductoReconocido | null;
}>;

export default function FormularioRegistro({ producto = null }: Props) {
  const [estado, accion, guardando] = useActionState(guardarRegistro, estadoInicial);
  const formRef = useRef<HTMLFormElement>(null);

  // Si se guardó bien, limpiamos el formulario.
  useEffect(() => {
    if (estado.ok) formRef.current?.reset();
  }, [estado]);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const tipo = form.elements.namedItem("tipo");
    const observaciones = form.elements.namedItem("observaciones");

    if (tipo instanceof HTMLSelectElement) {
      tipo.value = producto?.tipo ?? "";
    }
    if (observaciones instanceof HTMLTextAreaElement) {
      observaciones.value = producto?.descripcion ?? "";
    }
  }, [producto]);

  return (
    <Panel titulo="registro.form" id="formulario-registro">
      <form ref={formRef} action={accion} className="p-4 space-y-4">
        {/* Tipo + peso en la misma fila */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="tipo" className={claseEtiqueta}>
              tipo <span className="text-error">*</span>
            </label>
            <select id="tipo" name="tipo" required defaultValue="" className={claseInput}>
              <option value="" disabled>
                seleccionar
              </option>
              {TIPOS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="peso" className={claseEtiqueta}>
              peso_lb <span className="text-error">*</span>
            </label>
            <input
              id="peso"
              name="peso"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              required
              placeholder="0.00"
              className={claseInput}
            />
          </div>
        </div>

        <div>
          <label htmlFor="observaciones" className={claseEtiqueta}>
            observaciones
          </label>
          <textarea
            id="observaciones"
            name="observaciones"
            rows={3}
            className={`${claseInput} h-auto py-2 resize-none`}
          />
        </div>

        {/* Mensaje de éxito o error, estilo salida de consola */}
        {estado.mensaje && (
          <p
            aria-live="polite"
            className={`text-xs border-l-2 pl-3 py-1 ${estado.ok ? "text-ok border-ok" : "text-error border-error"}`}
          >
            {estado.ok ? "✓" : "✗"} {estado.mensaje}
          </p>
        )}

        <button type="submit" disabled={guardando} className={`${claseBotonPrimario} w-full`}>
          {guardando ? <LoaderCircle className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {guardando ? "guardando..." : "guardar registro"}
        </button>
      </form>
    </Panel>
  );
}
