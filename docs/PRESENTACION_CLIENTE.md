# Propuesta de Renovación Web — Colegio Monteverde

> Guion ejecutivo listo para presentar a Dirección, Administración o Sostenedores de la **Fundación Educacional Monteverde** (puedes usarlo tal cual en reunión o pasarlo a diapositivas en PowerPoint / Google Slides / Canva).

---

## Diapositiva 1 — Portada

**Renovación del Sitio Web Institucional**
**Colegio Monteverde · Peñalolén**

*Una plataforma moderna, clara y segura para acompañar mejor a las familias, reducir consultas repetitivas en Secretaría y proyectar la identidad real del colegio.*

- **Demo interactiva en vivo:** `[Pegar aquí tu enlace de Vercel]`
- **Presentado por:** Alonso Quilapán · Estudiante de Ingeniería Civil en Informática y Telecomunicaciones

---

## Diapositiva 2 — Punto de Partida (Diagnóstico)

El sitio web actual cumplió una etapa importante, pero hoy presenta oportunidades claras de mejora que afectan la experiencia de apoderados y la carga operativa diaria:

1. **Navegación y documentos críticos:** El acceso principal a *Reglamentos* arroja **Error 404**, *Comunidad* redirige al inicio y algunos registros en *Protocolos* tienen archivos antiguos duplicados.
2. **Experiencia en celular (~80 % de las visitas):** El aviso flotante de *Circulares* cubre gran parte de la pantalla móvil y el feed extenso obliga a hacer demasiado scroll para encontrar teléfonos o cuentas de pago.
3. **Consultas repetitivas a Secretaría:** Los teléfonos y correos no son clicables en móvil, no existe un formulario de contacto y la información clave (Admisión, útiles, FullCollege) está dispersa en entradas antiguas.
4. **Identidad y seguridad:** Problemas de contraste en encabezados y botones, ausencia de vista previa al compartir enlaces por WhatsApp y riesgos propios de mantener un WordPress con plugins.

---

## Diapositiva 3 — Antes vs. Ahora

| Aspecto | Web Actual | Nueva Propuesta |
| :--- | :--- | :--- |
| **Avisos importantes** | Pop-up flotante que tapa contenido | **Pista superior giratoria** limpia y pausable |
| **Protocolos y Reglamentos** | Tabla larga con enlaces cruzados | **Buscador instantáneo** con los 18 protocolos limpios + filtros |
| **Admisión y Matrículas** | Circular aislada sin guía visual | **Página dedicada paso a paso**, requisitos SAE y descarga directa |
| **Listas de Útiles** | Perdidas en una noticia antigua | **Selector interactivo por nivel** (Kínder a 4° Medio) |
| **Contacto y Pagos** | Texto plano sin formulario | **Teléfonos clicables**, mapa, formulario y **copia bancaria en 1 clic** |
| **Imagen Institucional** | Escudo superpuesto al título | **Escudo oficial HD transparente**, galería real ampliable y paleta burdeos |
| **WhatsApp / Redes** | Sin tarjeta de vista previa | **Tarjetas profesionales automáticas** al compartir cualquier enlace |

---

## Diapositiva 4 — Pensada para Ahorrar Tiempo a Familias y Secretaría

La nueva arquitectura prioriza lo que los apoderados buscan todos los días:

- **Menú inteligente con accesos directos:** Al pasar el cursor se despliegan las subsecciones exactas (*Sedes, Pago de Mensualidades, Protocolos, Listas de Útiles, Admisión SAE, FAQ*).
- **Acceso destacado a FullCollege** visible desde cualquier página.
- **Preguntas Frecuentes (FAQ)** que responden dudas habituales sobre FullCollege, horarios, uniforme, comprobantes de mensualidad y becas.
- **Calendario de Fechas Clave del Año Escolar** filtrable por tipo de hito.
- **Galería Monteverde Anexo** con fotografías reales del establecimiento y visor a pantalla completa.

---

## Diapositiva 5 — Seguridad, Velocidad y Escalabilidad

- **Máxima velocidad:** Navegación prácticamente instantánea en computador y celular.
- **Mayor seguridad:** Al dejar atrás WordPress y bases de datos expuestas, se eliminan las vulnerabilidades más comunes en sitios escolares. Incluye **cabeceras HTTP de seguridad** y cifrado **HTTPS automático**.
- **Correos intactos:** La migración del subdominio `web.colegiomonteverde.cl` **no afecta en absoluto** las casillas `@colegiomonteverde.cl`.
- **Lista para crecer:** Diseñada con arquitectura modular preparada para conectar un panel autoadministrable (CMS) cuando el colegio lo requiera.

---

## Diapositiva 6 — Modalidades de Contratación

*(Completa los valores según tu tarifa antes de enviar al cliente)*

### Opción A — Pago Único + Panel de Administración
Ideal si el colegio desea autonomía total desde el inicio.
- Diseño y desarrollo completo personalizado para Colegio Monteverde.
- Integración de documentos definitivos (Protocolos, RICE, PEI, Planes, Listas de Útiles y fotos oficiales).
- Conexión de formulario de contacto al correo oficial de Secretaría.
- **Panel de administración privado** para agregar/editar circulares, noticias y fechas del calendario escolar + capacitación de 30 minutos.
- Publicación en `web.colegiomonteverde.cl` vía **Vercel** con HTTPS forzado (sin tocar ni afectar correos `@colegiomonteverde.cl` ni Google Classroom).
- **Inversión única:** `$200.000 líquidos` (Boleta de Honorarios)

### Opción B — Desarrollo Inicial + Plan Mensual (Recomendada)
Ideal si el colegio prefiere delegar la parte técnica y enfocarse en su comunidad.
- Todo el diseño, desarrollo, formulario y puesta en marcha en `web.colegiomonteverde.cl`.
- **Plan mensual:** Hosting en Vercel, seguridad, respaldos y publicación de circulares, noticias, fechas del calendario, protocolos o fotos enviadas por Dirección/Secretaría (en **12 a 24 horas hábiles**).
- **Inversión inicial:** `$100.000 líquidos`
- **Mantención mensual:** `$25.000 / mes`

---

## Diapositiva 7 — Próximos Pasos para Salir a Producción

Una vez aprobada la propuesta, solo necesitamos confirmar **4 puntos** con el colegio para publicar en **1 a 2 días hábiles**:

1. **Dirección exacta de Sede Caburga** y validación de teléfonos/horarios.
2. **Documentos PDF definitivos** de RICE, PEI, Planes Institucionales y Listas de Útiles por curso.
3. **Correo oficial de destino** para las consultas del formulario de contacto y confirmación de fechas del Calendario Escolar.
4. **Coordinación técnica de DNS** para apuntar `web.colegiomonteverde.cl` al nuevo servidor (sin interrumpir correos).

- **Forma de pago sugerida:** 50 % al aprobar la propuesta y 50 % al publicar en el dominio oficial.
- **Contacto:** Alonso Quilapán · +56 9 5483 8828 · alonso.quilapan@mail.udp.cl
