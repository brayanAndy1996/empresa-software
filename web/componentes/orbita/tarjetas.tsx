import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { Soles } from "./Soles";

export type DatosTarjeta = { id: string; titulo: string; icono: ReactNode; cuerpo: ReactNode };

const Icono = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Contenido de cada tarjeta. Cada una tiene su estilo en orbita.css (.t-<id>). */
export function crearTarjetas(paso: number): DatosTarjeta[] {
  // Inventario: un estante que se vacía y se repone.
  const cajas = [9, 6, 2, 12][paso % 4]!;
  const bajo = cajas <= 3;

  // Cobranzas: el recibo que va cambiando de cliente.
  const deuda = [
    { cliente: "Bodega Rosa", monto: 420, plazo: "vence hoy" },
    { cliente: "Minimarket Sol", monto: 1215, plazo: "3 días vencido" },
    { cliente: "Juan Quispe", monto: 180, plazo: "vence mañana" },
  ][paso % 3]!;

  const cita = paso % 5;
  const tramo = paso % 3; // 0 preparando, 1 en camino, 2 entregado

  return [
    {
      id: "inventario",
      titulo: "Inventario",
      icono: <Icono d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />,
      cuerpo: (
        <>
          <div className="estante" data-bajo={bajo}>
            {Array.from({ length: 12 }, (_, i) => (
              <motion.i key={i} animate={{ scale: i < cajas ? 1 : 0.55, opacity: i < cajas ? 1 : 0.2 }} transition={{ delay: i * 0.03 }} />
            ))}
          </div>
          <p>
            Arroz 50 kg · <b>{bajo ? "reponer" : `${cajas} sacos`}</b>
          </p>
        </>
      ),
    },
    {
      id: "cobranzas",
      titulo: "Por cobrar",
      icono: <Icono d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6" />,
      cuerpo: (
        <>
          <strong className="cifra">
            <Soles valor={deuda.monto} />
          </strong>
          <p>
            {deuda.cliente} · <b>{deuda.plazo}</b>
          </p>
        </>
      ),
    },
    {
      id: "citas",
      titulo: "Agenda",
      icono: <Icono d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />,
      cuerpo: (
        <>
          <div className="semana">
            {["L", "M", "M", "J", "V"].map((d, i) => (
              <span key={i}>
                {i === cita && <motion.i layoutId="dia" transition={{ type: "spring", stiffness: 420, damping: 30 }} />}
                <small>{d}</small>
                <b>{17 + i}</b>
              </span>
            ))}
          </div>
          <p>{["9:00 · Control", "11:30 · Limpieza", "3:00 · Entrega", "4:15 · Asesoría", "6:00 · Revisión"][cita]}</p>
        </>
      ),
    },
    {
      id: "envio",
      titulo: "Pedido 1044",
      icono: <Icono d="M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z" />,
      cuerpo: (
        <>
          <div className="ruta">
            <motion.i className="avance" animate={{ width: `${tramo * 50}%` }} transition={{ duration: 0.9, ease: "easeInOut" }} />
            <motion.span className="camion" animate={{ left: `${tramo * 50}%` }} transition={{ duration: 0.9, ease: "easeInOut" }}>
              🚚
            </motion.span>
          </div>
          <p className="etapas">
            {["Preparando", "En camino", "Entregado"].map((e, i) => (
              <span key={e} data-actual={i === tramo}>
                {e}
              </span>
            ))}
          </p>
        </>
      ),
    },
    {
      id: "reportes",
      titulo: "Medios de pago",
      icono: <Icono d="M12 3v9h9A9 9 0 1112 3zM16 3.9A9 9 0 0120.100 8H16z" />,
      cuerpo: (
        <div className="reparto">
          <svg viewBox="0 0 42 42" aria-hidden="true">
            {[
              { color: "#8B5CF6", parte: 52, inicio: 0 },
              { color: "#2563EB", parte: 30, inicio: 52 },
              { color: "#BFDBFE", parte: 18, inicio: 82 },
            ].map((s, i) => (
              <motion.circle
                key={s.color}
                cx="21"
                cy="21"
                r="15.915"
                stroke={s.color}
                strokeDashoffset={25 - s.inicio}
                animate={{ strokeDasharray: `${s.parte - 1.5} ${101.5 - s.parte}`, strokeWidth: paso % 3 === i ? 8 : 5 }}
              />
            ))}
          </svg>
          <ul>
            {[
              ["Yape", "52%"],
              ["Efectivo", "30%"],
              ["Transfer.", "18%"],
            ].map(([nombre, parte], i) => (
              <li key={nombre} data-actual={paso % 3 === i}>
                {nombre} <b>{parte}</b>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "avisos",
      titulo: "Mensajes",
      icono: <Icono d="M4 5h16v11H9l-5 4z" />,
      cuerpo: (
        <div className="chat">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={paso % 3} initial={{ opacity: 0, y: 14, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }}>
              {["¡Hola! Quiero 3 sacos de arroz", "Ya hice el Yape ✅", "¿Llega hoy mi pedido?"][paso % 3]}
            </motion.p>
          </AnimatePresence>
          <span className="escribiendo" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
      ),
    },
  ];
}
