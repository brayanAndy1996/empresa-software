export function Encabezado() {
  return (
    <>
      <header className="barra">
        <a href="#inicio"><img src="/img/logo.svg" alt="Orbyte" height="28" /></a>
        <nav>
          <a href="#soluciones">Soluciones</a>
          <a href="#proceso">Cómo trabajamos</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <a className="boton" href="#contacto">Diagnóstico gratis <span aria-hidden="true">↗</span></a>
      </header>
    </>
  );
}
