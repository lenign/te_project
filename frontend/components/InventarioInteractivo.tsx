"use client";

import { useState } from "react";
import Camara from "./Camara";
import FormularioRegistro, {
  type ProductoReconocido,
} from "./FormularioRegistro";
import PanelResultado, { type Resultado } from "./PanelResultado";

type RespuestaReconocimiento = {
  classification: "frijol" | "maiz" | "arroz" | "no_reconocido";
  explanation: string;
};

const tiposReconocidos: Record<
  Exclude<RespuestaReconocimiento["classification"], "no_reconocido">,
  string
> = {
  frijol: "Frijol",
  maiz: "Maíz",
  arroz: "Arroz",
};

export default function InventarioInteractivo() {
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [producto, setProducto] = useState<ProductoReconocido | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  function mostrarResultado(respuesta: RespuestaReconocimiento) {
    if (respuesta.classification === "no_reconocido") {
      setResultado(null);
      setProducto(null);
      setError("");
      window.alert("No se reconoce ese tipo de producto.");
      return;
    }

    const tipo = tiposReconocidos[respuesta.classification];
    setResultado({
      reconocido: true,
      nombre: tipo,
      categoria: "grano",
      descripcion: respuesta.explanation,
    });
    setProducto({
      tipo,
      descripcion: respuesta.explanation,
    });
    setError("");
  }

  function cambiarEstado(escaneando: boolean, mensaje = "") {
    setCargando(escaneando);
    setError(mensaje);
    if (escaneando || mensaje) setResultado(null);
  }

  return (
    <>
      <div className="min-w-0">
        <Camara
          alReconocer={mostrarResultado}
          alCambiarEstado={cambiarEstado}
        />
      </div>

      <div className="flex flex-col gap-4">
        <PanelResultado
          resultado={resultado}
          cargando={cargando}
          error={error}
        />
        <FormularioRegistro producto={producto} />
      </div>
    </>
  );
}
