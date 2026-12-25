# CRTurist Alquiler

Sitio web informativo de **CRTurist Alquiler**, un emprendimiento costarricense de alquiler de vehículos para turistas, visitantes y locales que quieren recorrer Costa Rica a su propio ritmo.

> «¿Quieres visitar Costa Rica y no posees transporte? Con nosotros, puedes recorrer volcanes, ríos, playas y lagos a tu propio ritmo, con un vehículo listo para acompañarte.»

- **Sitio publicado (GitHub Pages):** <https://escudero06misael-lab.github.io/crturist-alquiler/>
- **Repositorio:** <https://github.com/escudero06misael-lab/crturist-alquiler>

---

## Características

- **100 % estático**: HTML, CSS y JavaScript vanilla. Sin base de datos, backend, frameworks, cookies ni dependencias externas.
- **Funciona con doble clic**: al abrir `index.html` directamente desde el disco (`file://`) se ve igual que publicado. El sprite de iconos SVG va en línea y las tipografías van incrustadas en el CSS.
- **Animaciones al hacer scroll**: aparición de bloques, parallax en fotografías, cinta de texto en movimiento, zoom lento (Ken Burns) en el hero, sello «Pura Vida» giratorio, contadores animados, barra de progreso de lectura y cabecera que cambia de estilo.
- **Menú**: Inicio, Servicios, Destinos y Contacto. En pantallas de hasta 980 px se convierte en un panel lateral con fondo oscuro, cierre con `Esc` o tocando fuera, y foco controlado.
- **Servicios**: 6 modelos populares en Costa Rica con filtro por tipo (Todos / SUV / Sedán / 4x4) y contador de resultados. Cada tarjeta abre WhatsApp con un mensaje precargado para ese modelo. No se publican precios.
- **Destinos**: cuatro paisajes de Costa Rica (Volcanes, Ríos, Playas y Lagos).
- **Contacto**: WhatsApp (+506 7056 6511), correo electrónico e Instagram (botón que muestra el aviso «Estamos preparando nuestro Instagram»).
- **Accesibilidad**: enlace para saltar al contenido, navegación por teclado, foco visible, textos alternativos, `aria-*` y respeto a `prefers-reduced-motion` (con movimiento reducido se desactivan animaciones y parallax).
- **Sin JavaScript**: el contenido principal sigue siendo visible gracias a la clase `js` y a la hoja `<noscript>`.
- **SEO y redes**: título, descripción, Open Graph, Twitter Card, `canonical` y datos estructurados JSON-LD (`AutoRental`).

## Estructura

```
.
├── index.html              Página única: cabecera, secciones, sprite SVG, diálogo y JSON-LD
├── css/styles.css          Estilos, animaciones, responsive y fuentes incrustadas (data URI)
├── js/main.js              Menú móvil, reveals, parallax, contadores, filtros, diálogo y botón «volver arriba»
├── assets/
│   ├── fonts/              Fraunces y Plus Jakarta Sans originales (.woff2)
│   ├── icons/favicon.svg   Icono del sitio
│   └── img/                19 imágenes optimizadas para web
├── README.md               Este archivo
├── LICENSE                 Aviso de derechos de autor
└── .gitignore
```

> **Nota sobre las fuentes:** `assets/fonts/` conserva los `.woff2` originales como respaldo. El CSS los incrusta como `data:font/woff2;base64,…` porque Chrome bloquea las fuentes externas al abrir `file://` por política CORS; por eso `css/styles.css` pesa ~288 KB.

## Secciones de la página (`index.html`)

| Sección | Ancla | Contenido |
|---|---|---|
| Inicio (hero) | `#inicio` | Titular, texto base, botones «Ver vehículos» y «Cotizar por WhatsApp», sello giratorio y foto del Volcán Arenal. |
| Compañía | `#compania` | Collage con parallax, texto «¿Quieres visitar Costa Rica y no posees transporte? Con nosotros, puedes…», beneficios y contadores (6 vehículos, 4 destinos, 100 % atención directa). |
| Servicios | `#servicios` | Filtros por categoría y 6 tarjetas de vehículos: Toyota RAV4, Hyundai Tucson, Nissan Versa, Toyota Corolla, Suzuki Vitara y Mitsubishi Montero Sport. |
| Destinos | `#destinos` | Volcanes, Ríos, Playas y Lagos, con parallax en cada fotografía. |
| Contacto | `#contacto` | Texto «Si deseas adquirir nuestros servicios, puedes contactarnos por estos medios» y tarjetas de WhatsApp, correo e Instagram. |
| Pie de página | — | Enlaces, contacto, créditos fotográficos desplegables, año dinámico y bandera de Costa Rica. |

## Cómo verlo en local

**Opción 1 — doble clic:** abre `index.html` con tu navegador. No hace falta servidor.

**Opción 2 — VS Code + Live Server:**

1. Abre la carpeta del proyecto en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Haz clic derecho sobre `index.html` → *Open with Live Server*.

**Opción 3 — servidor de Python:**

```bash
python -m http.server 8123
```

y visita <http://127.0.0.1:8123/index.html>.

