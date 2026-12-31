import { useInView, useReducedMotion } from "motion/react";
import { useRef, useState, useSyncExternalStore } from "react";
import { usePaso } from "./usePaso";

const sinMouse = "(hover: none)";
const suscribir = (cb: () => void) => {
  const q = window.matchMedia(sinMouse);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};

/**
 * Tarjeta con dibujo animado: avanza mientras está en pantalla, acelera con el
 * mouse encima y, en pantallas táctiles, se resalta al pasar por el centro.
 */
export function useTarjetaViva(ritmo: number, pasoFijo: number) {
  const ref = useRef<any>(null);
  const visible = useInView(ref, { amount: 0.3 });
  const alCentro = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const tactil = useSyncExternalStore(suscribir, () => window.matchMedia(sinMouse).matches, () => false);
  const sinMovimiento = useReducedMotion();
  const [encima, setEncima] = useState(false);
  const paso = usePaso(visible && !sinMovimiento, encima ? ritmo * 0.6 : ritmo);
  const activa = encima || (tactil && alCentro);

  return {
    activa,
    // Sin movimiento, se muestra un momento fijo que explica la idea.
    paso: sinMovimiento ? pasoFijo : paso,
    props: {
      ref,
      "data-activa": activa,
      onHoverStart: () => setEncima(true),
      onHoverEnd: () => setEncima(false),
      animate: { y: activa && !sinMovimiento ? -14 : 0 },
      transition: { type: "spring", stiffness: 300, damping: 22 } as const,
    },
  };
}
