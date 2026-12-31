import { AnimatePresence, motion } from "motion/react";

export type Dibujo = (props: { paso: number }) => React.ReactNode;

const aparece = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 } };

/** 1. Moneda de S/ 0 que gira: el análisis no cuesta. */
export const Moneda: Dibujo = ({ paso }) => (
  <div className="centrado">
    <span className="gratis">Gratis</span>
    <motion.div className="moneda" initial={false} animate={{ rotateY: Math.floor(paso / 2) * 360, y: paso % 2 ? -8 : 0 }} transition={{ duration: 1, ease: "easeInOut" }}>
      S/ 0
    </motion.div>
    <motion.i className="sombra" animate={{ scaleX: paso % 2 ? 0.65 : 1 }} transition={{ duration: 0.8 }} />
  </div>
);

/** 2. Historias de usuario que se van escribiendo y clasificando. */
export const Requerimientos: Dibujo = ({ paso }) => {
  const historias = [
    { texto: "Como vendedor, registro un pedido", tipo: "Funcional" },
    { texto: "Como dueño, veo las ventas del día", tipo: "Funcional" },
    { texto: "Debe abrir rápido en el celular", tipo: "No funcional" },
  ];
  const cuantas = Math.min(paso % 5, 3);
  return (
    <div className="historias">
      <AnimatePresence>
        {historias.slice(0, cuantas).map((h) => (
          <motion.p key={h.texto} {...aparece}>
            <span>{h.texto}</span>
            <b data-tipo={h.tipo}>{h.tipo}</b>
          </motion.p>
        ))}
      </AnimatePresence>
    </div>
  );
};

/** 3. Un boceto gris que toma color; el cursor prueba el botón. */
export const Mockup: Dibujo = ({ paso }) => {
  const fase = paso % 4; // 0 boceto, 1 con color, 2 cursor llega, 3 clic
  return (
    <div className="maqueta" data-color={fase > 0}>
      <header>
        <i />
        <i />
        <i />
      </header>
      <div className="bloques">
        <i />
        <i />
        <i />
      </div>
      <motion.span className="boton-falso" animate={{ scale: fase === 3 ? 0.9 : 1 }}>
        {fase === 3 ? "✓ Guardado" : "Guardar"}
      </motion.span>
      <motion.svg className="puntero" viewBox="0 0 24 24" initial={false} animate={fase >= 2 ? { x: 0, y: 0, opacity: 1 } : { x: 46, y: -40, opacity: fase }} transition={{ duration: 0.7 }}>
        <path d="M5 3l14 8-6 1.500-3 6z" />
      </motion.svg>
    </div>
  );
};

/** 4. Contrato con precio y plazo que se firma. */
export const Contrato: Dibujo = ({ paso }) => {
  const fase = paso % 4;
  return (
    <div className="contrato">
      <b>Contrato</b>
      <p>
        <span>Precio</span>
        <span>✓</span>
      </p>
      <p>
        <span>Plazos</span>
        <span>✓</span>
      </p>
      <p>
        <span>Términos</span>
        <span>✓</span>
      </p>
      <svg viewBox="0 0 120 30" aria-hidden="true">
        <motion.path d="M6 22c10-20 16-18 14-6s8 10 16-4 6 14 16 6 10-12 16-4 14 6 28-4" initial={false} animate={{ pathLength: fase > 0 ? 1 : 0, opacity: fase > 0 ? 1 : 0 }} transition={{ duration: 1.1 }} />
      </svg>
      <AnimatePresence>
        {fase >= 2 && (
          <motion.em initial={{ scale: 2.2, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} exit={{ opacity: 0 }}>
            Firmado
          </motion.em>
        )}
      </AnimatePresence>
    </div>
  );
};

/** 5. Editor de código que avanza, con barra de progreso. */
export const Codigo: Dibujo = ({ paso }) => {
  const fase = paso % 6;
  const lineas = [
    [28, 40],
    [52, 24],
    [36, 48],
    [60, 18],
    [24, 36],
  ];
  return (
    <div className="editor">
      {lineas.map(([a, b], i) => (
        <motion.p key={i} style={{ paddingLeft: i % 4 ? 12 : 0 }} initial={false} animate={{ clipPath: fase > i ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }} transition={{ duration: 0.6 }}>
          <i style={{ width: a }} />
          <i style={{ width: b }} />
        </motion.p>
      ))}
      <div className="progreso">
        <motion.i initial={false} animate={{ width: `${Math.min(fase, 5) * 20}%` }} transition={{ duration: 0.6 }} />
      </div>
    </div>
  );
};

/** 6. Marcha blanca: se prueba en producción hasta que el cliente aprueba. */
export const MarchaBlanca: Dibujo = ({ paso }) => {
  const fase = paso % 5;
  return (
    <div className="produccion">
      <span className="en-vivo">
        <i /> En producción
      </span>
      <ul>
        {["Ventas", "Inventario", "Reportes"].map((m, i) => (
          <li key={m} data-ok={fase > i}>
            <i>{fase > i ? "✓" : ""}</i>
            {m}
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {fase >= 4 && (
          <motion.em initial={{ scale: 0 }} animate={{ scale: 1, rotate: -8 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 16 }}>
            ¡Aprobado!
          </motion.em>
        )}
      </AnimatePresence>
    </div>
  );
};
