// Barra superior: logo, estado del sistema y usuario con sesión iniciada.
import { Suspense } from "react";
import { Bell, PackageSearch } from "lucide-react";
import UsuarioActual from "./UsuarioActual";

export default function Encabezado() {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Logo + título */}
        <div className="flex items-center gap-3.5">
          <div className="bg-[#0f293a] p-2.5 rounded-xl flex items-center justify-center shadow-sm">
            <PackageSearch className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold text-slate-800 leading-tight">
                Reconocimiento Inteligente de Productos
              </h1>
              <span className="hidden sm:inline-block text-xs font-semibold bg-emerald-100 text-emerald-700 px-2.5 py-0.5 rounded-full">
                Inventario IA
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Control Inteligente / Reconocer producto</p>
          </div>
        </div>

        {/* Estado + notificaciones + usuario */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full text-xs text-slate-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Sistema activo</span>
            <span className="text-slate-300">|</span>
            <span>
              BD: <strong className="text-slate-700">SQLite</strong>
            </span>
          </div>

          <button type="button" className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition" aria-label="Notificaciones">
            <Bell className="w-5 h-5" />
          </button>

          {/* El usuario se lee de la cookie, por eso va dentro de <Suspense>
              (requisito de Next.js con cacheComponents activado). */}
          <Suspense fallback={<div className="w-8 h-8 rounded-full bg-slate-100 animate-pulse" />}>
            <UsuarioActual />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
