// Vista principal (después del login).
// El acceso está protegido por proxy.ts: sin sesión redirige a /login.
//
// Distribución:
//   ┌───────────────────────────┬──────────────┐
//   │ camara.stream             │ resultado    │
//   │                           ├──────────────┤
//   │                           │ registro     │
//   ├───────────────────────────┴──────────────┤
//   │ inventario.db                            │
//   └──────────────────────────────────────────┘
import Encabezado from "@/components/Encabezado";
import Camara from "@/components/Camara";
import PanelResultado from "@/components/PanelResultado";
import FormularioRegistro from "@/components/FormularioRegistro";
import TablaInventario from "@/components/TablaInventario";
import { inventarioDemo } from "@/lib/inventario-demo";

export default function Home() {
  return (
    <>
      <Encabezado />

      <main className="flex-1 w-full max-w-350 mx-auto p-4 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-4">
          {/* Columna izquierda: cámara */}
          <div className="min-w-0">
            <Camara />
          </div>

          {/* Columna derecha: resultado + formulario.
              El resultado crece para que ambas columnas terminen a la misma altura. */}
          <div className="flex flex-col gap-4">
            <PanelResultado resultado={null} />
            <FormularioRegistro />
          </div>
        </div>

        <TablaInventario productos={inventarioDemo} />
      </main>
    </>
  );
}
