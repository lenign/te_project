"use client";
// Panel de la cámara en tiempo real.
// Pide permiso al navegador y muestra el video de la cámara en vivo.
import { useEffect, useRef, useState } from "react";
import { CameraOff, FileText, ScanLine } from "lucide-react";
import Panel from "./Panel";
import { claseBotonPrimario, claseBotonSecundario } from "@/lib/estilos";

type RespuestaReconocimiento = {
  classification: "frijol" | "maiz" | "arroz" | "no_reconocido";
  explanation: string;
};

type Props = {
  alReconocer: (resultado: RespuestaReconocimiento) => void;
  alCambiarEstado: (cargando: boolean, error?: string) => void;
};

function esRespuestaReconocimiento(value: unknown): value is RespuestaReconocimiento {
  if (typeof value !== "object" || value === null) return false;
  const respuesta = value as Record<string, unknown>;
  return (
    (respuesta.classification === "frijol" ||
      respuesta.classification === "maiz" ||
      respuesta.classification === "arroz" ||
      respuesta.classification === "no_reconocido") &&
    typeof respuesta.explanation === "string"
  );
}

export default function Camara({ alReconocer, alCambiarEstado }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState("");
  const [escaneando, setEscaneando] = useState(false);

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

  async function escanear() {
    const video = videoRef.current;
    if (!video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
      alCambiarEstado(false, "espera a que la cámara esté lista");
      return;
    }

    setEscaneando(true);
    alCambiarEstado(true);

    try {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const contexto = canvas.getContext("2d");
      if (!contexto) throw new Error("No se pudo preparar la imagen");

      contexto.drawImage(video, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (resultado) =>
            resultado ? resolve(resultado) : reject(new Error("No se pudo capturar la imagen")),
          "image/jpeg",
          0.92,
        );
      });

      const formData = new FormData();
      formData.append("image", blob, "captura.jpg");
      const respuesta = await fetch("/api/reconocer", {
        method: "POST",
        body: formData,
      });
      const payload: unknown = await respuesta.json();

      if (!respuesta.ok || !esRespuestaReconocimiento(payload)) {
        const mensaje =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "No se pudo reconocer la imagen";
        throw new Error(mensaje);
      }

      alReconocer(payload);
      alCambiarEstado(false);
    } catch (caught) {
      const mensaje =
        caught instanceof Error ? caught.message : "No se pudo reconocer la imagen";
      alCambiarEstado(false, mensaje);
    } finally {
      setEscaneando(false);
    }
  }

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

      {/* Acciones */}
      <div className="p-3 flex gap-3">
        <button
          type="button"
          onClick={escanear}
          disabled={escaneando || Boolean(error)}
          className={`${claseBotonPrimario} flex-1`}
        >
          <ScanLine className="w-4 h-4" /> {escaneando ? "escaneando..." : "scan"}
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
