import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Fuente monoespaciada (estilo editor de código).
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "inventario-ia",
  description: "Reconocimiento de productos con la cámara usando IA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${jetbrains.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col text-sm">{children}</body>
    </html>
  );
}
