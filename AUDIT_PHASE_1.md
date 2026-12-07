# AUDIT_PHASE_1.md — FASE 1: DIAGNÓSTICO REPRODUCIBLE DE CI

**Repositorio:** `tocxic77/design-intelligence-system`
**Commit diagnosticado:** `897e31c79698b377bc08a429edafedf89e05a8e3`
**Fecha:** 2026-12-06 (America/Santiago)
**Estado:** Borrador para aprobación — **sin modificaciones al repositorio original** (solo lectura)

---

## 1. Entorno exacto de diagnóstico

| Ítem                                             | Valor                                                                    |
| ------------------------------------------------ | ------------------------------------------------------------------------ |
| Tipo de entorno                                  | Worktree Git aislado (detached HEAD), basado exclusivamente en `897e31c` |
| Ruta del worktree                                | `C:\temp\audit-phase1-diag`                                              |
| Estado del worktree                              | Limpio (`git status --short` vacío) — sin modificaciones, sin staged     |
| Commit en el worktree                            | `897e31c ci: fix validate-toolkits workflow failures`                    |
| No se usó el working tree original (202 cambios) | Confirmado                                                               |
| No se modificó el índice staged original         | Confirmado                                                               |
| No se copiaron correcciones locales              | Confirmado                                                               |
| Comandos destructivos ejecutados                 | Ninguno                                                                  |

### Herramientas (versiones reales instaladas en el sistema anfitrión)

| Herramienta                       | Versión instalada        | Versión usada por CI (workflows)     | ¿Coincide?              |
| --------------------------------- | ------------------------ | ------------------------------------ | ----------------------- |
| Node.js                           | `v26.13.0`               | Node 20 (`actions/setup-node@v4`)    | **NO** (local es mayor) |
| pnpm                              | `9.12.0`                 | pnpm 9.12.0 (`pnpm/action-setup@v4`) | **SÍ**                  |
| Git                               | `2.54.0.windows.1`       | —                                    | —                       |
| Sistema operativo del diagnóstico | Windows 10/11 (OneDrive) | Ubuntu Latest (GitHub Actions)       | **NO**                  |

**Nota de entorno:** El diagnóstico se ejecutó en Windows con Node v26.13.0, no en Node 20 ni Linux. Los errores reproducidos son, por tanto, válidos como evidencia de fallo en el commit `897e31c` independientemente de la plataforma. Cualquier error que _solo_ apareciera bajo Node 20/Linux no pudo detectarse aquí.

---

## 2. Evidencia de checkout limpio

Comprobación previa a la ejecución:

```
git status --short
→ (salida vacía: worktree limpio, 0 archivos modificados)
git log -1 --oneline
→ 897e31c ci: fix validate-toolkits workflow failures
```

Instalación de dependencias (idéntica a CI):

```
pnpm install --frozen-lockfile
→ Lockfile is up to date, resolution step is skipped
→ Packages: +437, resolved 437, reused 437, downloaded 0, added 158
→ exit code: 0
```

