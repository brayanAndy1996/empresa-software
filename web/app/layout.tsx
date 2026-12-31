import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const texto = localFont({
  variable: "--texto",
  src: [
    { path: "./fonts/manrope-400.woff2", weight: "400" },
    { path: "./fonts/manrope-800.woff2", weight: "800" },
  ],
});

const titular = localFont({
  variable: "--titular",
  src: [
    { path: "./fonts/serif.woff2", style: "normal" },
    { path: "./fonts/serif-italica.woff2", style: "italic" },
  ],
});

export const metadata: Metadata = {
  title: "Orbyte | Software a medida para tu negocio en Perú",
  description:
    "Construimos sistemas a la medida de los procesos de tu empresa. Automatiza, controla y crece. Diagnóstico gratis.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-PE" className={`${texto.variable} ${titular.variable}`}>
      <body>{children}</body>
    </html>
  );
}