**Clonar el repositorio:**

```bash
git clone https://github.com/escudero06misael-lab/crturist-alquiler.git
```

## Cómo actualizar el contenido

### Instagram (cuando la cuenta esté lista)

Ahora mismo hay **dos botones** de Instagram que abren la ventana `#instagramDialog` con el aviso «Estamos preparando nuestro Instagram»:

1. En la tarjeta de contacto: `<button class="contacto__item contacto__item--ig" … data-open-instagram …>`.
2. En el pie de página, columna «Hablemos»: `<button class="footer__linkbtn" … data-open-instagram …>`.

Para enlazar la cuenta real:

1. En `index.html`, sustituye el botón de la tarjeta de contacto por un enlace normal. Cambia solo la etiqueta de apertura/cierre, el destino, el texto y el icono de la flecha:

   ```html
   <!-- Antes -->
   <button class="contacto__item contacto__item--ig" type="button" data-open-instagram aria-haspopup="dialog" aria-controls="instagramDialog">
     …
     <strong class="contacto__value contacto__value--sm">Muy pronto</strong>
     <span class="contacto__hint">Estamos preparando nuestro Instagram</span>
     …
     <span class="contacto__arrow" aria-hidden="true"><svg class="icon"><use href="#i-arrow-right"></use></svg></span>
   </button>

   <!-- Después -->
   <a class="contacto__item contacto__item--ig" href="https://www.instagram.com/TU_USUARIO/" target="_blank" rel="noopener">
     …
     <strong class="contacto__value contacto__value--sm">@TU_USUARIO</strong>
     <span class="contacto__hint">Síguenos en Instagram</span>
     …
     <span class="contacto__arrow" aria-hidden="true"><svg class="icon"><use href="#i-arrow-up-right"></use></svg></span>
   </a>
   ```

2. En el pie de página, sustituye el botón por un enlace:

   ```html
   <a href="https://www.instagram.com/TU_USUARIO/" target="_blank" rel="noopener">
     <svg class="icon" aria-hidden="true"><use href="#i-ig"></use></svg> Instagram
   </a>
   ```

3. Opcional: borra el bloque `<dialog class="modal" id="instagramDialog" …>…</dialog>` que está antes de los botones flotantes. `js/main.js` está preparado para que no pase nada si ya no existen ni el diálogo ni los botones `data-open-instagram`.
4. Actualiza también la sección «Contacto» de este README.

### Teléfono, WhatsApp y correo

- **WhatsApp:** busca y reemplaza `50670566511` (aparece en todos los enlaces `https://wa.me/…`, en las tarjetas de vehículos y en el mensaje precargado) y el texto visible `+506 7056 6511`. Revisa también `"telephone"` en el JSON-LD.
- **Correo:** busca y reemplaza `crturist.carrent@gmail.com` en los enlaces `mailto:`, en la tarjeta de contacto (está dividido en `.contacto__email-user` y `.contacto__email-domain` para poder partirse antes de `@gmail.com`), en el pie de página (`.footer__mail-user` / `.footer__mail-domain`) y en `"email"` del JSON-LD.

### Vehículos, destinos y textos

- **Vehículos:** cada tarjeta es un `<article class="car-card" data-category="suv|sedan|4x4">` dentro de `#fleetGrid`. Si cambias la cantidad de vehículos, actualiza también los números de los filtros (`.chip__count`), el texto inicial `#fleetCount` («Mostrando 6 de 6 vehículos»), los contadores `data-count` de la sección Compañía y el enlace `wa.me` con su mensaje precargado.
- **Destinos:** son los cuatro `<article class="destino-card">` dentro de `#destinos`.
- **Fotografías:** están en `assets/img/` con nombres descriptivos. Si las reemplazas, conserva las proporciones y actualiza `width`, `height`, `srcset` (hero) y los textos `alt` si cambia la imagen.
- **Privacidad de los datos:** el sitio no tiene formularios ni almacena información; todo contacto ocurre por WhatsApp, correo o Instagram.

### Dominio propio (opcional)

Si algún día se publica con un dominio distinto de GitHub Pages, actualiza la URL base en `index.html` (`<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` y `"url"`/`"image"` del JSON-LD) y en este README.

## Créditos fotográficos y licencias

Las fotografías se descargaron de bancos con licencias libres, se recortaron y se optimizaron en formato JPEG (redimensionadas y sin metadatos) para reducir el peso. Los archivos finales están en `assets/img/`.

### Destinos y paisajes — WordPress Photo Directory (CC0)

Licencia [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/deed.es) (dominio público; no requiere atribución, pero se acredita a sus autores).

