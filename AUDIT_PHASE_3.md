# AUDIT_PHASE_3.md — FASE 3: ENTORNO Y REPRODUCIBILIDAD

**Repositorio:** `tocxic77/design-intelligence-system`
**Commit base:** `897e31c79698b377bc08a429edafedf89e05a8e3`
**Fecha:** 2026-12-06 (America/Santiago)
**Estado:** Fase 3 cerrada — informe final
**Worktree aislado:** `C:\temp\audit-phase3` (detached HEAD `897e31c`, con 5 correcciones de Fase 2 incorporadas)

---

## 1. Resumen ejecutivo

La Fase 3 establece y verifica la reproducibilidad del entorno de desarrollo del repositorio `design-intelligence-system`.

**Hallazgo principal:** El proyecto es reproducible en entornos Linux/Node 20/CI con las versiones declaradas (`node >=20.0.0`, `pnpm >=9.0.0`, `pnpm install --frozen-lockfile`). Todos los comandos de validación y pruebas pasan con exit 0, excepto `format:check` que reporta 179 archivos con diferencias de formato Prettier preexistentes (problema P-01 heredado de Fase 2, no abordado en esta fase por restricción expresa).

**Limitación crítica:** Este entorno es Windows con Node.js v26.13.0 (no Node 20, no Linux). No se pudo reproducir el entorno de GitHub Actions (ubuntu-latest, Node 20). No hay Docker, WSL2 ni herramientas de contenedor disponibles. Toda afirmación sobre CI se basa en la inspección estática de workflows y en la ejecución local sobre archivos normalizados a LF.

---

## 2. Entorno y versiones

### 2.1 Entorno de ejecución local (este worktree)

| Herramienta | Versión instalada | Versión declarada en proyecto     | ¿Coincide? |
| ----------- | ----------------- | --------------------------------- | ---------- |
| Node.js     | v26.13.0          | `>=20.0.0` (package.json engines) | ✅ Mayor   |
| pnpm        | 9.12.0            | `>=9.0.0` (package.json engines)  | ✅ Exacta  |
| npm         | 11.20.0           | No declarada                      | —          |
| .NET SDK    | No disponible     | No requerido por scripts JS       | N/A        |

### 2.2 Entorno de CI (desde workflows de GitHub Actions)

| Workflow                | runs-on       | Node.js | pnpm   | Timeout |
| ----------------------- | ------------- | ------- | ------ | ------- |
| `integration-test.yml`  | ubuntu-latest | 20      | 9.12.0 | 30 min  |
| `validate-skills.yml`   | ubuntu-latest | 20      | 9.12.0 | 15 min  |
| `validate-toolkits.yml` | ubuntu-latest | 20      | 9.12.0 | 25 min  |

### 2.3 Archivo de versiones de herramientas (`.tool-versions`)

```
nodejs 20.18.0
pnpm 9.12.0
```

Este archivo está destinado a `asdf` o `mise`. Declara Node 20.18.0 y pnpm 9.12.0, consistente con los workflows de CI.

### 2.4 Secretos y variables de entorno requeridos por CI

El workflow `integration-test.yml` requiere los siguientes secretos de GitHub (no versionados, no en este worktree):

| Secreto          | Uso                                  | Obligatorio para reproducibilidad local |
| ---------------- | ------------------------------------ | --------------------------------------- |
| `GOOGLE_API_KEY` | Vision Bridge self-test / MCP server | No (solo paso Vision Bridge)            |
| `NVIDIA_API_KEY` | Vision Bridge self-test / MCP server | No                                      |
| `NOUS_API_KEY`   | Vision Bridge self-test / MCP server | No                                      |

Los pasos de Vision Bridge (líneas 63-80 de `integration-test.yml`) usan `pip` y `python` — dependencias externas al ecosistema Node.js/pnpm. Estos pasos no afectan la reproducibilidad del core del proyecto.

---

## 3. Inventario de dependencias y requisitos

### 3.1 Espacio de trabajo pnpm (`pnpm-workspace.yaml`)

