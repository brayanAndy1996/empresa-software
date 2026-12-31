"use client";

import { motion } from "motion/react";
import { useTarjetaViva } from "../useTarjetaViva";
import { Codigo, Contrato, MarchaBlanca, Mockup, Moneda, Requerimientos, type Dibujo } from "./dibujos";
import "./proceso.css";

const PASOS: { titulo: string; texto: string; Dibujo: Dibujo; ritmo: number; fijo: number }[] = [
  { titulo: "Análisis gratis", texto: "Conversamos sobre cómo trabaja tu negocio y qué problemas quieres resolver. Sin compromiso.", Dibujo: Moneda, ritmo: 900, fijo: 0 },
  { titulo: "Requerimientos", texto: "Escribimos qué hará el sistema y cómo debe comportarse, con historias de usuario que puedes entender y corregir.", Dibujo: Requerimientos, ritmo: 1000, fijo: 3 },
  { titulo: "Mockups interactivos", texto: "Pruebas pantallas casi reales y definimos juntos el diseño, la experiencia de uso y el estilo.", Dibujo: Mockup, ritmo: 1100, fijo: 3 },
  { titulo: "Contrato claro", texto: "Precio, tiempos y términos por escrito antes de empezar a programar.", Dibujo: Contrato, ritmo: 1100, fijo: 2 },
  { titulo: "Desarrollo", texto: "Construimos tu software según lo que definimos y aprobaste.", Dibujo: Codigo, ritmo: 800, fijo: 5 },
  { titulo: "Marcha blanca", texto: "Pruebas el sistema en producción. Cuando lo apruebas, el proyecto termina.", Dibujo: MarchaBlanca, ritmo: 900, fijo: 4 },
];

function Paso({ numero, titulo, texto, Dibujo, ritmo, fijo }: (typeof PASOS)[number] & { numero: number }) {
  const { paso, props } = useTarjetaViva(ritmo, fijo);

  return (
    <motion.li className="paso" {...props}>
      <div className="lienzo-paso" aria-hidden="true">
        <Dibujo paso={paso} />
      </div>
      <span className="numero" aria-hidden="true">
        {numero}
      </span>
      <h3>{titulo}</h3>
      <p>{texto}</p>
    </motion.li>
  );
}

export function Proceso() {
  return (
    <section id="proceso" className="proceso">
      <h2>Cómo trabajamos</h2>
      <ol>
        {PASOS.map((p, i) => (
          <Paso key={p.titulo} numero={i + 1} {...p} />
        ))}
      </ol>
    </section>
  );
}
