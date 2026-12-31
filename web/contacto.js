// Cambia este número por el tuyo: código de país + número, sin "+" ni espacios.
const WHATSAPP = '51XXXXXXXXX';

document.getElementById('formulario').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!/^\d+$/.test(WHATSAPP)) {
    alert('El número de contacto todavía no está configurado.');
    return;
  }
  const d = new FormData(e.target);
  const texto = `Hola Orvanta, soy ${d.get('nombre')}. Rubro: ${d.get('rubro')}. Quiero mejorar: ${d.get('proceso')}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
});
