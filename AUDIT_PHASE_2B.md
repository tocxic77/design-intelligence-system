# AUDIT_PHASE_2B.md — FASE 2B: DIAGNÓSTICO DE CR-03 Y CR-04 (sin correcciones aplicadas)

**Repositorio:** `tocxic77/design-intelligence-system`
**Commit base:** `897e31c79698b377bc08a429edafedf89e05a8e3`
**Fecha:** 2026-12-06 (America/Santiago)
**Estado:** Informe de diagnóstico — **sin modificaciones aplicadas al repositorio ni al worktree**

---

## 1. Preparación del entorno

| Paso | Acción                                             | Resultado                                                                                                                           |
| ---- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Crear worktree aislado desde `897e31c`             | `C:\temp\audit-phase2b` (detached HEAD)                                                                                             |
| 2    | Verificar limpieza antes de correcciones           | `git status --short` vacío — worktree limpio                                                                                        |
| 3    | Incorporar las 2 correcciones aprobadas de Fase 2A | `SKILLS/art-direction/SKILL.md` (+`workflow`, +`changelog`); `SKILLS/art-direction/bin/art-direction.js` (6 `arrow-spacing`)        |
| 4    | Verificar que solo esos 2 archivos cambiaron       | `git diff --stat HEAD`: 2 files, 9 insertions, 4 deletions                                                                          |
| 5    | Confirmar repositorio original intacto             | No se tocó el working tree original ni sus 202 cambios existentes                                                                   |
| 6    | Instalar dependencias                              | `pnpm install --frozen-lockfile` exit 0                                                                                             |
| 7    | Confirmar validaciones Fase 2A pasan               | `lint` exit 0 (0 errores); `validate:skills` falla por CRLF materializado en Windows (naturaleza CR-01 rectificada en verificación) |

**Hashes de cambios Fase 2A incorporados:**

- `SKILLS/art-direction/SKILL.md`: +7 líneas (workflow entry point + changelog block)
- `SKILLS/art-direction/bin/art-direction.js`: 3 líneas modificadas (espacios alrededor de `=>`)

**Limitación de entorno:** Windows, Node.js v26.13.0, pnpm 9.12.0. **No hay Docker, ni WSL2, ni Node 20 disponibles.** No se pudo reproducir el entorno de GitHub Actions (Linux, Node 20). Toda afirmación sobre comportamiento en CI es hipótesis no demostrada.

---

## 2. CR-03 — Prettier y finales de línea

### 2.1 Evidencia reproducible

**`format:check` falla con 188 archivos:**

```
$ pnpm run format:check
> prettier --check .

[warn] TOOLKIT/laravel-integration/templates/assets/vite.config.js
[warn] TOOLKIT/laravel-integration/templates/css/variables.css
...
Code style issues found in 188 files. Run Prettier with --write to fix.
EXIT: 1
```

### 2.2 Configuración encontrada

| Archivo                              | Línea | Contenido relevante                                                    |
| ------------------------------------ | ----- | ---------------------------------------------------------------------- |
| `.prettierrc`                        | 9     | `"endOfLine": "lf"`                                                    |
| `package.json`                       | 49    | `"format:check": "prettier --check ."` (root, **todos** los archivos)  |
| `TOOLKIT/design-tokens/package.json` | 19    | `"format:check": "prettier --check src bin scripts"` (toolkit-scopado) |

**No existe:**

- `.prettierignore`
- `.gitattributes`
- `prettier.config.*` alternativo

### 2.3 Comparación de finales de línea

| Capa                   | Archivo ejemplo                             | EOL      | BOM |
| ---------------------- | ------------------------------------------- | -------- | --- |
| Blob Git (HEAD)        | `SKILLS/art-direction/bin/art-direction.js` | **LF**   | No  |
| Working tree (Windows) | `SKILLS/art-direction/bin/art-direction.js` | **CRLF** | No  |
| Working tree (Windows) | `package.json`                              | **CRLF** | No  |