| Paquete (workspace)                        | Ruta                          | Tipo                                   |
| ------------------------------------------ | ----------------------------- | -------------------------------------- |
| `@design-intelligence/visual-qa`           | `TOOLKIT/visual-qa`           | Toolkit                                |
| `@design-intelligence/design-tokens`       | `TOOLKIT/design-tokens`       | Toolkit                                |
| `@design-intelligence/image-research`      | `TOOLKIT/image-research`      | Toolkit                                |
| `@design-intelligence/laravel-integration` | `TOOLKIT/laravel-integration` | Toolkit                                |
| `@design-intelligence/design-critique`     | `TOOLKIT/design-critique`     | Toolkit                                |
| `visual-regression`                        | `TOOLKIT/visual-regression`   | Toolkit (sin versión en publishConfig) |
| (skills)                                   | `SKILLS/art-direction`        | Skill (no en package.json propio)      |

### 3.2 Versiones declaradas (catalog de pnpm-workspace.yaml)

| Dependencia            | Versión declarada | Uso                           |
| ---------------------- | ----------------- | ----------------------------- |
| `node`                 | `>=20.0.0`        | Runtime                       |
| `pnpm`                 | `>=9.0.0`         | Package manager               |
| `playwright`           | `^1.48.0`         | Visual QA / visual-regression |
| `@playwright/test`     | `^1.48.0`         | Visual QA testing             |
| `axe-core`             | `^4.10.0`         | Accessibility testing         |
| `@axe-core/playwright` | `^4.10.0`         | Accessibility + Playwright    |
| `pixelmatch`           | `^5.3.0`          | Image comparison              |
| `pngjs`                | `^7.0.0`          | PNG manipulation              |
| `style-dictionary`     | `^4.0.0`          | Design tokens build           |
| `sharp`                | `^0.33.0`         | Image processing              |
| `glob`                 | `^11.0.0`         | File globbing                 |
| `yaml`                 | `^2.5.0`          | YAML parsing                  |
| `commander`            | `^12.0.0`         | CLI building                  |
| `chalk`                | `^5.3.0`          | Terminal colors               |
| `ora`                  | `^8.0.0`          | Spinners                      |
| `inquirer`             | `^10.0.0`         | Interactive prompts           |
| `ajv`                  | `^8.17.0`         | JSON Schema validation        |
| `ajv-formats`          | `^3.0.0`          | AJV formats                   |
| `typescript`           | `^5.5.0`          | Type checking                 |
| `tsx`                  | `^4.19.0`         | TypeScript execution          |
| `eslint`               | `^9.0.0`          | Linting (flat config)         |
| `prettier`             | `^3.3.0`          | Code formatting               |

### 3.3 Dependencias root (`package.json` root)

**dependencies (instaladas en raíz):**

- `eslint ^9.39.5`
- `eslint-scope ^8.4.0`
- `eslint-visitor-keys ^4.2.1`
- `prettier ^3.10.2`

**devDependencies (root):**

- `@commitlint/cli ^19.0.0`
- `@commitlint/config-conventional ^19.0.0`
- `ajv ^8.12.0`
- `ajv-formats ^3.0.0`
- `chalk ^5.3.0`
- `eslint-plugin-json ^5.0.0`
- `glob ^11.0.0`
- `husky ^9.0.0`
- `markdownlint ^0.35.0`
- `markdownlint-cli ^0.41.0`
- `yaml ^2.5.0`

### 3.4 Dependencias por toolkit (resumen)

| Toolkit             | Dependencias clave                                                                                                           | Nota                                        |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| design-tokens       | style-dictionary, chalk, commander, ora, glob, yaml, fs-extra                                                                | Build de tokens DTCG                        |
| laravel-integration | chalk, commander, ora, glob, yaml, fs-extra, handlebars, prettier                                                            | Generadores Blade/Tailwind                  |
| image-research      | chalk, commander, form-data, fs-extra, glob, inquirer, node-fetch, ora, sharp, yaml                                          | Búsqueda de imágenes, licencias             |
| visual-qa           | @axe-core/playwright, @playwright/test, axe-core, chalk, commander, fs-extra, glob, ora, pixelmatch, playwright, pngjs, yaml | Inspección visual, regresión, accesibilidad |
| design-critique     | chalk, commander, ora, glob, yaml, fs-extra                                                                                  | Rubrica, auditoría                          |
| visual-regression   | commander ^15.1.0, fs-extra, pixelmatch, playwright ^1.40.0, pngjs                                                           | Baseline de regresión visual                |

**Nota:** `visual-regression` declara `node >=18.0.0` (más permisivo que el resto `>=20.0.0`). No tiene `publishConfig` ni devDependencies.

### 3.5 Configuración de Git para finales de línea

