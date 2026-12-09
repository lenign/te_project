import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Fuente Inter (la misma del diseño).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Inventario IA - Reconocimiento Inteligente de Productos",
  description: "Reconocimiento de productos con la cámara usando IA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