Verificación byte a byte confirmada: el working tree materializa CRLF (comportamiento normal de `core.autocrlf=true` en Windows); el blob almacena LF. No hay BOM en ningún archivo.

### 2.4 Causa raíz demostrada

`prettier --check .` ejecuta Prettier sobre **todos** los archivos del repo con `endOfLine: lf` forzado. En el working tree de Windows, los archivos se materializan con CRLF, por lo que Prettier reporta 188 archivos con problemas de estilo (finales de línea no LF).

### 2.5 Aspectos hipotéticos (no demostrables en este entorno)

| Hipótesis                                                           | Estado       | Razón                                 |
| ------------------------------------------------------------------- | ------------ | ------------------------------------- |
| En CI Linux (Node 20), Git checkout extraería LF y Prettier pasaría | ⚠️ Hipótesis | No hay Linux/Node 20 para verificarlo |
| En CI Linux, `format:check` pasaría sin cambios                     | ⚠️ Hipótesis | Idem                                  |
| El fallo remoto de CI en `format:check` se debe a CRLF              | ⚠️ Hipótesis | Logs de CI inaccesibles (HTTP 403)    |

### 2.6 Alternativas de corrección (para autorización posterior)

| Alternativa                                                         | Ventajas                                            | Riesgos                                                                                     |
| ------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Agregar `.gitattributes` con `* text eol=lf`                        | Fuerza LF en checkout en todos los SO; estándar Git | Cambia comportamiento de checkout; puede afectar otros archivos; no verificado en CI Linux  |
| Cambiar `endOfLine` a `"native"` en `.prettierrc`                   | Prettier aceptaría CRLF en Windows                  | Cambia estándar de estilo; en CI Linux seguiría esperando LF; inconsistencia entre entornos |
| Agregar `.prettierignore` para excluir archivos generados/templates | Reduce alcance de `format:check`                    | No resuelve el problema de fondo; puede ocultar archivos que sí deberían formatearse        |
| Ejecutar `prettier --write` solo en archivos afectados              | Corrige los 188 archivos                            | Modificación masiva no autorizada; fuera de alcance CR-03 diagnóstico                       |

### 2.7 Pruebas de aceptación propuestas

1. Ejecutar `pnpm run format:check` en entorno equivalente a CI (Linux, Node 20, pnpm 9.12.0) → debe salir exit 0.
2. Verificar que los blobs Git almacenan LF (ya confirmado).
3. Confirmar que ningún archivo del repositorio tiene CRLF en su blob.

---

## 3. CR-04 — Design Tokens (plataforma `flat`)

### 3.1 Evidencia reproducible

**`test:all` falla en `@design-intelligence/design-tokens`:**

```
> node bin/build-tokens.js build --project example-fintech --all && node scripts/validate-output.js --project example-fintech

Generando metadata de contraste para example-fintech...
  PASS: 17, FAIL: 7
Output: dist\example-fintech

🔍 Validating Design Token Outputs...

Project: example-fintech
Output Dir: dist\example-fintech

📦 Platform Outputs:
  ❌ flat:
    ✓ contrast-metadata.json
    ✓ version.json
    ✗ globals.css (missing)
    ✗ variables.css (missing)
    ✗ tailwind.config.js (missing)
    ✗ tailwind.preset.js (missing)
    ✗ theme.css (missing)

🔧 Token Levels:
  ✅ primitive: 8 files
  ✅ semantic: 9 files
  ✅ component: 17 files

📊 Summary: FAIL - 5 errors, 0 warnings
```

**`dist/` contiene solo directorios de `node_modules`** — no hay salida de build generada en `dist/example-fintech/` más allá de lo que `writeVersionFile` y `buildTokenLevel` crean.

### 3.2 Archivos y líneas involucrados

#### `TOOLKIT/design-tokens/bin/build-tokens.js`

