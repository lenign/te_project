"use client";
// Tabla "Inventario (Productos registrados)" con buscador.
import { useState } from "react";
import { Search } from "lucide-react";
import type { ProductoInventario } from "@/lib/inventario-demo";

export default function TablaInventario({ productos }: { productos: ProductoInventario[] }) {
  const [busqueda, setBusqueda] = useState("");

  // Filtra por nombre sin importar mayúsculas/minúsculas.
  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h3 className="font-semibold text-slate-800 text-base">Inventario (Productos registrados)</h3>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar producto..."
            className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-slate-700"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100/80 text-slate-700 text-xs uppercase tracking-wider">
              <th className="py-3 px-4 rounded-l-lg font-semibold">Producto</th>
              <th className="py-3 px-4 font-semibold">Descripción</th>
              <th className="py-3 px-4 font-semibold">Precio</th>
              <th className="py-3 px-4 font-semibold">Stock</th>
              <th className="py-3 px-4 rounded-r-lg font-semibold text-right">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtrados.map((p) => (
              <tr key={p.nombre} className="hover:bg-slate-50/80 transition">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.imagen} alt={p.nombre} className="w-9 h-9 rounded-lg object-cover border border-slate-200" />
                    <span className="font-semibold text-slate-800">{p.nombre}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-slate-600 text-xs sm:text-sm">{p.descripcion}</td>
                <td className="py-3 px-4 font-medium text-slate-800 whitespace-nowrap">{p.precio}</td>
                <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{p.stock}</td>
                <td className="py-3 px-4 text-right">
                  <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
                    Disponible
                  </span>
                </td>
              </tr>
            ))}
            {filtrados.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-500">
                  No se encontraron productos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