| Archivo(s) en `assets/img/` | Fotografía | Autor/a | Fuente |
|---|---|---|---|
| `hero-arenal.jpg`, `hero-arenal-sm.jpg`, `og-image.jpg` | Volcán Arenal desde el lago | lrodriguez20765 | <https://wordpress.org/photos/photo/35369e238d/> |
| `destino-volcanes.jpg` | Volcán Arenal entre selva y nubes | sserrano2005 | <https://wordpress.org/photos/photo/2906b091c2/> |
| `destino-rios.jpg` | Cascada de Río Celeste | stephaniefallasm | <https://wordpress.org/photos/photo/7996a71621/> |
| `destino-playas.jpg` | Playa del Caribe con palmeras | Francisco Mora Hernández | <https://wordpress.org/photos/photo/8986ae8b9d/> |
| `destino-lagos.jpg` | Laguna Botos | Melissa Solis | <https://wordpress.org/photos/photo/116a532019/> |
| `sobre-volcan.jpg` | Volcán Arenal desde el campo (collage) | Sebastián Castillo Murillo | <https://wordpress.org/photos/photo/8466af62c5/> |
| `sobre-olas.jpg` | Playa del Pacífico (collage) | Sebastián Castillo Murillo | <https://wordpress.org/photos/photo/7066af7fae/> |
| `contacto-atardecer.jpg` | Atardecer en Esterillos | Harlyn Luna Brenes | <https://wordpress.org/photos/photo/626af3dce8/> |

### Vehículos — Wikimedia Commons (CC BY-SA 4.0)

Licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Los archivos fueron **recortados y optimizados**; esas versiones modificadas se comparten bajo la misma licencia CC BY-SA 4.0. Las fotografías son ilustrativas del modelo y no representan necesariamente las unidades disponibles.

| Archivo en `assets/img/` | Modelo | Autor | Fuente |
|---|---|---|---|
| `car-toyota-rav4.jpg` | Toyota RAV4 | Mr.choppers | <https://commons.wikimedia.org/wiki/File:2024_Toyota_RAV4_Prime_XSE_Premium_in_Silver_Sky_with_Midnight_Black_roof,_front_left.jpg> |
| `car-hyundai-tucson.jpg` | Hyundai Tucson | Alexander Migl | <https://commons.wikimedia.org/wiki/File:Hyundai_Tucson_(NX4)_1X7A0424.jpg> |
| `car-nissan-versa.jpg` | Nissan Versa | Kevauto | <https://commons.wikimedia.org/wiki/File:2020_Nissan_Versa_SV_1.6L,_front_2.29.20.jpg> |
| `car-toyota-corolla.jpg` | Toyota Corolla | Alexander Migl | <https://commons.wikimedia.org/wiki/File:Toyota_Corolla_Hybrid_(E210)_IMG_4338.jpg> |
| `car-suzuki-vitara.jpg` | Suzuki Vitara | EurovisionNim | <https://commons.wikimedia.org/wiki/File:2018_Suzuki_Vitara_(LY)_S_Turbo_wagon_(2018-11-02)_01.jpg> |
| `car-mitsubishi-montero-sport.jpg` | Mitsubishi Montero Sport | Alexander Migl | <https://commons.wikimedia.org/wiki/File:Mitsubishi_Pajero_Sport_(3rd_generation)_1X7A0409.jpg> |

La misma información, con enlaces directos, está disponible en el pie de página del sitio dentro de **«Créditos fotográficos y licencias»**.

### Tipografías e iconos

- **Fraunces** (Undercase Type) — [SIL Open Font License 1.1](https://openfontlicense.org/).
- **Plus Jakarta Sans** (Tokotype) — [SIL Open Font License 1.1](https://openfontlicense.org/).
- **Iconos SVG e ilustraciones**: elaborados para este proyecto. El logotipo de WhatsApp pertenece a Meta Platforms, Inc. y se usa únicamente para identificar el canal de contacto.

## Publicación en GitHub Pages

El sitio ya está publicado desde la rama `main`, carpeta raíz (`/`), en <https://escudero06misael-lab.github.io/crturist-alquiler/>.

Para publicar cambios:

```bash
git add -A
git commit -m "Descripción del cambio"
git push origin main
```

GitHub Pages vuelve a desplegar automáticamente en uno o dos minutos.

Si tuvieras que activarlo desde cero: **Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/ (root)` → Save**.

**Solo lectura para visitantes:** al ser un repositorio público, cualquier persona puede verlo y clonarlo, pero solo el propietario (y quienes él autorice) puede hacer `push`. Los demás solo pueden abrir *issues* o enviar un *pull request* desde un *fork*. Si quieres protección adicional contra borrados o `push` forzados, activa una regla en **Settings → Branches → Add branch protection rule** para `main`.

## Licencia y derechos de autor

**Todos los derechos reservados.** Este repositorio es público para que el sitio sea accesible, no para que su código se reutilice libremente. Consulta [LICENSE](LICENSE): no se permite copiar, modificar ni redistribuir el código o la marca sin autorización escrita del titular. Las fotografías de terceros conservan sus licencias originales (CC0 y CC BY-SA 4.0) descritas arriba, y las tipografías su licencia SIL OFL 1.1.

---

## Contacto

- **WhatsApp:** [+506 7056 6511](https://wa.me/50670566511)
- **Correo:** [crturist.carrent@gmail.com](mailto:crturist.carrent@gmail.com)
- **Instagram:** próximamente

Hecho con cariño en Costa Rica. *¡Pura Vida!*
