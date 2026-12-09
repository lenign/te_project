// Vista de inicio de sesión (tema oscuro, estilo terminal).
import type { Metadata } from "next";
import Panel from "@/components/Panel";
import FormularioLogin from "./FormularioLogin";

export const metadata: Metadata = {
  title: "login · inventario-ia",
};

export default function LoginPage() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-texto tracking-tight mb-6">inventario-ia</h1>

        <Panel titulo="login">
          <div className="p-5">
            <FormularioLogin />
          </div>
        </Panel>
      </div>
    </main>
  );
}
