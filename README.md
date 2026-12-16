# Colegio Monteverde — Propuesta de Rediseño Web

MVP completo y navegable construido desde cero con **Next.js (App Router) + TypeScript + Tailwind CSS**, con arquitectura desacoplada preparada para conectar un CMS Headless (Sanity o Strapi) en producción.

## Cómo ejecutar el proyecto

1. Abre una terminal en esta carpeta (`ProyectoMonteverde`).
2. Copia las imágenes editoriales generadas a `public/images/` ejecutando:
   ```powershell
   .\setup-images.ps1
   ```
3. Instala las dependencias:
   ```powershell
   npm install
   ```
4. Inicia el servidor de desarrollo:
   ```powershell
   npm run dev
   ```
5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura escalable (CMS-ready)

- `src/lib/content/types.ts`: Tipos TypeScript del dominio (Anuncios, Noticias/Circulares, Documentos/Protocolos, Sedes, Datos Bancarios, Admisión).
- `src/lib/content/data.ts`: Fuente de datos actual con información real del Colegio Monteverde.
- `src/lib/content/repository.ts`: Capa de acceso a datos (`getAnnouncements`, `getNews`, `getDocuments`, etc.). Para pasar a producción con Sanity o Strapi solo se reemplazan los métodos de este archivo sin tocar los componentes de interfaz.

## Mejoras clave respecto a la web actual

- **Pista giratoria (ticker) de anuncios** en la parte superior con pausa al pasar el cursor (reemplaza el pop-up invasivo).
- **Buscador con filtro instantáneo** en `/documentos` con todos los Protocolos, Planes, Reglamento Interno y PEI (sin PDFs antiguos rotos ni duplicados).
- **6 rutas limpias y SEO completo:** `/`, `/colegio`, `/admision`, `/documentos`, `/noticias` (+ `/noticias/[slug]`), `/contacto` y acceso destacado a **FullCollege**.
- **Alto contraste y accesibilidad:** Navegación sin enlaces rotos, teléfonos `tel:`, correos `mailto:`, copia de datos bancarios en 1 clic y formulario de contacto.
