"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Icono, type NombreIcono } from "./iconos";
import "./proceso.css";

const PASOS: { titulo: string; texto: string; icono: NombreIcono; color: string }[] = [
  { titulo: "Análisis gratis", texto: "Conversamos sobre cómo trabaja tu negocio y qué problemas quieres resolver. Sin compromiso.", icono: "lupa", color: "#22B8E6" },
  { titulo: "Requerimientos", texto: "Escribimos qué hará el sistema y cómo debe comportarse, con historias de usuario que puedes corregir.", icono: "lista", color: "#1E90E8" },
  { titulo: "Mockups interactivos", texto: "Pruebas pantallas casi reales y definimos juntos el diseño, la experiencia de uso y el estilo.", icono: "pantalla", color: "#2563EB" },
  { titulo: "Contrato claro", texto: "Precio, tiempos y términos por escrito antes de empezar a programar.", icono: "firma", color: "#4F46E5" },
  { titulo: "Desarrollo", texto: "Construimos tu software según lo que definimos y aprobaste.", icono: "codigo", color: "#6D28D9" },
  { titulo: "Marcha blanca", texto: "Pruebas el sistema en producción. Cuando lo apruebas, el proyecto termina.", icono: "diana", color: "#9333EA" },
];

// Geometría en píxeles: radio del círculo, separación vertical y desvío del zigzag.
const ANCHO = { radio: 72, alto: 150, desvio: 70 };
const ANGOSTO = { radio: 40, alto: 156, desvio: 18 };
type Medidas = typeof ANCHO;

const consulta = "(max-width: 700px)";
const suscribir = (cb: () => void) => {
  const q = window.matchMedia(consulta);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};

/** Puente con lados curvos entre un círculo en (0,0) y otro en (dx,dy). */
function puente(dx: number, dy: number, r: number) {
  const d = Math.hypot(dx, dy);
  const [ux, uy] = [dx / d, dy / d];
  const [nx, ny] = [-uy, ux];
  const a = 0.95; // apertura del puente sobre el borde del círculo, en radianes
  const c = Math.cos(a) * r;
  const s = Math.sin(a) * r;
  const cintura = r * 0.2;
  const p = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return [
    `M ${p(ux * c + nx * s, uy * c + ny * s)}`,
    `Q ${p(dx / 2 + nx * cintura, dy / 2 + ny * cintura)} ${p(dx - ux * c + nx * s, dy - uy * c + ny * s)}`,
    `L ${p(dx - ux * c - nx * s, dy - uy * c - ny * s)}`,
    `Q ${p(dx / 2 - nx * cintura, dy / 2 - ny * cintura)} ${p(ux * c - nx * s, uy * c - ny * s)}`,
    "Z",
  ].join(" ");
}

function Paso({ i, m, visible, alVer }: { i: number; m: Medidas; visible: boolean; alVer: (i: number) => void }) {
  const { titulo, texto, icono, color } = PASOS[i]!;
  const ref = useRef<HTMLLIElement>(null);
  const enPantalla = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  useEffect(() => {
    if (enPantalla) alVer(i);
  }, [enPantalla, alVer, i]);

  const izquierda = i % 2 === 0; // el círculo va a la izquierda y el texto a la derecha
  const x = izquierda ? -m.desvio : m.desvio;
  const siguiente = PASOS[i + 1];
  const caja = m.radio * 2;

  return (
    <li ref={ref} className="paso" data-lado={izquierda ? "izq" : "der"} style={{ height: m.alto, "--color": color, "--x": `${x}px`, "--r": `${m.radio}px` } as CSSProperties}>
      {/* El puente al paso siguiente crece justo antes de que aparezca su círculo. */}
      {siguiente && (
        <svg className="puente" aria-hidden="true">
          <defs>
            <linearGradient id={`g${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={-2 * x} y2={m.alto}>
              <stop offset=".2" stopColor={color} />
              <stop offset=".8" stopColor={siguiente.color} />
            </linearGradient>
          </defs>
          <motion.path
            d={puente(-2 * x, m.alto, m.radio)}
            fill={`url(#g${i})`}
            initial={false}
            animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.3 }}
            transition={{ delay: visible ? 0.35 : 0, duration: 0.45, ease: "easeOut" }}
            style={{ originX: izquierda ? 0 : 1, originY: 0 }}
          />
        </svg>
      )}

      <motion.div
        className="circulo"
        style={{ width: caja, height: caja }}
        initial={false}
        animate={visible ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0.2, opacity: 0, rotate: -90 }}
        whileHover={{ scale: 1.07 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
      >
        <svg className="aro" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="48" pathLength="200" />
        </svg>
        <span className="disco">
          <Icono nombre={icono} />
        </span>
        <b>{i + 1}</b>
      </motion.div>

      <motion.div className="texto" initial={false} animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: izquierda ? 40 : -40 }} transition={{ delay: visible ? 0.2 : 0, duration: 0.5 }}>
        <span className="flecha" aria-hidden="true" />
        <h3>{titulo}</h3>
        <p>{texto}</p>
      </motion.div>
    </li>
  );
}

export function Proceso() {
  const angosto = useSyncExternalStore(suscribir, () => window.matchMedia(consulta).matches, () => false);
  const sinMovimiento = useReducedMotion();

  // Aunque varios pasos entren a la vez en pantalla, se muestran de uno en uno.
  const [meta, setMeta] = useState(0);
  const [mostrados, setMostrados] = useState(0);
  const alVer = useCallback((i: number) => setMeta((v) => Math.max(v, i + 1)), []);
  useEffect(() => {
    if (mostrados >= meta) return;
    const id = setTimeout(() => setMostrados((v) => v + 1), mostrados === 0 ? 100 : 550);
    return () => clearTimeout(id);
  }, [meta, mostrados]);

  return (
    <section id="proceso" className="proceso">
      <h2>Cómo trabajamos</h2>
      <ol>
        {PASOS.map((p, i) => (
          <Paso key={p.titulo} i={i} m={angosto ? ANGOSTO : ANCHO} visible={sinMovimiento || i < mostrados} alVer={alVer} />
        ))}
      </ol>
    </section>
  );
}
