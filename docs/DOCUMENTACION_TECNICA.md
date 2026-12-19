# Documentación Técnica — Sitio Web Colegio Monteverde (v2.0)

Documento de referencia técnica para operación, seguridad, mantenimiento y entrega del sitio web institucional de **Colegio Monteverde** (Fundación Educacional Monteverde, Peñalolén, Santiago).

---

## 1. Stack Tecnológico

- **Framework:** Next.js `^15.5.7` (App Router, versión parcheada contra CVE-2025-66478)
- **React:** `^19.1.0`
- **Lenguaje:** TypeScript 5 (`strict: true`)
- **Estilos:** Tailwind CSS 3.4 + paleta institucional burdeos (`#4D0D1C` / `#5C1122`), carbón cálido (`stone-950`) y superficie piedra (`surface-50`)
- **Tipografía:** Poppins (`next/font/google`, pesos `500`–`900`)
- **Íconos:** Set propio SVG duotono (`src/components/BrandIcons.tsx`) + `lucide-react`

---

## 2. Mapa Completo de Rutas

| Ruta | Descripción |
| :--- | :--- |
| `/` | Portada: Hero con fachada real + escudo oficial HD grande, Circulares (tarjetas clicables), Sedes Tagua Tagua (#7575) y Caburga (#1845), Fechas Clave filtrables, Galería Monteverde Anexo con Lightbox y Regularización de Mensualidades (copia en 1 clic). |
| `/colegio` | Proyecto Educativo, 4 sellos formativos, Equipo Directivo (7 cargos) y Sedes. |
| `/comunidad` | Directorio completo filtrable con buscador y `?seccion=...`: Profesores (32 docentes), Equipo Psicosocial, Asistentes de la Educación, Coordinación de Ciclos, Centro de Padres (CPA) y Centro de Alumnos. |
| `/admision` | Proceso SAE paso a paso, documentación física, descarga directa PDF Circular Matrículas 2027 y FAQ. |
| `/documentos` | En el navbar figura como **Reglamentos**. Buscador instantáneo de 18 Protocolos, RICE, Planes y PEI + selector de Listas de Útiles (Kínder a 4° Medio), todos con descarga directa PDF. |
| `/noticias` y `/noticias/[slug]` | Historial filtrable (incluyendo Gratuidad Total 2026 y Acta Petitorio Estudiantil), tarjetas 100 % clicables, descarga de PDFs adjuntos y Open Graph por entrada. |
| `/contacto` | Sedes con teléfonos `tel:`, Contactos de Directivos, formulario de contacto, mapa Sede Tagua Tagua, datos bancarios copiables y FAQ. |
| `/admin` | Panel privado (`noindex, nofollow`, excluido de `robots.txt`) para gestionar Circulares, Calendario, Reglamentos, Listas de Útiles y Galería sin base de datos. |
| `/robots.txt` y `/sitemap.xml` | Generados automáticamente por `src/app/robots.ts` y `src/app/sitemap.ts`. |

---

## 3. Endpoints API y Seguridad

- `GET /api/favicon?v=2`: genera el favicon SVG autocontenido con el escudo HD recortado con fondo transparente (`X-Content-Type-Options: nosniff`).
- `GET /api/campus-photo/[...slug]`: lectura segura con validación de extensión y protección estricta contra *path traversal* (`path.resolve` + `path.sep`).
- `GET / POST / DELETE /api/admin/auth`: autenticación con `crypto.timingSafeEqual`, cookie `HttpOnly` + `SameSite=Lax` + `Secure` firmada con HMAC-SHA256 (8 horas) y límite de 5 intentos fallidos cada 15 minutos (`429 Too Many Requests`).
- `GET / POST /api/admin/content`: lectura y guardado autenticado de `src/lib/content/cms-store.json` (en local escribe a disco + `revalidatePath`; en producción commitea vía GitHub Contents API).
- `POST /api/admin/upload`: subida autenticada de PDFs (máx. 10 MB → `public/docs/`) e imágenes JPG/PNG/WEBP (máx. 4 MB → `public/images/`), tanto en local como vía GitHub Contents API en Vercel.
- **HTTPS forzado y cabeceras (`src/middleware.ts` + `next.config.ts`):** redirección permanente `HTTP → HTTPS (308)` en producción, `Content-Security-Policy` (con `upgrade-insecure-requests`), `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` y `poweredByHeader: false`.

---

## 4. Variables de Entorno en Vercel (Producción)

Para activar el panel `/admin` sin base de datos en Vercel (*Settings → Environment Variables*):

```env
ADMIN_PASSWORD=TuClaveSeguraParaDireccion
ADMIN_SESSION_SECRET=CadenaAleatoriaLargaOpcional
GITHUB_TOKEN=github_pat_... # Fine-Grained Token solo para este repo (Contents: Read and write)
GITHUB_OWNER=UsuarioDeGitHub
GITHUB_REPO=NombreDelRepositorio
NEXT_PUBLIC_SITE_URL=https://web.colegiomonteverde.cl
```

---

## 5. SEO Local y GEO

- Datos estructurados `Schema.org` (`@type: "School"`) en `src/app/layout.tsx` con dirección en Peñalolén, teléfonos, horarios, correo e Instagram.
- `Open Graph` y `Twitter Card` configurados para vista previa enriquecida en WhatsApp.
- `robots.ts` + `sitemap.ts` dinámicos con todas las rutas públicas y noticias.

---

## 6. Entregables en Modalidad Pago Único

1. Sitio publicado en `https://web.colegiomonteverde.cl` con HTTPS y formulario conectado.
2. Credenciales de acceso a `/admin`.
3. Repositorio de GitHub y proyecto de Vercel configurados bajo cuenta institucional del colegio (con las variables de entorno activas).
4. Capacitación práctica de 30 minutos + `MANUAL_FUNCIONAMIENTO.pdf`.
5. Boleta de Honorarios Electrónica (SII).
