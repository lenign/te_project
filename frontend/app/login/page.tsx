// Vista de inicio de sesión.
// Usa los mismos colores y estilos del diseño (index.html).
import type { Metadata } from "next";
import { PackageSearch } from "lucide-react";
import FormularioLogin from "./FormularioLogin";

export const metadata: Metadata = {
  title: "Iniciar sesión | Inventario IA",
};

export default function LoginPage() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-10">
      <section className="w-full max-w-sm bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
        {/* Logo + título */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="bg-[#0f293a] p-3 rounded-xl flex items-center justify-center shadow-sm mb-4">
            <PackageSearch className="w-7 h-7 text-emerald-400" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 leading-tight">
            Reconocimiento Inteligente de Productos
          </h1>
          <span className="mt-2 text-xs font-semibold bg-emerald-100 text-emerald-700 px-2.5 py-0.5 rounded-full">
            Inventario IA
          </span>
          <p className="text-sm text-slate-500 mt-3">Ingresa tus datos para continuar</p>
        </div>

        <FormularioLogin />
      </section>
    </main>
  );
}