- Línea 29-46: comando `build` → llama a `buildAllTokens({project, outputDir, level})`
- **No invoca `generateAdapters`** en ninguna ruta del flujo `build`

#### `TOOLKIT/design-tokens/src/build.js`

- Líneas 14-38: `buildAllTokens` — llama solo a `buildTokenLevel` (por nivel) + `writeVersionFile`
- Línea 35: `await writeVersionFile(project, outputDir, builtLevels)`
- **No hay llamada a `generateAdapters`** ni a ningún generador de plataformas

#### `TOOLKIT/design-tokens/src/build.js` (líneas 1506-1515)

```javascript
async function writeVersionFile(project, outputDir, builtLevels) {
  const version = {
    project,
    version: '1.0.0',
    builtAt: new Date().toISOString(),
    levels: builtLevels,
    platforms: [], // ← siempre vacío
  };
  await fs.writeJson(path.join(outputDir, project, 'version.json'), version, { spaces: 2 });
}
```

`platforms: []` confirma que ninguna plataforma se construye durante `build`.

#### `TOOLKIT/design-tokens/src/adapters.js`

- Línea 13-50: `generateAdapters({project, platforms, outputDir})`
- Líneas 24-47: plataformas soportadas: `css`, `tailwind-v3`, `tailwind-v4`, `js`, `json`, `scss`
- **No existe case para plataforma `flat`**
- Línea 25: `const platformDir = path.join(distDir, platform)` — escribe en subdirectorio `distDir/platform/`, **no en raíz**

#### `TOOLKIT/design-tokens/scripts/validate-output.js`

- Líneas 18-26: `EXPECTED_FILES` para plataforma `flat`:
  ```
  globals.css, variables.css, tailwind.config.js, tailwind.preset.js, theme.css,
  contrast-metadata.json, version.json
  ```
- Líneas 57-70: busca estos archivos en `projectOutputDir` raíz (`dist/example-fintech/`)
- Línea 62: `platformResults.missing.push(expectedFile)` — los 5 archivos CSS/Tailwind faltan

#### `TOOLKIT/design-tokens/package.json`

- Línea 14: `"test": "node bin/build-tokens.js build --project example-fintech --all && node scripts/validate-output.js --project example-fintech"`
- **Secuencia:** `build` → `validate-output` (sin paso intermedio de adaptadores)

### 3.3 Causa raíz demostrada

El defecto CR-04 tiene **tres capas**:

1. **`build` no invoca adaptadores:** `buildAllTokens` solo ejecuta `buildTokenLevel` + `writeVersionFile`. Nunca llama a `generateAdapters`, por lo que ningún archivo de plataforma (`globals.css`, `variables.css`, etc.) se genera.

2. **No existe adaptador `flat`:** `adapters.js` soporta `css`, `tailwind-v3`, `tailwind-v4`, `js`, `json`, `scss` — no hay branch para `flat`. Incluso si `build` invocara adaptadores, no generaría salida `flat`.

3. **Desajuste de ubicación:** Los adaptadores escriben en `distDir/platform/` (subdirectorio), pero `validate-output.js` espera los archivos `flat` en `distDir/` raíz.

**Resultado:** `validate-output.js` encuentra `contrast-metadata.json` y `version.json` (creados por `writeVersionFile`), pero los 5 archivos `flat` (globals.css, variables.css, tailwind.config.js, tailwind.preset.js, theme.css) faltan → 5 errores → `test:all` falla.

### 3.4 Aspectos hipotéticos

| Hipótesis                                                  | Estado       | Razón                                                                     |
| ---------------------------------------------------------- | ------------ | ------------------------------------------------------------------------- |
| El adaptador `flat` debería generarse en `build`           | ⚠️ Hipótesis | No hay documentación ni tests que especifiquen el comportamiento esperado |
| Los archivos `flat` deberían ir en raíz o en subdirectorio | ⚠️ Hipótesis | `validate-output.js` espera raíz; adaptadores escriben subdirectorio      |
| CI Linux se comportaría diferente                          | ⚠️ Hipótesis | No hay entorno Linux/Node 20 para verificarlo                             |