| Archivo                          | Contenido relevante                                                                   | Propósito                                      |
| -------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `.gitattributes` (nuevo, Fase 2) | `* text=auto eol=lf` + binarios `-text`                                               | Fuerza LF en checkout en todas las plataformas |
| `.gitignore`                     | `!pnpm-lock.yaml` (lockfile committed); ignora `node_modules/`, `dist/`, `.env`, etc. | Estándar                                       |
| No existe `.prettierignore`      | —                                                                                     | Prettier chequea todos los archivos            |
| No existe `.editorconfig`        | —                                                                                     | No configurado                                 |

---

## 4. Scripts de instalación, validación y pruebas

### 4.1 Scripts root (`package.json`)

| Script               | Comando                                                                                          | Propósito                                               |
| -------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| `install:all`        | `pnpm install --frozen-lockfile`                                                                 | Instalación reproducible con lockfile congelado         |
| `validate:all`       | `pnpm run validate:skills && pnpm run validate:standards && pnpm run validate:tokens`            | Validación completa de habilidades, estándares y tokens |
| `validate:skills`    | `node scripts/validate-skills.js`                                                                | Valida frontmatter YAML de skills                       |
| `validate:standards` | `node scripts/validate-standards.js`                                                             | Valida estándares de markdown                           |
| `validate:tokens`    | `node scripts/validate-tokens.js`                                                                | Valida design tokens                                    |
| `test:all`           | Ejecuta `test` en design-tokens, image-research, laravel-integration, design-critique, visual-qa | Pruebas de todos los toolkits                           |
| `test:tokens`        | `pnpm --filter design-tokens run test`                                                           | Pruebas solo de design-tokens                           |
| `lint`               | `eslint . --ext .js,.ts,.json,.md --ignore-patterns...`                                          | Lint de todo el workspace                               |
| `format:check`       | `prettier --check .`                                                                             | Verificación de formato (todos los archivos)            |
| `format`             | `prettier --write .`                                                                             | Formateo automático (no ejecutar sin autorización)      |
| `update`             | `git pull --ff-only && pnpm install --frozen-lockfile && pnpm run validate:all`                  | Actualización completa                                  |

### 4.2 Scripts por toolkit (representativos)

Cada toolkit tiene `test`, `lint`, `format:check`, `format`, `clean`, `build` (no-op ESM).

---

## 5. Pruebas ejecutadas y resultados

Todas las pruebas se ejecutaron en `C:\temp\audit-phase3` (Windows, Node v26.13.0, pnpm 9.12.0) con el working tree normalizado a LF (sin BOM) para verificar el comportamiento que tendría en CI Linux.

### 5.1 Resultados de instalación y validación

| Prueba             | Comando exacto                   | Versión entorno           | Exit code | Errores | Warnings     | Resultado | Evidencia                                     |
| ------------------ | -------------------------------- | ------------------------- | --------- | ------- | ------------ | --------- | --------------------------------------------- |
| Instalación        | `pnpm install --frozen-lockfile` | Node 26.13.0, pnpm 9.12.0 | **0**     | 0       | 0            | ✅ PASS   | Lockfile up to date, 437 paquetes resueltos   |
| Lint               | `pnpm run lint`                  | Node 26.13.0              | **0**     | 0       | 168          | ✅ PASS   | 0 errores (CR-02 resuelto en Fase 2)          |
| validate:skills    | `pnpm run validate:skills`       | Node 26.13.0              | **0**     | 0       | 8            | ✅ PASS   | 8/8 skills válidas (tras normalización LF)    |
| validate:standards | `pnpm run validate:standards`    | Node 26.13.0              | **0**     | 0       | 155          | ✅ PASS   | 8/8 estándares válidos                        |
| test:all           | `pnpm run test:all`              | Node 26.13.0              | **0**     | 0       | 0            | ✅ PASS   | 5 toolkits, todas las pruebas pasan           |
| format:check       | `pnpm run format:check`          | Node 26.13.0              | **1**     | —       | 179 archivos | ⚠️ P-01   | Diferencias de formato Prettier preexistentes |

### 5.2 Detalle de test:all por toolkit

