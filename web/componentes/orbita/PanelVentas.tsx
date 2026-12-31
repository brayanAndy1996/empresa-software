import { motion } from "motion/react";
import { Soles } from "./Soles";

// Datos de ejemplo: ventas acumuladas del mes.
const PUNTOS = [
  { dia: "1 nov", total: 4200 },
  { dia: "5 nov", total: 11800 },
  { dia: "10 nov", total: 14900 },
  { dia: "15 nov", total: 27600 },
  { dia: "20 nov", total: 29100 },
  { dia: "25 nov", total: 39800 },
  { dia: "30 nov", total: 48750 },
];

const ANCHO = 320;
const ALTO = 130;
const xy = PUNTOS.map((p, i) => ({
  x: 8 + (i * (ANCHO - 16)) / (PUNTOS.length - 1),
  y: ALTO - 10 - (p.total / 52000) * (ALTO - 30),
}));
const LINEA = xy.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
const AREA = `${LINEA} L${xy.at(-1)!.x} ${ALTO} L${xy[0]!.x} ${ALTO} Z`;

const RESUMEN = [
  { nombre: "En proceso", monto: "S/ 6,152", tono: "azul" },
  { nombre: "Vencido", monto: "S/ 476", tono: "rojo" },
  { nombre: "Cobrado", monto: "S/ 8,936", tono: "verde" },
];

export function PanelVentas({ paso, visible }: { paso: number; visible: boolean }) {
  // El cursor recorre el gráfico; arranca en el último punto.
  const i = (PUNTOS.length - 1 + paso) % PUNTOS.length;
  const punto = xy[i]!;
  const izquierda = Math.min(78, Math.max(22, (punto.x / ANCHO) * 100));

  return (
    <figure className="panel" aria-label="Ejemplo ilustrativo de un panel administrativo de ventas">
      <figcaption>
        <span>Panel administrativo</span>
        <span className="sello">Ejemplo</span>
      </figcaption>

      <div className="principal">
        <div>
          <small>Ventas del mes</small>
          <strong className="total">
            <Soles valor={PUNTOS.at(-1)!.total} />
          </strong>
        </div>
        <span className="tendencia">▲ 12%</span>
      </div>

      <div className="grafico">
        <motion.div className="globo" initial={false} animate={{ left: `${izquierda}%` }} transition={{ type: "spring", stiffness: 160, damping: 22 }}>
          <b>S/ {PUNTOS[i]!.total.toLocaleString("en-US")}</b>
          <span>{PUNTOS[i]!.dia}</span>
        </motion.div>
        <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} aria-hidden="true">
          <defs>
            <linearGradient id="relleno" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2563EB" stopOpacity=".24" />
              <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
          {xy.map((p) => (
            <line key={p.x} className="guia" x1={p.x} x2={p.x} y1="0" y2={ALTO} />
          ))}
          <motion.path d={AREA} fill="url(#relleno)" initial={{ opacity: 0 }} animate={{ opacity: visible ? 1 : 0 }} transition={{ delay: 0.8, duration: 0.8 }} />
          <motion.path d={LINEA} className="linea" initial={{ pathLength: 0 }} animate={{ pathLength: visible ? 1 : 0 }} transition={{ duration: 1.6, ease: "easeInOut" }} />
          <motion.line className="cursor" y1="0" y2={ALTO} initial={false} animate={{ x1: punto.x, x2: punto.x }} transition={{ type: "spring", stiffness: 160, damping: 22 }} />
          {xy.map((p, n) => (
            <circle key={p.x} className={n === i ? "nodo activo" : "nodo"} cx={p.x} cy={p.y} r={n === i ? 5 : 3.5} />
          ))}
        </svg>
        <p className="fechas">
          <span>{PUNTOS[0]!.dia}</span>
          <span>{PUNTOS.at(-1)!.dia}</span>
        </p>
      </div>

      <ul className="resumen">
        {RESUMEN.map((r) => (
          <li key={r.nombre} data-tono={r.tono}>
            <span>{r.nombre}</span>
            <b>{r.monto}</b>
          </li>
        ))}
      </ul>
    </figure>
  );
}