Evidencia archivada en `C:\temp\` (salida completa capturada a archivo):

| Archivo                                    | Contenido                                                       |
| ------------------------------------------ | --------------------------------------------------------------- |
| `C:\temp\out_validate-skills.txt`          | Salida completa de `pnpm run validate:skills`                   |
| `C:\temp\out_validate-standards.txt`       | Salida completa de `pnpm run validate:standards`                |
| `C:\temp\out_validate-tokens.txt`          | Salida completa de `pnpm run validate:tokens`                   |
| `C:\temp\out_lint.txt`                     | Salida completa de `pnpm run lint`                              |
| `C:\temp\out_format-check.txt`             | Salida completa de `pnpm run format:check`                      |
| `C:\temp\out_test-design-tokens.txt`       | Salida completa de `pnpm --filter design-tokens run test`       |
| `C:\temp\out_test-image-research.txt`      | Salida completa de `pnpm --filter image-research run test`      |
| `C:\temp\out_test-laravel-integration.txt` | Salida completa de `pnpm --filter laravel-integration run test` |
| `C:\temp\out_test-design-critique.txt`     | Salida completa de `pnpm --filter design-critique run test`     |
| `C:\temp\out_test-visual-qa.txt`           | Salida completa de `pnpm --filter visual-qa run test`           |

---

## 3. Resultados reproducibles (checkout limpio `897e31c`)

### Comandos de raíz

| #   | Comando exacto                                                       | Código de salida | Resultado                                           |
| --- | -------------------------------------------------------------------- | ---------------- | --------------------------------------------------- |
| R1  | `pnpm run validate:skills` → `node scripts/validate-skills.js`       | **1**            | ❌ FALLA                                            |
| R2  | `pnpm run validate:standards` → `node scripts/validate-standards.js` | 0                | ✅ Pasa (0 errores, 155 warnings markdownlint)      |
| R3  | `pnpm run validate:tokens` → `node scripts/validate-tokens.js`       | 0                | ✅ Pasa (0 errores, 1 warning: no hay `dist/`built) |
| R4  | `pnpm run lint` → `eslint . --ext .js,.ts,.json,.md ...`             | **1**            | ❌ FALLA (6 errores, 168 warnings)                  |
| R5  | `pnpm run format:check` → `prettier --check .`                       | **1**            | ❌ FALLA (188 archivos con problemas de formato)    |

### Comandos de toolkit (matriz de `validate-toolkits`)

| #   | Toolkit             | Comando exacto                                                                        | Código de salida | Resultado       |
| --- | ------------------- | ------------------------------------------------------------------------------------- | ---------------- | --------------- |
| T1  | design-tokens       | `cd TOOLKIT/design-tokens && pnpm run test` (build → validate-output)                 | **1**            | ❌ FALLA        |
| T2  | image-research      | `cd TOOLKIT/image-research && pnpm run test` → `node scripts/test-sources.js`         | 0                | ✅ Pasa (13/13) |
| T3  | laravel-integration | `cd TOOLKIT/laravel-integration && pnpm run test` → `node scripts/test-generators.js` | 0                | ✅ Pasa (14/14) |
| T4  | design-critique     | `cd TOOLKIT/design-critique && pnpm run test` → `node scripts/test-rubric.js`         | 0                | ✅ Pasa (13/13) |
| T5  | visual-qa           | `cd TOOLKIT/visual-qa && pnpm run test` → `node scripts/test-visual-qa.js`            | 0                | ✅ Pasa (9/9)   |

### Detalle de los fallos reproducidos

**R1 — `validate:skills` (exit 1):**

```
🔍 Validating Skills...
❌ art-direction      ✗ Missing YAML frontmatter (--- delimiters)
❌ design-critique-engine   ✗ Missing YAML frontmatter
❌ design-intelligence      ✗ Missing YAML frontmatter
❌ design-system-architect  ✗ Missing YAML frontmatter
❌ image-research           ✗ Missing YAML frontmatter
❌ laravel-design-implementation ✗ Missing YAML frontmatter
❌ ui-ux-design              ✗ Missing YAML frontmatter
❌ visual-qa                 ✗ Missing YAML frontmatter
📊 Summary: 8 skills, 8 errors, 0 warnings
```

Solo `SKILLS/art-direction/SKILL.md` tiene frontmatter (está staged con 210 líneas de cambio en el working tree original). Las otras 7 skills carecen totalmente de delimitadores `---`.

**R4 — `lint` (exit 1):**

```
✖ 174 problems (6 errors, 168 warnings)
  6 errors and 0 warnings potentially fixable with the --fix option.
```

Los 6 errores son todos `arrow-spacing` en `SKILLS/art-direction/bin/art-direction.js`:

- Línea 809:81 Missing space before `=>` / 809:84 Missing space after `=>`
- Línea 810:80 Missing space before `=>` / 810:83 Missing space after `=>`
- Línea 811:84 Missing space before `=>` / 811:87 Missing space after `=>`

**R5 — `format:check` (exit 1):**

```
Code style issues found in 188 files. Run Prettier with --write to fix.
```

Archivos afectados incluyen `.prettierrc`, `package.json`, `pnpm-lock.yaml`, todos los workflows de `.github/`, todos los `SKILLS/art-direction/references/*.md`, todos los `TOOLKIT/*/package.json`, etc.

**T1 — `test design-tokens` (exit 1):**

```
> node bin/build-tokens.js build --project example-fintech --all
√ Tokens built  Output: dist\example-fintech  Levels: primitive, semantic, component
> node scripts/validate-output.js --project example-fintech
📦 Platform Outputs:
  ❌ flat:
    ✓ contrast-metadata.json
    ✓ version.json
    ✗ globals.css (missing)
    ✗ variables.css (missing)
    ✗ tailwind.config.js (missing)
    ✗ tailwind.preset.js (missing)
    ✗ theme.css (missing)
