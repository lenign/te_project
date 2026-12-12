import type { Metadata } from "next";
import Encabezado from "@/components/Encabezado";
import InventarioInteractivo from "@/components/InventarioInteractivo";
import TablaInventario from "@/components/TablaInventario";
import { inventarioDemo } from "@/lib/inventario-demo";

export const metadata: Metadata = {
  title: "Inventario IA",
  description: "Reconocimiento de productos con la cámara usando IA",
};

export default function Inventario() {
  return (
    <>
      <Encabezado />

      <main className="flex-1 w-full max-w-350 mx-auto p-4 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-4">
          <InventarioInteractivo />
        </div>

        <TablaInventario productos={inventarioDemo} />
      </main>
    </>
  );
}
