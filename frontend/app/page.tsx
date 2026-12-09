// Vista principal (después del login). Basada en el diseño index.html.
// El acceso está protegido por proxy.ts: sin sesión redirige a /login.
import Encabezado from "@/components/Encabezado";
import Camara from "@/components/Camara";
import ComoFunciona from "@/components/ComoFunciona";
import PanelResultado from "@/components/PanelResultado";
import FormularioRegistro from "@/components/FormularioRegistro";
import TablaInventario from "@/components/TablaInventario";
import { inventarioDemo } from "@/lib/inventario-demo";

export default function Home() {
  return (
    <>
      <Encabezado />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Grid de 2 columnas: cámara (izq.) y resultado (der.) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <Camara />
            <ComoFunciona />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Sin resultado todavía: se llenará al implementar el Scan. */}
            <PanelResultado resultado={null} />
            {/* Formulario al lado de la cámara: tipo, peso y observaciones. */}
            <FormularioRegistro />
          </div>
        </div>

        <TablaInventario productos={inventarioDemo} />
      </main>
    </>
  );
}