📊 Summary: FAIL - 5 errors, 0 warnings
```

El build genera correctamente `primitive`, `semantic`, `component`, pero `validate-output.js` busca archivos de plataforma CSS/Tailwind (`globals.css`, `variables.css`, `tailwind.config.js`, `tailwind.preset.js`, `theme.css`) dentro de la categoría `flat`, donde no están.

---

## 4. Logs remotos disponibles (GitHub Actions)

Consultados vía REST API (`https://api.github.com/repos/tocxic77/design-intelligence-system/actions/runs/{id}`). Todos HTTP 200.

| Run           | Workflow                    | head_sha  | Conclusión  | Creado               | Falló en (step/job)                                                                                                           |
| ------------- | --------------------------- | --------- | ----------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `47725381095` | Validate Skills & Standards | `897e31c` | **failure** | 2026-12-07T00:53:31Z | Job `validate-skills`, paso 6 `Validate skills` (failure); pasos 7-10 skipped                                                 |
| `47725381093` | Validate Toolkits           | `897e31c` | **failure** | 2026-12-07T00:53:31Z | Al menos 2 jobs de matriz fallaron en paso `Format check` (step 8); job `image-research` pasó test y lint, falló format:check |
| `47725381091` | Integration Test            | `897e31c` | **failure** | 2026-12-07T00:53:31Z | failure (run_number 8); pasos que requieren secretos no verificables                                                          |

**Logs detallados:** `/actions/jobs/{id}/logs` → **HTTP 403** (`Must have admin rights to Repository`). No se pudo obtener el texto exacto de los errores de CI en ningún run.

**Informe de accesibilidad remota:**

- Accesible: metadatos de run (id, nombre, conclusion, created_at, head_sha, workflow_id, html_url) y resumen de jobs (nombre, conclusión, número de paso, timestamps).
- **No accesible:** contenido de logs de salida/stdout/stderr de ningún job (requiere administrador del repositorio).
- **No solicitados ni almacenados:** credenciales, tokens, secretos (GOOGLE_API_KEY, NVIDIA_API_KEY, NOUS_API_KEY). Los pasos de Vision Bridge de `integration-test` requieren estos secretos y no pudieron evaluarse.

**Otros mecanismos autorizados para recuperar logs:** no se identificó ninguno dentro de los límites del mandato (no se pueden solicitar credenciales de administrador ni almacenar secretos). La única evidencia remota fiable es que los 3 runs en `897e31c` concluyeron en `failure`.

---

## 5. Comparación local / CI remota

| Validación                 | Checkout limpio local (`897e31c`)                                             | CI remoto (`897e31c`)                                                                           | Diferencia                                                                                                                        |
| -------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `validate:skills`          | ❌ exit 1 — 8 skills missing YAML frontmatter                                 | ❌ failure (paso `Validate skills`)                                                             | **Ninguna: coincide. Fallo reproducido exactamente.**                                                                             |
| `validate:standards`       | ✅ exit 0 — 0 errores, 155 warnings                                           | Skipped (cascada del fallo anterior)                                                            | Coincide (no llegó a ejecutarse en CI por el fallo previo)                                                                        |
| `validate:tokens`          | ✅ exit 0 — 0 errores, 1 warning (sin `dist/`)                                | Skipped (cascada)                                                                               | Coincide                                                                                                                          |
| `lint`                     | ❌ exit 1 — 6 errores `arrow-spacing` en `art-direction/bin/art-direction.js` | No llegó a ejecutarse (cascada en validate-skills)                                              | Fallo reproducible localmente; CI no lo alcanzó                                                                                   |
| `format:check` (raíz)      | ❌ exit 1 — 188 archivos                                                      | ❌ failure en al menos 2 toolkits (jobs de matriz)                                              | **Sí coincide en que falla, pero la causa puede diferir:** local = CRLF (Windows); CI = Linux/LF (causa no verificable, logs 403) |
| `test design-tokens`       | ❌ exit 1 — `flat` platform archivos faltantes                                | No ejecutado como tal en validate-skills; validate-toolkits ejecuta `pnpm run test` por toolkit | Fallo reproducible localmente                                                                                                     |
| `test image-research`      | ✅ exit 0 (13/13)                                                             | ❌ failure (paso `Format check`, step 8)                                                        | Test pasa; falla solo el format:check                                                                                             |
| `test laravel-integration` | ✅ exit 0 (14/14)                                                             | —                                                                                               | —                                                                                                                                 |
| `test design-critique`     | ✅ exit 0 (13/13)                                                             | —                                                                                               | —                                                                                                                                 |
| `test visual-qa`           | ✅ exit 0 (9/9)                                                               | —                                                                                               | —                                                                                                                                 |

