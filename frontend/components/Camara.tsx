"use client";
// Panel de la cámara en tiempo real.
// Pide permiso al navegador y muestra el video de la cámara en vivo.
import { useEffect, useRef, useState } from "react";
import { CameraOff, FileText, ScanLine } from "lucide-react";
import Panel from "./Panel";
import { claseBotonPrimario, claseBotonSecundario } from "@/lib/estilos";

export default function Camara() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let stream: MediaStream | null = null;

    // 1. Pedimos acceso a la cámara (el navegador muestra el permiso).
    navigator.mediaDevices
      .getUserMedia({ video: { width: 1280, height: 720 }, audio: false })
      .then((s) => {
        stream = s;
        if (videoRef.current) videoRef.current.srcObject = s;
      })
      .catch(() => setError("sin acceso a la cámara"));

    // 2. Al salir de la página apagamos la cámara.
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, []);

  // Estado que se muestra a la derecha de la barra de título.
  const estado = error ? (
    <span className="text-error">○ sin señal</span>
  ) : (
    <span className="text-ok flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 bg-error animate-pulse" /> en vivo
    </span>
  );

  return (
    <Panel titulo="camara.principal" extra={estado}>
      {/* Visor de la cámara */}
      <div className="relative bg-black aspect-video flex items-center justify-center border-b border-borde">
        {error ? (
          <div className="flex flex-col items-center gap-2 text-tenue text-xs px-6 text-center">
            <CameraOff className="w-7 h-7" />
            <p>{error}</p>
          </div>
        ) : (
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
        )}

        {/* Marco de escaneo: 4 esquinas rectas en color de acento */}
        <div className="absolute inset-[12%] pointer-events-none">
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-acento" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-acento" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-acento" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-acento" />
        </div>
      </div>

      {/* Acciones: "scan" se conectará con /api/reconocer; "formulario" lleva al registro. */}
      <div className="p-3 flex gap-3">
        <button type="button" className={`${claseBotonPrimario} flex-1`}>
          <ScanLine className="w-4 h-4" /> scan
        </button>
        <button
          type="button"
          onClick={() => {
            document.getElementById("formulario-registro")?.scrollIntoView({ behavior: "smooth" });
            document.getElementById("tipo")?.focus({ preventScroll: true });
          }}
          className={claseBotonSecundario}
        >
          <FileText className="w-4 h-4" /> formulario
        </button>
      </div>
    </Panel>
  );
}
