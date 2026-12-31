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

        <div className="escena">
          <svg className="orbitas" viewBox="0 0 1100 520" aria-hidden="true">
            <ellipse cx="550" cy="265" rx="520" ry="190" transform="rotate(-7 550 265)"/>
            <ellipse cx="550" cy="265" rx="400" ry="240" transform="rotate(12 550 265)"/>
            <circle className="punto" cx="155" cy="145" r="7"/>
            <circle className="punto" cx="905" cy="430" r="5"/>
          </svg>

          <figure className="panel" aria-label="Ejemplo ilustrativo de un panel de control">
            <figcaption><span>Panel de tu negocio</span><span>Ejemplo ilustrativo</span></figcaption>
            <small>Ventas de hoy</small>
            <strong className="total">S/ 3 480</strong>
            <div className="barras" aria-hidden="true"><i style={{ height: "38%" }}></i><i style={{ height: "55%" }}></i><i style={{ height: "47%" }}></i><i style={{ height: "70%" }}></i><i style={{ height: "62%" }}></i><i style={{ height: "80%" }}></i><i style={{ height: "100%" }}></i></div>
            <ul>
              <li><span>Pedido 1042</span><b>Entregado</b></li>
              <li><span>Pedido 1043</span><b>En reparto</b></li>
              <li><span>Pedido 1044</span><b>Nuevo</b></li>
            </ul>
          </figure>

          <div className="ficha f1"><i className="verde"></i><b>Inventario</b><span>Arroz 50 kg: stock bajo</span></div>
          <div className="ficha f2"><i className="naranja"></i><b>Cobranzas</b><span>S/ 1 215 por cobrar</span></div>
          <div className="ficha f3"><i className="lila"></i><b>Citas</b><span>Recordatorio enviado</span></div>
          <div className="ficha f4"><i className="azul"></i><b>Reportes</b><span>El resumen de tu día</span></div>

          <p className="nota izq">Hecho según<br />tus procesos.</p>
          <p className="nota der">Menos desorden.<br />Más control.</p>
        </div>
      </section>
    </>
  );
}
