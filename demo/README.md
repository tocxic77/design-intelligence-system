# Fase C — Entrega Visual para Revisión Humana

Interfaces HTML reales ejecutadas en navegador (Chromium vía Playwright), no mockups.
Capturas generadas desde un servidor HTTP local, con manifiesto de evidencia verificable.

---

## Cómo ejecutar

```bash
# From repository root
cd <repo-root>
node scripts/serve-demo.js 7350
```

> **Note:** Replace `<repo-root>` with the actual path to your cloned repository.

Abrir en el navegador:

| Proyecto          | URL local                                        |
| ----------------- | ------------------------------------------------ |
| AgroCorp          | http://127.0.0.1:7350/demo/agro-corporate/       |
| DevFlow           | http://127.0.0.1:7350/demo/saas-platform/        |
| Meridian Strategy | http://127.0.0.1:7350/demo/editorial-consulting/ |

Detener con `Ctrl+C`.

### Regenerar capturas

```powershell
# Requiere el servidor corriendo en el puerto 7350
node demo/scripts/capture-with-evidence.js agro-corporate
node demo/scripts/capture-with-evidence.js saas-platform
node demo/scripts/capture-with-evidence.js editorial-consulting
```

### Verificaciones

```powershell
node scripts/find-overflow.js            # detección de overflow horizontal
```

---

## Archivos por proyecto

Cada proyecto vive en `demo/<proyecto>/` y es autocontenido:

```
demo/<proyecto>/
├── index.html               # Interfaz completa (1 archivo, CSS embebido)
├── images/                  # Imágenes reales con licencia
└── screenshots/             # Capturas PNG (generadas, no versionadas)
```

### Tokens

`tokens.resolved.css` se genera desde `TOOLKIT/design-tokens/dist/<proyecto>/tokens/`
resolviendo todas las referencias `{...}` de los 3 niveles (primitive → semantic → component):

```powershell
node scripts/resolve-tokens.js agro-corporate
node scripts/resolve-tokens.js saas-platform
node scripts/resolve-tokens.js editorial-consulting
```

> **Nota:** Los archivos `tokens.resolved.css`, `tokens.resolved.json` y `screenshots/manifest.json` son artefactos generados y no se versionan. Se crean al ejecutar los scripts de generación y captura.

---

## Capturas

Ancho verificado por cabecera PNG (IHDR) en todos los archivos.

### AgroCorp — `demo/agro-corporate/screenshots/`

| Archivo                                        | Dimensiones              |
| ---------------------------------------------- | ------------------------ |
| `homepage-1440w.png`                           | 1440 × 3344              |
| `homepage-390w.png`                            | 390 × 6033               |
| `hero-1440w.png` / `hero-390w.png`             | 1440 × 900 / 390 × 844   |
| `features-1440w.png` / `features-390w.png`     | 1440 × 1042 / 390 × 2667 |
| `case-study-1440w.png` / `case-study-390w.png` | 1440 × 651 / 390 × 1081  |
| `cta-1440w.png` / `cta-390w.png`               | 1440 × 327 / 390 × 351   |
| `footer-1440w.png` / `footer-390w.png`         | 1440 × 362 / 390 × 1028  |

### DevFlow — `demo/saas-platform/screenshots/`

| Archivo                                            | Dimensiones             |
| -------------------------------------------------- | ----------------------- |
| `homepage-1440w.png`                               | 1440 × 3912             |
| `homepage-390w.png`                                | 390 × 6493              |
| `hero-1440w.png` / `hero-390w.png`                 | 1440 × 665 / 390 × 999  |
| `platform-1440w.png` / `platform-390w.png`         | 1440 × 746 / 390 × 1587 |
| `architecture-1440w.png` / `architecture-390w.png` | 1440 × 614 / 390 × 673  |
| `pricing-1440w.png` / `pricing-390w.png`           | 1440 × 665 / 390 × 1334 |
| `cta-1440w.png` / `cta-390w.png`                   | 1440 × 317 / 390 × 293  |
| `footer-1440w.png` / `footer-390w.png`             | 1440 × 296 / 390 × 516  |

### Meridian Strategy — `demo/editorial-consulting/screenshots/`

| Archivo                                        | Dimensiones              |
| ---------------------------------------------- | ------------------------ |
| `homepage-1440w.png`                           | 1440 × 5078              |
| `homepage-390w.png`                            | 390 × 6060               |
| `masthead-1440w.png` / `masthead-390w.png`     | 1440 × 56 / 390 × 56     |
| `thinking-1440w.png` / `thinking-390w.png`     | 1440 × 1064 / 390 × 1155 |
| `work-1440w.png` / `work-390w.png`             | 1440 × 1011 / 390 × 1146 |
| `frameworks-1440w.png` / `frameworks-390w.png` | 1440 × 459 / 390 × 802   |
| `firm-1440w.png` / `firm-390w.png`             | 1440 × 918 / 390 × 1086  |
| `newsletter-1440w.png` / `newsletter-390w.png` | 1440 × 244 / 390 × 322   |
| `colophon-1440w.png` / `colophon-390w.png`     | 1440 × 319 / 390 × 539   |

---

## Imágenes

| Proyecto | Archivo              | Fuente   | Licencia         |
| -------- | -------------------- | -------- | ---------------- |
| AgroCorp | `hero-soil.jpg`      | Unsplash | Unsplash License |
| AgroCorp | `aerial-field.jpg`   | Unsplash | Unsplash License |
| AgroCorp | `machinery.jpg`      | Pexels   | Pexels License   |
| AgroCorp | `seedling.jpg`       | Unsplash | Unsplash License |
| AgroCorp | `soil-texture.jpg`   | Unsplash | Unsplash License |
| DevFlow  | `dashboard.jpg`      | Unsplash | Unsplash License |
| Meridian | `hero-editorial.jpg` | Unsplash | Unsplash License |
| Meridian | `library.jpg`        | Unsplash | Unsplash License |
| Meridian | `consulting.jpg`     | Unsplash | Unsplash License |

Todas son de las fuentes gratuitas aprobadas (Unsplash / Pexels). Sin servicios pagos.

---

## Correcciones aplicadas al sistema

Dos bugs reales encontrados durante la ejecución visual, corregidos en
`TOOLKIT/design-tokens/src/build.js`:

1. **Tipografía ignorada por proyecto.** `tokens.dtcg.json` declara
   `typography: { heading, body, mono }`, pero el generador leía
   `headingFont/bodyFont/monoFont`, aplicando siempre los defaults (`Geist`/`Inter`).
   Ahora se normalizan ambas convenciones de clave.
2. **Menús sin colapsar en móvil.** Los tres sitios desbordaban horizontalmente a
   390 px (`scrollWidth` 599/789/669). Añadidas reglas `@media` que colapsan la
   navegación; ahora `scrollWidth === 390` en los tres.

Ningún estándar o skill fue modificado.

---

## Limitaciones conocidas

- **"Editorial New"** es una fuente comercial (Type Network). Meridian usa
  `Playfair Display` como sustituto libre equivalente, con la cadena
  `'Editorial New', 'Playfair Display', Georgia, serif` para que use la licencia
  si está disponible.
- Tailwind se carga por CDN (`cdn.tailwindcss.com`) para servir los demos sin
  build. Los archivos `tailwind-v3/tailwind.config.js` y `tailwind-v4/theme.css`
  ya generados siguen disponibles para un build de producción.
- Los sitios son una sola página (`index.html`) con navegación por anclas; no hay
  ruteo ni backend. Los formularios son inertes.
- `homepage-*.png` son capturas de página completa; la altura refleja el largo real
  del documento.
