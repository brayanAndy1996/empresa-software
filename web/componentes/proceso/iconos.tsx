// Íconos de línea. Cada uno tiene su propio movimiento en proceso.css (.i-<nombre> .mueve).
const ICONOS = {
  lupa: (
    <g className="mueve">
      <circle cx="21" cy="21" r="11" />
      <path d="M29 29l11 11" />
    </g>
  ),
  lista: (
    <>
      <path d="M11 7h26v34H11z" />
      <path className="mueve" d="M17 17l3 3 5-6M17 29l3 3 5-6" pathLength="1" />
      <path d="M29 18h3M29 30h3" />
    </>
  ),
  pantalla: (
    <>
      <path d="M6 9h36v26H6zM6 16h36M18 41h12" />
      <path className="mueve" d="M24 22l12 6-5 1.500-2.500 5z" />
    </>
  ),
  firma: (
    <>
      <path d="M11 6h26v36H11zM17 15h14M17 22h14" />
      <path className="mueve" d="M16 35c3-8 6-7 5-2s3 3 5-1 3 5 8 1" pathLength="1" />
    </>
  ),
  codigo: (
    <>
      <path className="mueve izq" d="M16 14L6 24l10 10" />
      <path className="mueve der" d="M32 14l10 10-10 10" />
      <path d="M27 11l-6 26" />
    </>
  ),
  diana: (
    <>
      <circle cx="22" cy="26" r="16" />
      <circle cx="22" cy="26" r="8" />
      <path className="mueve" d="M22 26L40 8M40 8v8M40 8h-8" />
    </>
  ),
};

export type NombreIcono = keyof typeof ICONOS;

export const Icono = ({ nombre }: { nombre: NombreIcono }) => (
  <svg className={`icono i-${nombre}`} viewBox="0 0 48 48" aria-hidden="true">
    {ICONOS[nombre]}
  </svg>
);