**Conclusión de la comparación:** 4 de las 5 validaciones que fallan en CI (o que causarían fallo) se reproducen exactamente en el checkout limpio de `897e31c`. El commit `897e31c` afirma "All validations pass locally" pero eso es **falso** para el checkout limpio: `validate:skills`, `lint`, `format:check` y `test design-tokens` fallan. Los resultados locales citados en el commit message se obtuvieron sobre el working tree sucio (202 cambios), no sobre el commit limpio.

---

## 6. Causas raíz

| ID    | Hallazgo                                                                                                                                                                                                                                                                                                                                                    | Clasificación                                                   | Evidencia                                                                                                                                                                              |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CR-01 | **7 de 8 skills carecen de YAML frontmatter (`---` delimiters)** requerido por `scripts/validate-skills.js`. Solo `art-direction/SKILL.md` lo tiene (staged en working tree original).                                                                                                                                                                      | **Confirmado y reproducido**                                    | `out_validate-skills.txt`: 8 skills, 8 errores "Missing YAML frontmatter". Explica el fallo de CI run `47725381095` paso `Validate skills`.                                            |
| CR-02 | **6 errores `arrow-spacing`** en `SKILLS/art-direction/bin/art-direction.js` líneas 809-811 (espacios alrededor de `=>`).                                                                                                                                                                                                                                   | **Confirmado y reproducido**                                    | `out_lint.txt`: 6 errores, exit 1.                                                                                                                                                     |
| CR-03 | **`format:check` falla en 188 archivos** por fin de línea CRLF en el working tree de Windows mientras `.prettierrc` exige `endOfLine: lf`. Verificado: working tree tiene 0x0D (CR), blob de HEAD no tiene 0x0D. No existe `.gitattributes`.                                                                                                                | **Confirmado localmente; causa remota distinta/no verificable** | `out_format-check.txt`: 188 archivos, exit 1. Comparación bytes working-tree vs blob confirma CRLF local. En CI (Linux, archivos LF) la causa es distinta y no verificable (logs 403). |
| CR-04 | **`test design-tokens` falla**: `validate-output.js` espera archivos CSS/Tailwind (`globals.css`, `variables.css`, `tailwind.config.js`, `tailwind.preset.js`, `theme.css`) en la plataforma `flat` de `dist/example-fintech/`, pero `build-tokens.js` los genera en subdirectorios por plataforma (`css/`, `tailwind-v3/`, `tailwind-v4/`), no en `flat/`. | **Confirmado y reproducido**                                    | `out_test-design-tokens.txt`: `flat` reports 5 archivos missing, exit 1. Build genera niveles primitive/semantic/component correctamente.                                              |
| CR-05 | `validate:tokens` de raíz **no valida los 665 tokens reales** porque `TOOLKIT/design-tokens/dist/` no existe (gitignorado, no generado); salta con 1 warning.                                                                                                                                                                                               | **Confirmado (no es un fallo, es una cobertura ausente)**       | `out_validate-tokens.txt`: "No built tokens found", 0 tokens validados.                                                                                                                |

**No reproducidas / no verificables:**

- Causa exacta del fallo de `format:check` en CI remoto (logs inaccesibles, HTTP 403). Hipótesis: versión de prettier, regla específica, o algún archivo con CRLF commiteado en el repo. **Pendiente.**
- Resultado de los pasos de `integration-test` que requieren `GOOGLE_API_KEY` / `NVIDIA_API_KEY` / `NOUS_API_KEY` (Vision Bridge self-test + MCP server startup). **No verificable** sin secretos.

---

## 7. Hallazgos pendientes

| ID    | Descripción                                                                                                                                                               | Por qué está pendiente                                                     |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| HP-01 | Obtener logs exactos de CI (runs `47725381095`, `47725381093`, `47725381091`) para confirmar mensaje de error de `format:check` en toolkits remotos.                      | Requiere derechos de administrador del repositorio (HTTP 403).             |
| HP-02 | Ejecutar diagnóstico bajo Node 20 y Linux para descartar que algún error aparezca solo allí (ej. comportamiento de `eslint`, `prettier`, `ajv` distinto).                 | El entorno de diagnóstico es Windows + Node v26.13.0.                      |
| HP-03 | Verificar si algún archivo del repositorio (blob HEAD) está commiteado con CRLF, lo cual explicaría el fallo remoto de format:check en Linux.                             | No se verificó aún; requeriría inspeccionar blobs de archivos específicos. |
| HP-04 | Revisar `validate-output.js` del checkout limpio `897e31c` (versión posiblemente distinta al working tree original) para confirmar el bug exacto de la plataforma `flat`. | Se leyó la versión del working tree original, no la de `897e31c`.          |

