import { Orbita } from "@/componentes/orbita/Orbita";

export function Portada() {
  return (
    <>
      <section className="portada">
        <h1>Automatiza, controla<br /><em>y crece.</em></h1>
        <p className="intro">Creamos software a la medida de tu empresa. Tú nos explicas cómo trabajas y nosotros lo ordenamos en un solo lugar.</p>
        <p className="acciones">
          <a className="boton" href="#contacto">Cuéntanos tu proceso <span aria-hidden="true">→</span></a>
          <a className="boton claro" href="#proceso">Ver cómo trabajamos</a>
        </p>

        <Orbita />

        <div className="notas">
          <p>Hecho según<br />tus procesos.</p>
          <p>Menos desorden.<br />Más control.</p>
        </div>
      </section>
    </>
  );
}
