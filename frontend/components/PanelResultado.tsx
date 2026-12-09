// Columna derecha: resultado del reconocimiento.
// Tiene 3 estados: esperando (null), reconocido y no reconocido.
import { Check, ScanLine, X } from "lucide-react";

export type Resultado =
  | { reconocido: true; nombre: string; categoria: string; descripcion: string; confianza: number }
  | { reconocido: false };

export default function PanelResultado({ resultado }: { resultado: Resultado | null }) {
  // Estado 1: todavía no se ha escaneado nada.
  if (!resultado) {
    return (
      <section className="bg-white rounded-2xl border border-dashed border-slate-300 shadow-sm p-8 flex flex-col items-center text-center gap-3">
        <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
          <ScanLine className="w-6 h-6" />
        </div>
        <h3 className="font-semibold text-slate-800">Esperando producto</h3>
        <p className="text-sm text-slate-500 max-w-xs">
          Coloca un producto frente a la cámara y pulsa <strong>Scan</strong> para reconocerlo.
        </p>
      </section>
    );
  }

  // Estado 2: producto reconocido (cabecera verde).
  if (resultado.reconocido) {
    return (
      <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="bg-emerald-50/70 border-b border-emerald-100 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <h3 className="font-semibold text-emerald-900 text-base">Producto reconocido</h3>
          </div>
          <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
            Confianza: {(resultado.confianza * 100).toFixed(1)}%
          </span>
        </div>
        <div className="p-5 space-y-2 text-sm">
          <h4 className="text-lg font-bold text-slate-900 uppercase">{resultado.nombre}</h4>
          <div className="grid grid-cols-[95px_1fr] gap-y-1.5 text-xs pt-1">
            <span className="font-semibold text-slate-700">Categoría:</span>
            <span className="text-slate-600">{resultado.categoria}</span>
            <span className="font-semibold text-slate-700">Descripción:</span>
            <span className="text-slate-600 leading-snug">{resultado.descripcion}</span>
          </div>
        </div>
      </section>
    );
  }

  // Estado 3: producto no reconocido (cabecera roja).
  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="bg-red-50/70 border-b border-red-100 px-5 py-3.5 flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center">
          <X className="w-4 h-4 stroke-[3]" />
        </div>
        <h3 className="font-semibold text-red-900 text-base">Producto no reconocido</h3>
      </div>
      <div className="p-5 space-y-2.5">
        <span className="inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full">
          No reconocido
        </span>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          El objeto detectado no corresponde a ninguno de los productos soportados:{" "}
          <strong className="text-slate-800">maíz, frijol o arroz</strong>.
        </p>
      </div>
    </section>
  );
}