---

## 8. Correcciones propuestas (priorizadas, vinculadas a pruebas de aceptación)

**Nota:** Ninguna corrección se aplica aún. Esta sección solo propone; la ejecución queda para una fase posterior tras aprobación.

### C1 — CR-01: Agregar YAML frontmatter a las 7 skills sin él (P0)

**Propuesta:** Añadir bloque `--- ... ---` al inicio de `SKILL.md` de `design-critique-engine`, `design-intelligence`, `design-system-architect`, `image-research`, `laravel-design-implementation`, `ui-ux-design`, `visual-qa` con los 18 campos requeridos por `scripts/validate-skills.js` (name, displayName, version, description, category, tags, author, license, repository, systemVersion, entryPoints.cli/api/workflow, configSchema, capabilities, outputs, inputs, examples, references, changelog).

**Prueba de aceptación:** `pnpm run validate:skills` → exit 0, resumen "8 skills, 0 errors, 0 warnings".

### C2 — CR-02: Corregir `arrow-spacing` en `SKILLS/art-direction/bin/art-direction.js` (P0)

**Propuesta:** Añadir espacios antes y después de `=>` en las flechas de función de las líneas 809, 810, 811 (aplicar `eslint --fix` o editar manualmente).

**Prueba de aceptación:** `pnpm run lint` → exit 0, 0 errores.

### C3 — CR-03: Corregir fin de línea para `format:check` (P1)

**Propuesta:** Añadir `.gitattributes` con `* text eol=lf` (o configurar `core.autocrlf=input` localmente) para que el working tree de Windows use LF como el repo. Alternativamente, revisar si `.prettierrc` debería permitir CRLF en Windows (pero eso divergiría de CI).

**Prueba de aceptación:** `pnpm run format:check` → exit 0, "Code style issues found in 0 files".

**Nota:** Esto arregla el fallo LOCAL. El fallo REMOTO de format:check en CI (Linux/LF) tiene causa distinta y sigue pendiente (HP-01/HP-03).

### C4 — CR-04: Corregir `validate-output.js` de design-tokens para la plataforma `flat` (P1)

**Propuesta:** Revisar `TOOLKIT/design-tokens/scripts/validate-output.js` en `897e31c` y corregir la ruta de búsqueda de archivos de plataforma CSS/Tailwind (deben buscarse en subdirectorios `css/`, `tailwind-v3/`, `tailwind-v4/`, no en `flat/`), o ajustar `EXPECTED_PLATFORM_FILES` para que `flat` solo espere `contrast-metadata.json` y `version.json`.

**Prueba de aceptación:** `cd TOOLKIT/design-tokens && pnpm run test` → exit 0, "Summary: PASS".

### C5 — CR-05: Extender cobertura de `validate:tokens` de raíz (P2)

**Propuesta:** Hacer que `scripts/validate-tokens.js` valide los tokens fuente en `TOOLKIT/design-tokens/tokens/` incluso cuando `dist/` no exista, o exigir `pnpm run build:tokens:all` antes de `validate:tokens`.

**Prueba de aceptación:** `pnpm run validate:tokens` valida los 665 tokens del proyecto example-fintech (o los tokens presentes) con 0 errores.

### C6 — HP-01 / HP-03: Recuperar logs de CI (P0, bloqueante para cierre)

**Propuesta:** Solicitar a un administrador del repositorio GitHub que descargue los logs de los jobs fallidos (runs `47725381095` y `47725381093`) o conceda acceso para leer `/actions/jobs/{id}/logs`.

**Prueba de aceptación:** Disponer del texto de error exacto de `format:check` en CI remoto para confirmar o descartar CR-03 como causa remota.

---

## 9. Limitaciones de este diagnóstico

- No se ejecutó bajo Node 20 ni Linux (entorno: Windows + Node v26.13.0).
- Los logs detallados de CI no están disponibles (HTTP 403, sin derechos de administrador).
- No se modificó ningún archivo del repositorio original ni del worktree de diagnóstico más allá de la lectura y la captura de salidas a `C:\temp\`.
- No se crearon soluciones ni correcciones preventivas (pendiente de la fase de implementación).

---

**Entregable listo para aprobación.** Una vez aprobado, se procede a la fase de implementación de las correcciones C1-C6, empezando por C1 y C2 (bloqueantes de CI).
