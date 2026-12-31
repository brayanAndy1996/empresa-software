"use client";

import { motion } from "motion/react";
import { useTarjetaViva } from "../useTarjetaViva";
import { Caja, Cuaderno, Estante, Mensajes, type Dibujo } from "./dibujos";
import "./problemas.css";

const PROBLEMAS: { titulo: string; texto: string; Dibujo: Dibujo; ritmo: number }[] = [
  { titulo: "Fiados y ventas en un cuaderno", texto: "Si el cuaderno se pierde o alguien se olvida de anotar, esa plata no vuelve.", Dibujo: Cuaderno, ritmo: 1200 },
  { titulo: "Stock que nunca cuadra", texto: "Te enteras de que falta un producto cuando el cliente ya lo está pidiendo.", Dibujo: Estante, ritmo: 1300 },
  { titulo: "Mensajes de WhatsApp sin responder", texto: "En hora punta nadie contesta el celular y el cliente termina comprando en otro lado.", Dibujo: Mensajes, ritmo: 1400 },
  { titulo: "Cierre de caja a mano", texto: "Cada noche pierdes una hora sumando boletas para saber cuánto ganaste.", Dibujo: Caja, ritmo: 1500 },
];

function Tarjeta({ titulo, texto, Dibujo, ritmo }: (typeof PROBLEMAS)[number]) {
  const { paso, props } = useTarjetaViva(ritmo, 3);

  return (
    <motion.article className="problema" {...props}>
      <div className="lienzo" aria-hidden="true">
        <Dibujo paso={paso} />
      </div>
      <h3>{titulo}</h3>
      <p>{texto}</p>
    </motion.article>
  );
}

export function Problemas() {
  return (
    <section className="problemas">
      <h2>Tu negocio vende bien, pero el desorden te cuesta plata</h2>
      <div className="problemas-rejilla">
        {PROBLEMAS.map((p) => (
          <Tarjeta key={p.titulo} {...p} />
        ))}
      </div>
    </section>
  );
}
