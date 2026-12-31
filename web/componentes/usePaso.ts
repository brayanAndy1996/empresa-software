import { useEffect, useState } from "react";

/** Contador que avanza cada `ms` mientras `activo` sea verdadero. */
export function usePaso(activo: boolean, ms = 2200) {
  const [paso, setPaso] = useState(0);
  useEffect(() => {
    if (!activo) return;
    const id = setInterval(() => setPaso((p) => p + 1), ms);
    return () => clearInterval(id);
  }, [activo, ms]);
  return paso;
}
