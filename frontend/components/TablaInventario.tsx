"use client";
// Tabla de inventario con buscador, estilo consulta de base de datos.
import { useState } from "react";
import { Search } from "lucide-react";
import Panel from "./Panel";
import type { ProductoInventario } from "@/lib/inventario-demo";

export default function TablaInventario({ productos }: { productos: ProductoInventario[] }) {
  const [busqueda, setBusqueda] = useState("");

  // Filtra por nombre sin importar mayúsculas/minúsculas.
  const filtrados = productos.filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase()));

  const buscador = (
    <label className="relative flex items-center">
      <Search className="w-3.5 h-3.5 text-tenue absolute left-2" />
      <input
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="buscar..."
        className="h-6 w-36 sm:w-52 pl-7 pr-2 bg-fondo border border-borde text-xs text-texto placeholder:text-tenue/60 focus:outline-none focus:border-acento"
      />
    </label>
  );

  return (
    <Panel titulo="inventario.db" extra={buscador}>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-tenue border-b border-borde">
              <th className="py-2.5 px-4 font-normal">id</th>
              <th className="py-2.5 px-4 font-normal">producto</th>
              <th className="py-2.5 px-4 font-normal">descripcion</th>
              <th className="py-2.5 px-4 font-normal text-right">precio</th>
              <th className="py-2.5 px-4 font-normal text-right">stock</th>
              <th className="py-2.5 px-4 font-normal text-right">estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borde">
            {filtrados.map((p) => (
              <tr key={p.id} className="hover:bg-barra transition-colors">
                <td className="py-2.5 px-4 text-tenue">{String(p.id).padStart(3, "0")}</td>
                <td className="py-2.5 px-4 text-texto font-semibold">{p.nombre}</td>
                <td className="py-2.5 px-4 text-tenue">{p.descripcion}</td>
                <td className="py-2.5 px-4 text-right text-info whitespace-nowrap">L {p.precio.toFixed(2)}/lb</td>
                <td className="py-2.5 px-4 text-right text-acento whitespace-nowrap">{p.stock} lb</td>
                <td className="py-2.5 px-4 text-right whitespace-nowrap">
                  <span className="text-ok">● disponible</span>
                </td>
              </tr>
            ))}
            {filtrados.length === 0 && (
              <tr>
                <td colSpan={6} className="py-6 text-center text-tenue">
                  sin resultados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
