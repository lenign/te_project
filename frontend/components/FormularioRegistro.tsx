"use client";
// Formulario de registro: tipo de producto, peso y observaciones.
// Va al lado de la cámara; al guardar se escribe en la tabla Registro.
import { useActionState, useEffect, useRef } from "react";
import { FileText, LoaderCircle, Save } from "lucide-react";
import { guardarRegistro, type EstadoFormulario } from "@/app/acciones";
import { TIPOS } from "@/lib/tipos";

const estadoInicial: EstadoFormulario = { ok: false, mensaje: "" };

export default function FormularioRegistro() {
  const [estado, accion, guardando] = useActionState(guardarRegistro, estadoInicial);
  const formRef = useRef<HTMLFormElement>(null);

  // Si se guardó bien, limpiamos el formulario.
  useEffect(() => {
    if (estado.ok) formRef.current?.reset();
  }, [estado]);

  const claseCampo =
    "w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-slate-700";

  return (
    <section id="formulario-registro" className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 scroll-mt-24">
      <div className="flex items-center gap-2.5 mb-4">
        <FileText className="w-5 h-5 text-slate-700" />
        <h2 className="font-semibold text-slate-800 text-base">Registro del producto</h2>
      </div>

      <form ref={formRef} action={accion} className="space-y-4">
        {/* Tipo de producto */}
        <div>
          <label htmlFor="tipo" className="block text-sm font-medium text-slate-700 mb-1.5">
            Tipo de producto
          </label>
          <select id="tipo" name="tipo" required defaultValue="" className={claseCampo}>
            <option value="" disabled>
              Selecciona...
            </option>
            {TIPOS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Peso */}
        <div>
          <label htmlFor="peso" className="block text-sm font-medium text-slate-700 mb-1.5">
            Peso (kg)
          </label>
          <input
            id="peso"
            name="peso"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            required
            placeholder="Ej. 2.5"
            className={claseCampo}
          />
        </div>

        {/* Observaciones */}
        <div>
          <label htmlFor="observaciones" className="block text-sm font-medium text-slate-700 mb-1.5">
            Observaciones <span className="text-slate-400 font-normal">(opcional)</span>
          </label>
          <textarea
            id="observaciones"
            name="observaciones"
            rows={3}
            placeholder="Correcciones, calidad, lote, etc."
            className={claseCampo}
          />
        </div>

        {/* Mensaje de éxito o error */}
        {estado.mensaje && (
          <p
            aria-live="polite"
            className={`text-sm rounded-lg px-3 py-2 border ${
              estado.ok
                ? "text-emerald-700 bg-emerald-50 border-emerald-100"
                : "text-red-700 bg-red-50 border-red-100"
            }`}
          >
            {estado.mensaje}
          </p>
        )}

        <button
          type="submit"
          disabled={guardando}
          className="w-full flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-semibold py-3 px-5 rounded-xl shadow-sm transition cursor-pointer"
        >
          {guardando ? <LoaderCircle className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
          <span>{guardando ? "Guardando..." : "Guardar registro"}</span>
        </button>
      </form>
    </section>
  );
}
