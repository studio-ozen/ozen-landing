# Ozen — Landing Page

Sitio web oficial de **Ozen**, un estudio de desarrollo de software de Chivilcoy, Buenos Aires.

## Sobre Ozen

Somos tres amigos de Chivilcoy, Técnicos Universitarios en Programación recibidos en la UTN, enfocados en diseñar y desarrollar soluciones digitales a medida de punta a punta: rápido, simple y sin vueltas.

### Qué construimos

- **Páginas web** — Sitios institucionales, landing pages y tiendas online.
- **Automatizaciones con IA** — Integración de herramientas e inteligencia artificial para eliminar tareas repetitivas.
- **Chatbots de WhatsApp** — Atención 24 h, turnos, pedidos y consultas automáticas.
- **Aplicaciones móviles** — Apps para Android e iOS.
- **Software a medida** — Sistemas de gestión, paneles y herramientas internas.
- **Videojuegos** — Proyectos a medida a charlar.

### El equipo

- **Guido Perroud** — Desarrollador backend · Bases de datos ([LinkedIn](https://www.linkedin.com/in/guido-perroud-1744143a4/))
- **Santino Maturo** — Desarrollador frontend · Desarrollo con IA ([LinkedIn](https://www.linkedin.com/in/santimat/))
- **Manuel Falchettoni** — Desarrollador backend · Spring Boot · Java ([LinkedIn](https://www.linkedin.com/in/manuel-falchettoni/))

### Contacto

- Email: [ozen.devs@gmail.com](mailto:ozen.devs@gmail.com)
- Instagram: [@ozen.devs](https://www.instagram.com/ozen.devs/)

---

## Sobre la landing

La landing presenta el estudio y canaliza consultas de nuevos proyectos en una sola página con las siguientes secciones:

1. **Inicio (Hero)** — Propuesta de valor, accesos rápidos y servicios principales.
2. **Servicios** — Detalle de las 6 líneas de trabajo y llamado a la acción.
3. **Proyectos** — Muestra de trabajos desarrollados (*Rejunte*, *GestiON* y *Roadmap de correlativas UNLu*).
4. **Proceso** — Flujo de trabajo en 6 etapas (contacto, entrevista, prototipo, desarrollo, avances y entrega) y modalidad de pago (50 % al confirmar prototipo, 50 % con la entrega).
5. **Equipo** — Presentación de los integrantes.
6. **Contacto** — Formulario con envío de correos y canales directos.

### Formulario de contacto (`/api/contact`)

El sitio se genera de forma estática y únicamente las rutas de API se ejecutan como funciones serverless en Vercel (`export const prerender = false`):

- Validación de campos, campo *honeypot* fuera de pantalla y tiempo de llenado.
- **Cloudflare Turnstile** (modo *Managed* con `appearance="interaction-only"`, invisible para humanos; si no se configuran credenciales, se omite).
- **Filtro anti-spam en 3 niveles** (`src/lib/bot-filter.ts`): descarte silencioso para emails bot y spam de alta certeza, y cuarentena con asunto `[Posible spam]` (sin correo de confirmación) para casos dudosos — evitando perder clientes reales que mencionen SEO o enlaces.
- **Rate limiting** con Upstash Redis (3 envíos por IP cada 30 minutos; si no se configuran credenciales, se omite).
- Envío de emails con **Resend** usando plantillas renderizadas desde componentes Astro (`src/emails/`): una notificación para el equipo y un correo de confirmación automático para quien escribe.

## Stack

- [Astro 7](https://astro.build/) + adaptador [`@astrojs/vercel`](https://docs.astro.build/en/guides/integrations-guide/vercel/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [GSAP](https://gsap.com/) para animaciones en scroll
- [Resend](https://resend.com/) para el envío de correos
- [Upstash Redis & Ratelimit](https://upstash.com/) para protección contra abuso
- Tipografías autoalojadas con Fontsource (`Plus Jakarta Sans` y `JetBrains Mono`)

## Estructura del proyecto

```text
/
├── public/                 # Favicon y archivos estáticos
└── src/
    ├── assets/             # Imágenes de proyectos y equipo
    ├── components/         # Secciones de la landing y componentes UI
    ├── data/               # Datos de contacto y enlaces del sitio (site.ts)
    ├── emails/             # Plantillas Astro de los correos de contacto y confirmación
    ├── layouts/            # Layout principal
    ├── lib/                # Renderizado de emails y rate limit
    ├── pages/
    │   ├── index.astro     # Página principal
    │   └── api/
    │       ├── contact.ts        # Endpoint POST del formulario
    │       └── email-preview.ts  # Vista previa de emails (solo en dev)
    ├── scripts/            # Animaciones con GSAP
    └── styles/             # Estilos globales y tokens de Tailwind
```

## Desarrollo local

### Requisitos

- Node.js `>=22.23.4`
- `pnpm` (`10.x`)

### Variables de entorno

Copiá `.env.example` a `.env` en la raíz del proyecto y completá tus claves:

```env
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_FROM="Ozen Web <onboarding@resend.dev>"

# Opcionales: habilitan el rate limit del formulario de contacto
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Opcionales: habilitan Cloudflare Turnstile (widget Managed invisible)
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

> **Tip para Gmail:** podés crear un filtro con `Asunto: [Posible spam]` para mover los mensajes en cuarentena a una etiqueta aparte sin perder nunca un posible cliente real.

### Comandos

| Comando | Acción |
| :--- | :--- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Levanta el servidor local en `http://localhost:4321` |
| `pnpm build` | Genera el build de producción en `./dist/` |
| `pnpm preview` | Previsualiza el build de producción localmente |
| `pnpm test` | Ejecuta los tests unitarios del filtro anti-spam |

### Vista previa de emails (solo desarrollo)

Con el servidor local corriendo podés inspeccionar los correos en el navegador:

- `http://localhost:4321/api/email-preview` — Email que recibe el equipo.
- `http://localhost:4321/api/email-preview?spam` — Email en cuarentena (`[Posible spam]`) que recibe el equipo.
- `http://localhost:4321/api/email-preview?confirmacion` — Email de confirmación que recibe el visitante.
