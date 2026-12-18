# Documentación Técnica — Sitio Web Colegio Monteverde

Documento de referencia técnica y operativa para el mantenimiento, evolución y despliegue del nuevo sitio web institucional de **Colegio Monteverde** (Fundación Educacional Monteverde, Peñalolén, Santiago).

---

## 1. Stack Tecnológico

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript 5 (`strict: true`)
- **Estilos:** Tailwind CSS 3.4 + paleta institucional personalizada (`brand` burdeos `#4D0D1C` / `#5C1122`, `stone` carbón cálido, `surface` piedra clara)
- **Tipografía:** Poppins (`next/font/google`, pesos `500`–`900`)
- **Íconos:** Set propio SVG duotono (`src/components/BrandIcons.tsx`) + `lucide-react` para utilidades menores

---

## 2. Arquitectura del Proyecto

```text
ProyectoMonteverde/
├── docs/
│   ├── DOCUMENTACION_TECNICA.md   # Esta guía técnica
│   └── PRESENTACION_CLIENTE.md    # Guion y diapositivas para presentar al colegio
├── public/
│   └── images/
│       ├── escudo-monteverde.jpg  # Escudo oficial HD
│       └── *.jpeg / *.jpg         # Fotos reales de la galería (lectura automática)
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Layout global, Poppins, Open Graph, Favicon, Ticker, Header, Footer
│   │   ├── globals.css            # Estilos base, animación marquee y tokens burdeos
│   │   ├── page.tsx               # Portada (/)
│   │   ├── not-found.tsx          # Página 404 personalizada
│   │   ├── colegio/page.tsx       # Nuestro Colegio (/colegio)
│   │   ├── admision/page.tsx      # Admisión y Matrículas 2027 (/admision)
│   │   ├── documentos/page.tsx    # Buscador de Protocolos + Listas de Útiles (/documentos)
│   │   ├── noticias/
│   │   │   ├── page.tsx           # Listado filtrable de Circulares y Noticias (/noticias)
│   │   │   └── [slug]/page.tsx    # Detalle con URL amigable y Open Graph (/noticias/[slug])
│   │   ├── contacto/page.tsx      # Sedes, Formulario, Mapa, Mensualidades y FAQ (/contacto)
│   │   └── api/
│   │       ├── favicon/route.ts   # Genera el favicon SVG autocontenido con escudo HD transparente
│   │       └── campus-photo/[...slug]/route.ts # Soporte opcional para carpeta raíz images/
│   ├── components/
│   │   ├── AnnouncementTicker.tsx # Pista giratoria superior de anuncios (pausable)
│   │   ├── Header.tsx             # Navbar sticky con menús desplegables hover y menú móvil
│   │   ├── Footer.tsx             # Pie de página institucional en carbón cálido
│   │   ├── SchoolCrest.tsx        # Escudo oficial recortado por SVG clipPath (fondo transparente)
│   │   ├── BrandIcons.tsx         # Íconos institucionales SVG duotono
│   │   ├── PhotoGallery.tsx       # Galería Monteverde Anexo con visor Lightbox
│   │   ├── SchoolCalendar.tsx     # Fechas Clave del Año Escolar con filtros
│   │   ├── DocumentsExplorer.tsx  # Buscador insensible a tildes + filtros por categoría
│   │   ├── SupplyListsSection.tsx # Listas de Útiles y Plan Lector por nivel educativo
│   │   ├── NewsExplorer.tsx       # Buscador y filtro de circulares y noticias
│   │   ├── BankAccountCard.tsx    # Datos bancarios con copia en 1 clic
│   │   ├── ContactForm.tsx        # Formulario de contacto (listo para conectar a backend/email)
│   │   └── FaqAccordion.tsx       # Acordeón accesible de Preguntas Frecuentes
│   └── lib/
│       └── content/
│           ├── types.ts           # Contratos TypeScript del dominio
│           ├── data.ts            # Fuente de datos estructurada
│           ├── repository.ts      # Capa de acceso a datos (CMS-ready)
│           └── gallery.ts         # Lector automático de fotografías en public/images/
├── next.config.ts                 # Configuración de imágenes y cabeceras HTTP de seguridad
└── tailwind.config.ts             # Paleta de colores, tipografía y animaciones
```

