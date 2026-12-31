"use client";

import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PanelVentas } from "./PanelVentas";
import { crearTarjetas, type DatosTarjeta } from "./tarjetas";
import "./orbita.css";

// Ajustes de la órbita
const ESCENA = { ancho: 1100, alto: 750 };
const RADIO = { x: 435, y: 305 };
const VELOCIDAD = 0.12; // radianes por segundo, en promedio
const VAIVEN = 0.075; // cuánto acelera y frena (junto con VAIVEN_CORTO, menor que VELOCIDAD)
const VAIVEN_CORTO = 0.03;

const redondear = (v: number) => Math.round(v * 1000) / 1000;

function Tarjeta({ indice, total, giro, datos }: { indice: number; total: number; giro: MotionValue<number>; datos: DatosTarjeta }) {
  const angulo = (g: number) => (indice / total) * Math.PI * 2 + g;
  const fondo = (g: number) => (Math.sin(angulo(g)) + 1) / 2; // 0 = atrás, 1 = adelante

  const x = useTransform(giro, (g) => redondear(Math.cos(angulo(g)) * RADIO.x));
  const y = useTransform(giro, (g) => redondear(Math.sin(angulo(g)) * RADIO.y));
  const scale = useTransform(giro, (g) => redondear(0.72 + 0.28 * fondo(g)));
  const opacity = useTransform(giro, (g) => redondear(0.6 + 0.4 * fondo(g)));
  const filter = useTransform(giro, (g) => `blur(${redondear((1 - fondo(g)) * 1.8)}px)`);
  const rotateY = useTransform(giro, (g) => redondear(-Math.cos(angulo(g)) * 22));
  const zIndex = useTransform(giro, (g) => (fondo(g) > 0.5 ? 30 : 10));

  return (
    <motion.div className={`ficha t-${datos.id}`} style={{ x, y, scale, opacity, filter, rotateY, zIndex, transformPerspective: 900 }}>
      <header>
        {datos.icono}
        {datos.titulo}
      </header>
      {datos.cuerpo}
    </motion.div>
  );
}

/** Cambia de paso cada cierto tiempo para que las tarjetas se vean en uso. */
function usePaso(activo: boolean) {
  const [paso, setPaso] = useState(0);
  useEffect(() => {
    if (!activo) return;
    const id = setInterval(() => setPaso((p) => p + 1), 2200);
    return () => clearInterval(id);
  }, [activo]);
  return paso;
}

export function Orbita() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const sinMovimiento = useReducedMotion();
  const activo = visible && !sinMovimiento;
  const paso = usePaso(activo);

  const giro = useMotionValue(0.35);
  const encima = useRef(false);
  const freno = useRef(1);
  const reloj = useRef(0);

  useAnimationFrame((_, delta) => {
    if (!activo) return;
    const dt = Math.min(delta, 50) / 1000;
    reloj.current += dt;
    const t = reloj.current;
    const velocidad = VELOCIDAD + VAIVEN * Math.sin(t * 0.8) + VAIVEN_CORTO * Math.sin(t * 2.1 + 1);
    // Al pasar el mouse se frena suavemente para poder leer.
    freno.current += ((encima.current ? 0.1 : 1) - freno.current) * Math.min(1, dt * 4);
    giro.set(giro.get() + velocidad * freno.current * dt);
  });

  // Entre 768 px y el ancho completo, la escena se reduce en proporción.
  const [escala, setEscala] = useState(1);
  useEffect(() => {
    const caja = ref.current;
    if (!caja) return;
    const ro = new ResizeObserver(([e]) => setEscala(Math.min(1, e!.contentRect.width / ESCENA.ancho)));
    ro.observe(caja);
    return () => ro.disconnect();
  }, []);

  const tarjetas = crearTarjetas(paso);

  return (
    <div ref={ref} className="escena" style={{ height: ESCENA.alto * escala }}>
      <div
        className="pista"
        style={{ width: ESCENA.ancho, height: ESCENA.alto, transform: `translateX(-50%) scale(${escala})` }}
        onPointerOver={(e) => (encima.current = !!(e.target as Element).closest(".ficha, .panel"))}
        onPointerLeave={() => (encima.current = false)}
      >
        <svg className="orbita" viewBox={`0 0 ${ESCENA.ancho} ${ESCENA.alto}`} aria-hidden="true">
          <ellipse cx={ESCENA.ancho / 2} cy={ESCENA.alto / 2} rx={RADIO.x} ry={RADIO.y} />
        </svg>

        <PanelVentas paso={paso} visible={visible} />

        <div aria-hidden="true">
          {tarjetas.map((t, i) => (
            <Tarjeta key={t.id} indice={i} total={tarjetas.length} giro={giro} datos={t} />
          ))}
        </div>
      </div>
    </div>
  );
}
