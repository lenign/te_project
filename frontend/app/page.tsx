"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import Link from "next/link";

type Classification =
  | "frijol"
  | "maiz"
  | "arroz"
  | "no_reconocido";

type Recognition = {
  classification: Classification;
  explanation: string;
};

const labels: Record<Classification, string> = {
  frijol: "Frijol",
  maiz: "Maíz",
  arroz: "Arroz",
  no_reconocido: "No reconocido",
};

const maxImageSize = 5 * 1024 * 1024;
const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

export default function Home() {
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [recognition, setRecognition] = useState<Recognition | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (!selected) return;

    setRecognition(null);
    setError("");

    if (!allowedTypes.includes(selected.type)) {
      setImage(null);
      setPreviewUrl(null);
      setError("Selecciona una imagen JPG, PNG o WebP.");
      event.target.value = "";
      return;
    }

    if (selected.size > maxImageSize) {
      setImage(null);
      setPreviewUrl(null);
      setError("La imagen debe pesar 5 MB o menos.");
      event.target.value = "";
      return;
    }

    setImage(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!image || isLoading) return;

    setIsLoading(true);
    setError("");
    setRecognition(null);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await fetch("/api/reconocer", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as
        | Recognition
        | { error: string };

      if (!response.ok || "error" in result) {
        setError(
          "error" in result
            ? result.error
            : "No se pudo analizar la imagen. Inténtalo de nuevo.",
        );
        return;
      }

      setRecognition(result);
    } catch {
      setError(
        "No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f6f1] px-5 py-10 text-[#20231f] sm:px-8 sm:py-14">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label="Grano, inicio">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[#315c43] text-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="size-6"
              >
                <path
                  d="M12 21V10m0 4c-4.5 0-7-2.5-7-6 4.5 0 7 2.5 7 6Zm0-3c0-4.5 2.5-7 7-7 0 4.5-2.5 7-7 7Z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
              </svg>
            </span>
            <span className="text-lg font-semibold tracking-tight">Grano</span>
          </Link>
          <span className="rounded-full border border-[#dce3da] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#42634d]">
            Reconocimiento con IA
          </span>
        </header>

        <section className="grid items-center gap-10 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#52745a]">
              Identifica tus granos
            </p>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-6xl">
              ¿Qué hay en tu <span className="text-[#52745a]">muestra?</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#666b64] sm:text-lg">
              Sube una foto y la IA te ayudará a identificar si es frijol, maíz
              o arroz. Si no puede reconocerlo, te lo dirá.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {(["frijol", "maiz", "arroz"] as Classification[]).map((grain) => (
                <span
                  key={grain}
                  className="rounded-full bg-[#e8ede6] px-4 py-2 text-sm font-medium text-[#385a42]"
                >
                  {labels[grain]}
                </span>
              ))}
              <span className="rounded-full bg-[#efeee9] px-4 py-2 text-sm font-medium text-[#656961]">
                Otros: no reconocido
              </span>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#e7e6df] bg-white p-5 shadow-[0_24px_70px_-45px_rgba(27,42,30,0.35)] sm:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <label
                htmlFor="grain-image"
                className={`group relative flex min-h-64 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed transition ${
                  previewUrl
                    ? "border-[#c9d6c9] bg-[#f4f7f2]"
                    : "border-[#d9ded6] bg-[#fafbf8] hover:border-[#86a18b] hover:bg-[#f5f8f3]"
                }`}
              >
                {previewUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewUrl}
                      alt="Vista previa de la muestra seleccionada"
                      className="absolute inset-0 size-full object-contain p-3"
                    />
                    <span className="absolute bottom-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-[#3d5943] shadow-sm">
                      Cambiar imagen
                    </span>
                  </>
                ) : (
                  <div className="flex flex-col items-center px-6 text-center">
                    <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#e8eee6] text-[#45644b]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="size-7"
                      >
                        <path
                          d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v3A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-3"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.7"
                        />
                      </svg>
                    </span>
                    <span className="text-base font-semibold">
                      Elige una foto de tu muestra
                    </span>
                    <span className="mt-2 text-sm text-[#777c75]">
                      JPG, PNG o WebP · máximo 5 MB
                    </span>
                  </div>
                )}
                <input
                  id="grain-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="sr-only"
                />
              </label>

              {image && (
                <p className="truncate text-center text-sm text-[#6b7069]">
                  {image.name}
                </p>
              )}

              <button
                type="submit"
                disabled={!image || isLoading}
                className="flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#315c43] px-5 text-sm font-semibold text-white transition hover:bg-[#264b36] disabled:cursor-not-allowed disabled:bg-[#aab8aa]"
              >
                {isLoading ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Analizando imagen…
                  </>
                ) : (
                  "Reconocer muestra"
                )}
              </button>
            </form>

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-2xl border border-[#f1d0c8] bg-[#fff5f2] px-4 py-3 text-sm leading-6 text-[#9a4335]"
              >
                {error}
              </p>
            )}

            {recognition && (
              <section
                aria-live="polite"
                className="mt-5 rounded-2xl border border-[#dce7dc] bg-[#f4f8f2] p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#638069]">
                  Resultado
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#294a34]">
                  {labels[recognition.classification]}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#60675e]">
                  {recognition.explanation}
                </p>
              </section>
            )}

            <p className="mt-5 text-center text-xs leading-5 text-[#83877f]">
              La imagen se envía a Gemini para analizarla. La IA puede
              equivocarse; confirma el resultado si es importante.
            </p>
          </div>
        </section>

        <footer className="border-t border-[#e6e5de] pt-5 text-center text-xs leading-5 text-[#858980]">
          Gemini API · El nivel gratuito tiene límites de uso y puede utilizar
          contenido para mejorar los servicios de Google.
        </footer>
      </div>
    </main>
  );
}
