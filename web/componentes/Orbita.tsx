"use client";

import { SlidingNumber } from "@animate-ui/react/primitives/texts/sliding-number";
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Ajustes de la órbita
const ESCENA = { ancho: 1100, alto: 660 };
const RADIO = { x: 430, y: 250 };
const VELOCIDAD = 0.12; // radianes por segundo, en promedio
const VAIVEN = 0.075; // cuánto acelera y frena (junto con VAIVEN_CORTO, menor que VELOCIDAD)
const VAIVEN_CORTO = 0.03;

const redondear = (v: number) => Math.round(v * 1000) / 1000;

function Tarjeta({ indice, total, giro, titulo, children }: { indice: number; total: number; giro: MotionValue<number>; titulo: string; children: ReactNode }) {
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
    <motion.div className="ficha" style={{ x, y, scale, opacity, filter, rotateY, zIndex, transformPerspective: 900 }}>
      <b>{titulo}</b>
      {children}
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

const Soles = ({ valor }: { valor: number }) => (
  <span className="soles">
    S/&nbsp;
    <SlidingNumber number={valor} thousandSeparator="," initiallyStable />
  </span>
);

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

  const stock = [72, 48, 16, 90][paso % 4]!;
  const tareas = ["Registrar", "Preparar", "Entregar"];

  const tarjetas: [string, ReactNode][] = [
    [
      "Inventario",
      <div key="c">
        <div className="progreso">
          <motion.i animate={{ width: `${stock}%`, backgroundColor: stock < 25 ? "#F59E0B" : "#2563EB" }} />
        </div>
        <span>Arroz 50 kg: {stock < 25 ? "stock bajo" : "en stock"}</span>
      </div>,
    ],
    [
      "Cobranzas",
      <div key="c">
        <Soles valor={[1215, 980, 1460, 1130][paso % 4]!} />
        <span>por cobrar</span>
      </div>,
    ],
    [
      "Citas",
      <div key="c" className="fila">
        <span>Recordatorio</span>
        <i className="interruptor" data-activo={paso % 2 === 0}>
          <motion.i layout transition={{ type: "spring", stiffness: 500, damping: 32 }} />
        </i>
      </div>,
    ],
    [
      "Pedido 1044",
      <ul key="c">
        {tareas.map((t, i) => (
          <li key={t} data-hecho={i < paso % 4}>
            <i>{i < paso % 4 ? "✓" : ""}</i>
            {t}
          </li>
        ))}
      </ul>,
    ],
    [
      "Reportes",
      <div key="c" className="mini">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.i key={i} animate={{ height: `${30 + ((i * 37 + paso * 23) % 70)}%` }} />
        ))}
      </div>,
    ],
    [
      "Avisos",
      <div key="c" className="aviso-caja">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={paso % 3} className="aviso" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {["Pedido registrado", "Pago recibido", "Cambios guardados"][paso % 3]}
          </motion.span>
        </AnimatePresence>
      </div>,
    ],
  ];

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

        <figure className="panel" aria-label="Ejemplo ilustrativo de un panel de control">
          <figcaption>
            <span>Panel de tu negocio</span>
            <span>Ejemplo</span>
          </figcaption>
          <small>Ventas de hoy</small>
          <strong className="total">
            <Soles valor={3480 + (paso % 6) * 135} />
          </strong>
          <div className="barras" aria-hidden="true">
            {[38, 55, 47, 70, 62, 80, 100].map((h, i) => (
              <motion.i key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.08, type: "spring", stiffness: 120, damping: 14 }} />
            ))}
          </div>
          <p className="ultimo">
            <span>Pedido 1044</span>
            <b>Nuevo</b>
          </p>
        </figure>

        <div aria-hidden="true">
          {tarjetas.map(([titulo, contenido], i) => (
            <Tarjeta key={titulo} indice={i} total={tarjetas.length} giro={giro} titulo={titulo}>
              {contenido}
            </Tarjeta>
          ))}
        </div>
      </div>
    </div>
  );
}
