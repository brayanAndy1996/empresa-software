import { SlidingNumber } from "@animate-ui/react/primitives/texts/sliding-number";
import { AnimatePresence, motion } from "motion/react";

// Cada dibujo recibe `paso`, un contador que avanza mientras está en pantalla.
export type Dibujo = (props: { paso: number }) => React.ReactNode;

/** Cuaderno: se anotan fiados, y uno se borra: esa plata no vuelve. */
export const Cuaderno: Dibujo = ({ paso }) => {
  const fase = paso % 6;
  const fiados = [
    ["Sra. Rosa", "S/ 35"],
    ["Don Luis", "S/ 18"],
    ["Carmen", "S/ 52"],
  ];
  return (
    <div className="cuaderno">
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} className="anillo" style={{ top: 16 + i * 20 }} />
      ))}
      {fiados.map(([nombre, monto], i) => {
        const escrito = fase > i;
        const perdido = i === 1 && fase >= 4;
        return (
          <div className="renglon" key={nombre}>
            <motion.p
              initial={false}
              animate={{ clipPath: escrito ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)", opacity: perdido ? 0.15 : 1, x: perdido ? 6 : 0 }}
              transition={{ duration: 0.8 }}
            >
              <span>{nombre}</span>
              <b>{monto}</b>
            </motion.p>
            {perdido && <motion.em initial={{ scale: 0 }} animate={{ scale: 1 }}>¿?</motion.em>}
          </div>
        );
      })}
      <motion.svg className="lapiz" viewBox="0 0 24 24" animate={{ x: [0, -40, -18, -64, 0], y: Math.min(fase, 2) * 26 - 52, rotate: [0, -8, 4, -6, 0] }} transition={{ duration: 1.1 }} key={fase}>
        <path d="M3 21l1.5-5L16 4.500a2.100 2.100 0 013 0l.5.500a2.100 2.100 0 010 3L8 19.500z" />
      </motion.svg>
    </div>
  );
};

const ICONOS = [
  "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
  "M5 11l7-7 7 7-7 7zM9 5l-2-2M5 11h14M20 16s2 2.500 2 4a2 2 0 01-4 0c0-1.500 2-4 2-4z",
  "M14.500 6.500a4 4 0 00-5 5L3 18l3 3 6.500-6.500a4 4 0 005-5l-2.500 2.500-3-.5-.5-3z",
];

/** Estante: un producto desaparece justo cuando alguien lo pide. */
export const Estante: Dibujo = ({ paso }) => {
  const falta = paso % 4 >= 2 ? Math.floor(paso / 4) % 3 : -1;
  return (
    <div className="repisa">
      <AnimatePresence>
        {falta >= 0 && (
          <motion.p className="pedido" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            “¿Tienes este?”
          </motion.p>
        )}
      </AnimatePresence>
      <div className="productos">
        {ICONOS.map((d, i) => (
          <span key={d} data-falta={i === falta}>
            <motion.svg viewBox="0 0 24 24" initial={false} animate={i === falta ? { y: 46, rotate: 35, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 140, damping: 13 }}>
              <path d={d} />
            </motion.svg>
            {i === falta && <motion.b initial={{ scale: 0 }} animate={{ scale: 1 }}>0</motion.b>}
          </span>
        ))}
      </div>
      <i className="tabla" />
    </div>
  );
};

/** WhatsApp: los mensajes se acumulan sin respuesta. */
export const Mensajes: Dibujo = ({ paso }) => {
  const textos = ["¿Tienen delivery?", "¿Hola? ¿Siguen ahí?", "Ya compré en otro lado 👋"];
  const cuantos = Math.min(paso % 5, 3);
  return (
    <div className="conversacion">
      <AnimatePresence>
        {textos.slice(0, cuantos).map((t, i) => (
          <motion.p key={t} data-final={i === 2} initial={{ opacity: 0, x: -24, scale: 0.85 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 320, damping: 22 }}>
            {t}
          </motion.p>
        ))}
      </AnimatePresence>
      {cuantos < 3 && (
        <span className="puntos" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
      {cuantos > 0 && (
        <motion.b className="sin-leer" key={cuantos} initial={{ scale: 1.6 }} animate={{ scale: 1 }}>
          {cuantos}
        </motion.b>
      )}
    </div>
  );
};

/** Caja: suma a mano mientras pasa la hora. */
export const Caja: Dibujo = ({ paso }) => (
  <div className="caja">
    <div className="pantalla">
      <span>
        S/&nbsp;
        <SlidingNumber number={[1847, 1792, 1905, 1868][paso % 4]!} thousandSeparator="," initiallyStable />
      </span>
    </div>
    <div className="teclas">
      {[0, 1, 2].map((i) => (
        <motion.i key={i} animate={paso % 3 === i ? { y: [0, 4, 0], backgroundColor: ["#DCFCE7", "#4ADE80", "#DCFCE7"] } : { y: 0, backgroundColor: "#DCFCE7" }} transition={{ duration: 0.45 }} />
      ))}
    </div>
    <p className="hora">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <motion.path d="M12 12V7" animate={{ rotate: paso * 90 }} style={{ originX: "50%", originY: "100%" }} />
        <path d="M12 12h3.500" />
      </svg>
      {["9:00", "9:20", "9:40", "10:00"][paso % 4]} pm
    </p>
  </div>
);