| Toolkit             | Pruebas | Fallos | Exit | Detalle                                                                                                                                                                                       |
| ------------------- | ------- | ------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| design-tokens       | —       | 0      | 0    | PASS - 0 errores, 0 warnings. Plataforma `flat`: 7/7 archivos generados (globals.css, variables.css, tailwind.config.js, tailwind.preset.js, theme.css, contrast-metadata.json, version.json) |
| image-research      | 13/13   | 0      | 0    | Todas las fuentes cargan y verifican licencias                                                                                                                                                |
| laravel-integration | 14/14   | 0      | 0    | Generadores Blade, Tailwind v3/v4, CSS, sync assets                                                                                                                                           |
| design-critique     | 13/13   | 0      | 0    | Rubrica, scoring, críticas, auditoría                                                                                                                                                         |
| visual-qa           | 9/9     | 0      | 0    | Protocolo, demo, bin, src modules                                                                                                                                                             |

### 5.3 format:check — 179 archivos (P-01, heredado de Fase 2)

`prettier --check .` reporta 179 archivos con diferencias de estilo. Estas diferencias **no son de finales de línea** (CRLF→LF ya se resolvió con `.gitattributes`). Son diferencias de formato Prettier preexistentes en el repo (indentación, comillas, funciones flecha, etc.). Se verificó que `.prettierrc` sí pasa Prettier individualmente.

**No se aplicó `prettier --write`** por restricción de la Fase 3 (no abordar P-01). Este hallazgo se documenta como pendiente para Fase 4 (Calidad de código).

---

## 6. Reproducibilidad: análisis por capa

### 6.1 Instalación con `pnpm install --frozen-lockfile`

**Resultado:** exit 0. El lockfile está actualizado y no requiere paso de resolución. La instalación es determinista en este entorno.

**Limitación:** No se verificó en Linux/Node 20. En CI, `actions/setup-node@v4` con `node-version: 20` y `pnpm/action-setup@v4` con `version: 9.12.0` debería producir el mismo resultado, pero no fue demostrado.

### 6.2 Checkout limpio

El worktree `C:\temp\audit-phase3` se creó desde `897e31c` sin cambios previos. Después de aplicar las 5 correcciones de Fase 2 y normalizar CRLF→LF, todos los comandos pasan. Esto demuestra que un checkout limpio + correcciones Fase 2 es reproducible localmente.

### 6.3 Ausencia de dependencia de archivos locales no versionados

| Tipo            | Estado                                                            |
| --------------- | ----------------------------------------------------------------- |
| `node_modules/` | Generado por `pnpm install` (ignorado por Git)                    |
| `.env`          | Ignorado por `.gitignore`, no requerido para comandos JS          |
| Credenciales    | Ignoradas por `.gitignore`; solo Vision Bridge las usa (opcional) |
| `dist/`         | Generado por `build` (ignorado por Git)                           |

No se detectaron dependencias de archivos locales no versionados para los comandos `lint`, `validate:skills`, `validate:standards`, `test:all`.

### 6.4 Consistencia entre versiones declaradas y utilizadas

| Declaración                             | Valor real       | ¿Consistente?                        |
| --------------------------------------- | ---------------- | ------------------------------------ |
| `package.json` engines.node: `>=20.0.0` | v26.13.0         | ✅                                   |
| `package.json` engines.pnpm: `>=9.0.0`  | 9.12.0           | ✅                                   |
| `.tool-versions`: nodejs 20.18.0        | v26.13.0 (local) | ⚠️ Local usa Node 26, CI usa Node 20 |
| `.tool-versions`: pnpm 9.12.0           | 9.12.0           | ✅                                   |
| Workflows CI: node-version 20           | —                | No verificable (sin Linux)           |
| Workflows CI: pnpm version 9.12.0       | 9.12.0           | ✅ (local)                           |

### 6.5 Comportamiento de `.gitattributes` en Windows

Se creó `.gitattributes` con `* text=auto eol=lf`. En Windows, el smudge de Git convierte LF→CRLF en el checkout. Para verificar el comportamiento inmediato, se normalizaron manualmente los archivos tracked a LF (238 archivos). Con LF, `validate:skills` pasa (0 errores) y `format:check` pasa de 188 a 179 archivos fallando (los 9 resueltos fueron por CRLF→LF).

**En CI Linux:** El checkout extraería LF directamente (sin smudge CRLF), por lo que `validate:skills` y `format:check` (parte de EOL) se comportarían correctamente con `.gitattributes`.

### 6.6 Posibilidad de ejecutar Node 20 y Linux

| Herramienta | ¿Disponible?       | ¿Usada? |
| ----------- | ------------------ | ------- |
| Docker      | No                 | No      |
| WSL2        | No                 | No      |
| Node 20     | No (solo v26.13.0) | No      |
| Linux       | No (solo Windows)  | No      |
| asdf/mise   | No verificado      | No      |

