"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { usePaso } from "../usePaso";
import { Caja, Cuaderno, Estante, Mensajes, type Dibujo } from "./dibujos";
import "./problemas.css";

const PROBLEMAS: { titulo: string; texto: string; Dibujo: Dibujo; ritmo: number }[] = [
  { titulo: "Fiados y ventas en un cuaderno", texto: "Si el cuaderno se pierde o alguien se olvida de anotar, esa plata no vuelve.", Dibujo: Cuaderno, ritmo: 1200 },
  { titulo: "Stock que nunca cuadra", texto: "Te enteras de que falta un producto cuando el cliente ya lo está pidiendo.", Dibujo: Estante, ritmo: 1300 },
  { titulo: "Mensajes de WhatsApp sin responder", texto: "En hora punta nadie contesta el celular y el cliente termina comprando en otro lado.", Dibujo: Mensajes, ritmo: 1400 },
  { titulo: "Cierre de caja a mano", texto: "Cada noche pierdes una hora sumando boletas para saber cuánto ganaste.", Dibujo: Caja, ritmo: 1500 },
];

function Tarjeta({ titulo, texto, Dibujo, ritmo }: (typeof PROBLEMAS)[number]) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { amount: 0.3 });
  // En pantallas táctiles no hay mouse: se resalta la tarjeta que está al centro.
  const alCentro = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const [encima, setEncima] = useState(false);
  const sinMovimiento = useReducedMotion();
  const paso = usePaso(visible && !sinMovimiento, encima ? ritmo * 0.6 : ritmo);
  const tactil = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
  const activa = encima || (tactil && alCentro);

  return (
    <motion.article
      ref={ref}
      className="problema"
      data-activa={activa}
      onHoverStart={() => setEncima(true)}
      onHoverEnd={() => setEncima(false)}
      animate={{ y: activa && !sinMovimiento ? -16 : 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className="lienzo" aria-hidden="true">
        {/* Sin movimiento, se muestra un momento fijo que explica el problema. */}
        <Dibujo paso={sinMovimiento ? 3 : paso} />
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