---

## 3. Mapa de Rutas y Anclajes

| Ruta | Contenido | Anclajes directos del Navbar |
| :--- | :--- | :--- |
| `/` | Hero, Circulares recientes, Sedes, Fechas Clave, Galería Lightbox, Mensualidades | — |
| `/colegio` | Proyecto educativo, sellos formativos y sedes | `#proyecto`, `#sellos`, `#sedes` |
| `/admision` | Proceso SAE paso a paso, documentación y FAQ | `#etapas`, `#documentacion`, `#faq` |
| `/documentos` | Buscador de 18 protocolos + RICE/Planes/PEI + Listas de Útiles | `#protocolos`, `#listas-de-utiles` |
| `/noticias` | Historial filtrable de circulares y noticias | `/noticias/[slug]` |
| `/contacto` | Sedes, teléfonos `tel:`, formulario, mapa, mensualidades y FAQ | `#sedes`, `#formulario`, `#mapa`, `#mensualidades`, `#faq` |

---

## 4. Escalabilidad y Gestión de Contenidos (CMS-ready)

Toda la interfaz consume datos exclusivamente a través de `src/lib/content/repository.ts`.

### Cómo actualizar contenido hoy (sin CMS)
- **Anuncios del ticker, circulares, protocolos, sedes, calendario, FAQ o listas de útiles:** editar los arreglos tipados en `src/lib/content/data.ts`.
- **Fotos de la Galería Monteverde Anexo:** copiar o reemplazar archivos `.jpg` / `.jpeg` / `.png` / `.webp` dentro de `public/images/` (el archivo `escudo-monteverde.jpg` se excluye automáticamente de la galería).

### Cómo conectar un CMS Headless en producción (Sanity / Strapi / Directus)
1. Crear los esquemas equivalentes a las interfaces de `src/lib/content/types.ts`.
2. Reemplazar los métodos de `contentRepository` en `src/lib/content/repository.ts` por consultas `fetch` al CMS con `revalidate` (ISR).
3. Ningún componente de `src/components/` ni página de `src/app/` requiere reescritura.

### Cómo conectar el Formulario de Contacto a correo real
- Crear un Route Handler `src/app/api/contact/route.ts` usando **Resend**, **Nodemailer** o **Formspree**.
- Validar los campos en el servidor, agregar protección antispam (campo *honeypot* o Cloudflare Turnstile) y conectar el `onSubmit` de `src/components/ContactForm.tsx`.

---

## 5. Seguridad, SEO y Rendimiento

- **Cabeceras HTTP de seguridad** configuradas globalmente en `next.config.ts`:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- **SEO y WhatsApp (Open Graph):** Metadatos únicos por página (`title`, `description`, `openGraph`, `twitter:card`) con vista previa enriquecida en WhatsApp usando `/images/Entrada.jpeg`.
- **Navegación rápida:** Enlaces del navbar con `prefetch={true}` y renderizado estático optimizado en build de producción.

---

## 6. Comandos de Operación y Despliegue

```powershell
# Instalar dependencias
npm install

# Desarrollo local (http://localhost:3000)
npm run dev

# Compilar y probar en modo producción local
npm run build
npm start
```

### Despliegue recomendado (Vercel)
1. Subir el repositorio a GitHub (`.gitignore` ya excluye `node_modules`, `.next` y scripts locales).
2. Importar el repositorio en [vercel.com](https://vercel.com) y desplegar.
3. Configurar variable de entorno opcional `NEXT_PUBLIC_SITE_URL=https://web.colegiomonteverde.cl` para URLs canónicas de Open Graph.
4. En el proveedor DNS del colegio, apuntar el subdominio `web.colegiomonteverde.cl` a Vercel (sin modificar los registros `MX` de correo electrónico).
