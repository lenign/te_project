// Barra superior: nombre del proyecto y usuario.
import { Suspense } from "react";
import UsuarioActual from "./UsuarioActual";

export default function Encabezado() {
  return (
    <header className="h-12 px-4 sm:px-6 border-b border-borde bg-panel/90 backdrop-blur sticky top-0 z-10 flex items-center justify-between gap-4">
      {/* Marca */}
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-6 h-6 bg-acento text-black font-bold text-xs flex items-center justify-center shrink-0">
          IA
        </span>
        <p className="truncate font-semibold text-texto">inventario-ia</p>
      </div>

      <div className="flex items-center gap-4 text-xs">
        {/* El usuario se lee de la cookie, por eso va dentro de <Suspense>
            (requisito de Next.js con cacheComponents activado). */}
        <Suspense fallback={<span className="text-tenue">...</span>}>
          <UsuarioActual />
        </Suspense>
      </div>
    </header>
  );
}
