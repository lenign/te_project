// Clases de Tailwind compartidas, para que botones e inputs se vean igual en toda la app.

export const claseInput =
  "w-full h-10 px-3 bg-fondo border border-borde text-texto placeholder:text-tenue/60 " +
  "focus:outline-none focus:border-acento transition-colors";

export const claseBotonPrimario =
  "h-10 px-4 flex items-center justify-center gap-2 bg-acento text-black font-semibold " +
  "hover:brightness-110 disabled:opacity-60 transition cursor-pointer";

export const claseBotonSecundario =
  "h-10 px-4 flex items-center justify-center gap-2 border border-borde text-texto " +
  "hover:border-tenue hover:bg-barra transition cursor-pointer";

export const claseEtiqueta = "block text-xs text-tenue mb-1.5";
