# Empresa de software a medida (Perú)

Software personalizado para negocios. No es un SaaS: cada cliente recibe un sistema hecho según sus procesos.

| Documento | Contenido |
|---|---|
| [Estudio de mercado](docs/01-estudio-de-mercado.md) | Datos, competencia, precios y cliente ideal |
| [Marca](docs/02-marca.md) | Nombres, logos, colores y tono |
| [TikTok](docs/03-campana-tiktok.md) | Plan de 30 días sin cara ni voz |
| [Clientes](docs/04-conseguir-clientes.md) | Diagnóstico, mensajes, propuesta y confianza |

## Página web
En `web/`: Next.js, TypeScript y Tailwind.

```bash
cd web
npm install
npm run dev
```

El número de WhatsApp va en `web/.env.local` (copia `web/.env.example`). Al publicar en Netlify, define `NEXT_PUBLIC_WHATSAPP` en las variables del proyecto.

## Siguientes pasos
1. Verificar que Orbyte esté libre (Indecopi, dominio, redes).
2. Publicar la web.
3. Construir la primera demo (pedidos, inventario y cobranzas) y los primeros videos.
