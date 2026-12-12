// Contenedor reutilizable con barra de título, como una pestaña de editor.
// Todas las secciones de la app usan este mismo componente.
import type { ReactNode } from "react";

type Props = {
  titulo: string;        // ej. "camara.stream"
  extra?: ReactNode;     // contenido opcional a la derecha de la barra
  id?: string;
  className?: string;
  children: ReactNode;
};

export default function Panel({ titulo, extra, id, className = "", children }: Props) {
  return (
    <section id={id} className={`bg-panel border border-borde scroll-mt-16 ${className}`}>
      <header className="h-9 px-3 flex items-center justify-between gap-3 border-b border-borde bg-barra text-xs">
        <span className="text-texto">
          <span className="text-acento">▸</span> {titulo}
        </span>
        {extra}
      </header>
      {children}
    </section>
  );
}
