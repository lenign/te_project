// Tarjeta "¿Cómo funciona?": explica los 3 pasos del sistema.
import { Camera, Cpu, Database } from "lucide-react";

const pasos = [
  { icono: Camera, titulo: "1. Capturar", texto: "Toma una fotografía del producto con la cámara." },
  { icono: Cpu, titulo: "2. Reconocer", texto: "El sistema identifica si el producto es maíz, frijol o arroz." },
  { icono: Database, titulo: "3. Consultar", texto: "Si se reconoce, se muestran los datos desde la base de datos." },
];

export default function ComoFunciona() {
  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
      <h3 className="font-semibold text-slate-800 text-base mb-4">¿Cómo funciona?</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start text-center">
        {pasos.map(({ icono: Icono, titulo, texto }) => (
          <div key={titulo} className="flex flex-col items-center p-2">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-2.5">
              <Icono className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-xs text-slate-800">{titulo}</h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
