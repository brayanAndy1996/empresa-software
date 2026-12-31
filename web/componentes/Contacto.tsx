"use client";

import type { FormEvent } from "react";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP ?? "";

function enviar(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  if (!/^\d+$/.test(WHATSAPP)) {
    alert("El número de contacto todavía no está configurado.");
    return;
  }
  const d = new FormData(e.currentTarget);
  const texto = `Hola Orbyte, soy ${d.get("nombre")}. Rubro: ${d.get("rubro")}. Quiero mejorar: ${d.get("proceso")}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
}

export function Contacto() {
  return (
    <section id="contacto" className="banda">
      <h2>Cuéntanos tu proceso</h2>
      <p>Al enviar se abre WhatsApp con tu mensaje listo. Esta página no guarda tus datos.</p>
      <form onSubmit={enviar}>
        <label>Tu nombre<input name="nombre" required autoComplete="name" /></label>
        <label>Rubro del negocio<input name="rubro" required /></label>
        <label>¿Qué proceso quieres mejorar?<textarea name="proceso" rows={4} required></textarea></label>
        <button className="boton grande">Enviar por WhatsApp</button>
      </form>
    </section>
  );
}