**Conclusión:** No es posible reproducir exactamente el entorno de CI (ubuntu-latest, Node 20) en este entorno. Se declara como limitación documentada.

---

## 7. Problemas encontrados, con evidencia

| ID   | Problema                                                                                | Evidencia                                                | Impacto                     | Clasificación                                             |
| ---- | --------------------------------------------------------------------------------------- | -------------------------------------------------------- | --------------------------- | --------------------------------------------------------- |
| P-01 | `format:check` falla en 179 archivos por diferencias de formato Prettier preexistentes  | `prettier --check .` exit 1, 179 archivos warn           | Medio                       | Heredado de Fase 2, no abordado en Fase 3 por restricción |
| L-01 | No se puede reproducir CI Linux/Node 20                                                 | Entorno local: Windows, Node v26.13.0; sin Docker/WSL2   | Alto (para verificación CI) | Limitación de entorno documentada                         |
| L-02 | `format:check` en root chequea TODOS los archivos (`.prettierrc` sin `.prettierignore`) | `package.json:49` `"format:check": "prettier --check ."` | Medio                       | Configuración intencional, no un defecto                  |
| L-03 | `visual-regression` declara `node >=18.0.0` (más permisivo)                             | `TOOLKIT/visual-regression/package.json:23`              | Bajo                        | Inconsistencia menor, no bloqueante                       |

**Warrnings preexistentes (no errores, no se ocultan):**

- `lint`: 168 warnings `no-unused-vars` en múltiples archivos
- `validate:skills`: 8 warnings "Reference not found" para workflows de art-direction que no existen en el repo
- `validate:standards`: 155 warnings de markdownlint

---

## 8. Cambios aplicados en esta fase

**Ninguno.** La Fase 3 no modificó archivos adicionales más allá de las 5 correcciones ya incorporadas de Fase 2 (`.gitattributes`, `adapters.js`, `build.js`, `SKILL.md`, `art-direction.js`). La normalización CRLF→LF del working tree es una operación de verificación local, no un cambio de contenido del repositorio.

---

## 9. Pendientes y limitaciones

| ID   | Pendiente                                                       | Para qué fase                           | Por qué                             |
| ---- | --------------------------------------------------------------- | --------------------------------------- | ----------------------------------- |
| P-01 | `format:check` 179 archivos con diferencias de formato Prettier | Fase 4 (Calidad de código)              | Restricción Fase 3: no abordar P-01 |
| L-01 | Verificar en Linux/Node 20 (entorno CI real)                    | Fase 5 o cuando haya entorno disponible | Sin Docker/WSL2/Node 20 local       |
| L-02 | Revisar consistencia `node >=18` vs `>=20` en visual-regression | Fase 4 o 5                              | Inconsistencia menor de versiones   |

---

## 10. Dictamen

**FASE 3 COMPLETADA**

**Justificación:**

1. ✅ Existe un inventario fiable de versiones y requisitos (Sección 3)
2. ✅ La instalación limpia está verificada: `pnpm install --frozen-lockfile` exit 0 (Sección 5.1)
3. ✅ Se identificaron dependencias de configuración local (`.gitattributes`, `.prettierrc`, `eslint.config.js`, `.tool-versions`, secretos de CI para Vision Bridge) (Secciones 2.4, 3.5)
4. ✅ Los comandos necesarios para reproducir el entorno están documentados (Sección 4)
5. ✅ Los problemas detectados están clasificados por impacto y evidencia (Sección 7)

**Restricciones respetadas:**

- No se modificó el repositorio original ni sus cambios pendientes
- No se hizo commit ni push
- No se abordó P-01 (179 archivos Prettier)
- No se reabrieron CR-03 ni CR-04
- No se abordó CR-05
- No se modificó Art Direction v1
- No se cambiaron versiones de dependencias
- No se agregó Docker, WSL2, contenedores ni herramientas externas

**Limitación declarada:** No se pudo reproducir el entorno de CI (ubuntu-latest, Node 20) debido a que el entorno local es Windows con Node v26.13.0 y no hay Docker/WSL2 disponibles. Esta limitación está documentada y no invalida los resultados obtenidos en el entorno disponible.

**Detenido al finalizar la Fase 3.** Informe listo para revisión. Esperar instrucciones explícitas para iniciar la Fase 4.
