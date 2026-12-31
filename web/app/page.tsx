import { Contacto } from "@/componentes/Contacto";
import { Encabezado } from "@/componentes/Encabezado";
import { Pie } from "@/componentes/Pie";
import { Portada } from "@/componentes/Portada";
import { Preguntas } from "@/componentes/Preguntas";
import { Problemas } from "@/componentes/problemas/Problemas";
import { Proceso } from "@/componentes/proceso/Proceso";
import { Soluciones } from "@/componentes/Soluciones";

export default function Inicio() {
  return (
    <>
      <Encabezado />
      <main id="inicio">
        <Portada />
        <Problemas />
        <Soluciones />
        <Proceso />
        <Preguntas />
        <Contacto />
      </main>
      <Pie />
    </>
  );
}