### 3.5 Alternativas de corrección (para autorización posterior)

| Alternativa                                                             | Ventajas                                   | Riesgos                                                                      |
| ----------------------------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------- |
| Invocar `generateAdapters` desde `buildAllTokens` con plataforma `flat` | Completa el flujo `build → validate`       | Requiere crear adaptador `flat` que no existe; puede cambiar salida esperada |
| Crear adaptador `flat` en `adapters.js`                                 | Genera los 7 archivos esperados            | Nueva superficie de código no probada; comportamiento no especificado        |
| Cambiar `validate-output.js` para buscar en subdirectorio de plataforma | Se adapta a donde escriben los adaptadores | Cambia expectativas de validación; puede reducir rigurosidad                 |
| Agregar paso `adapters` al script `test` de `package.json`              | Ejecuta adaptadores antes de validar       | Cambia secuencia de test; no resuelve que `build` no genere plataformas      |

### 3.6 Pruebas de aceptación propuestas

1. Ejecutar `pnpm --filter design-tokens run test` en entorno equivalente a CI → debe salir exit 0.
2. Verificar que `dist/example-fintech/` contiene los 7 archivos `flat` esperados tras `build`.
3. Confirmar que `writeVersionFile` registra las plataformas construidas en `platforms` (no vacío).
4. Mantener 0 errores en `validate-output.js` sin reducir expectativas.

---

## 4. CR-03 vs CR-04: capas distintas

| CR    | Capa afectada                      | Archivos clave                                   | Naturaleza del defecto                                                                     |
| ----- | ---------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| CR-03 | Herramienta de formateo (Prettier) | `.prettierrc`, `package.json`, working tree CRLF | Validador espera LF; Windows materializa CRLF; 188 archivos fallan                         |
| CR-04 | Generador/validador de tokens      | `build.js`, `adapters.js`, `validate-output.js`  | `build` no genera plataformas `flat`; adaptador `flat` inexistente; desajuste de ubicación |

Ambos son defectos demostrados en el código, no problemas de contenido de archivos versionados (salvo CRLF materialización en CR-03, que es capa de SO, no de Git).

---

## 5. Exclusiones respetadas

- ✅ CR-05 no abordado
- ✅ No se modificó cobertura de tokens
- ✅ No se cambiaron configuraciones (`.prettierrc`, ESLint, etc.)
- ✅ No se ejecutó Prettier con `--write`
- ✅ No se agregó `.gitattributes`
- ✅ No se actualizaron dependencias
- ✅ No se cambiaron workflows de CI
- ✅ No se ejecutó `git add`, commit ni push
- ✅ No se generaron placeholders
- ✅ No se redujeron expectativas de validación

---

## 6. Confirmación: sin modificaciones aplicadas

Se confirma expresamente que **no se aplicó ninguna corrección** en esta fase. Solo se realizó diagnóstico de lectura (inspección de archivos, ejecución de validaciones en modo check, comparación de blobs vs working tree). El worktree `C:\temp\audit-phase2b` contiene únicamente las 2 correcciones de Fase 2A (ya aprobadas) y no tiene cambios adicionales pendientes.

---

## 7. Próximos pasos (pendientes de autorización posterior)

1. Presentar este informe para aprobación.
2. Tras autorización, aplicar correcciones de CR-03 y/o CR-04 en un nuevo worktree o en este mismo.
3. Ejecutar las pruebas de aceptación propuestas en entorno equivalente a CI (Linux, Node 20) — **limitación: no disponible en este entorno Windows**.
4. No proceder a CR-05 ni a ninguna otra mejora sin autorización expresa.

**Detenido al finalizar el diagnóstico.** Informe listo para revisión y aprobación antes de cualquier implementación.
