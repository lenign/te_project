"use client";
// Tarjeta "Cámara en tiempo real".
// Pide permiso al navegador y muestra el video de la cámara en vivo.
import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, FileText, ScanLine } from "lucide-react";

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
      .catch(() => setError("No se pudo acceder a la cámara. Revisa los permisos del navegador."));

    // 2. Al salir de la página apagamos la cámara.
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, []);

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <Camera className="w-5 h-5 text-slate-700" />
          <h2 className="font-semibold text-slate-800 text-base">Cámara en tiempo real</h2>
        </div>
        {error ? (
          <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200 text-xs font-medium px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            Sin cámara
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-medium px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            En vivo
          </span>
        )}
      </div>

      {/* Visor de la cámara */}
      <div className="relative rounded-xl overflow-hidden bg-slate-900 aspect-[16/10] flex items-center justify-center shadow-inner">
        {error ? (
          <div className="flex flex-col items-center gap-2 text-slate-300 text-sm px-6 text-center">
            <CameraOff className="w-8 h-8" />
            <p>{error}</p>
          </div>
        ) : (
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
        )}

        {/* Marco de escaneo verde (4 esquinas) */}
        <div className="absolute inset-x-16 inset-y-12 sm:inset-x-28 sm:inset-y-14 pointer-events-none">
          <div className="absolute top-0 left-0 w-7 h-7 border-emerald-500 border-t-[3px] border-l-[3px] rounded-tl-sm" />
          <div className="absolute top-0 right-0 w-7 h-7 border-emerald-500 border-t-[3px] border-r-[3px] rounded-tr-sm" />
          <div className="absolute bottom-0 left-0 w-7 h-7 border-emerald-500 border-b-[3px] border-l-[3px] rounded-bl-sm" />
          <div className="absolute bottom-0 right-0 w-7 h-7 border-emerald-500 border-b-[3px] border-r-[3px] rounded-br-sm" />
        </div>
      </div>

      {/* Botones: "Scan" se conectará con /api/reconocer; "Formulario" lleva al registro. */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-xl shadow-sm transition cursor-pointer"
        >
          <ScanLine className="w-5 h-5" />
          <span>Scan</span>
        </button>
        {/* Lleva al formulario de registro y pone el cursor en el primer campo. */}
        <button
          type="button"
          onClick={() => {
            document.getElementById("formulario-registro")?.scrollIntoView({ behavior: "smooth" });
            document.getElementById("tipo")?.focus({ preventScroll: true });
          }}
          className="w-full flex items-center justify-center gap-2.5 bg-white hover:bg-slate-50 text-slate-700 font-semibold py-3 px-5 rounded-xl border border-slate-300 shadow-sm transition cursor-pointer"
        >
          <FileText className="w-5 h-5 text-slate-600" />
          <span>Formulario</span>
        </button>
      </div>
    </section>
  );
}
