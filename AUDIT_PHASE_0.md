# AUDIT_PHASE_0.md — FASE 0: AUDITORÍA INTEGRAL Y LÍNEA BASE

**Repositorio:** `tocxic77/design-intelligence-system`
**Working tree:** `C:\drive\OneDrive - agroTerramica\03_Desarrollo\05_stack\desing sistem\design-intelligence-system`
**Commit de referencia:** `897e31c`
**Fecha de auditoría:** 2026-12-06 (America/Santiago)
**Auditoría realizada por:** Lead (Principal Software Architect / DevOps / QA / Git Auditor)
**Estado del entregable:** Borrador para aprobación — **sin modificaciones al repositorio** (solo lectura)

---

## 1. Estado Git exacto

| Ítem                        | Valor                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------- |
| Rama actual                 | `main` (única rama local)                                                                   |
| HEAD                        | `897e31c79698b377bc08a429edafedf89e05a8e3`                                                  |
| Asunto HEAD                 | `ci: fix validate-toolkits workflow failures`                                               |
| Autor/Fecha HEAD            | Mario Pennacchiotti <mario@agroterramica.mx>, 2026-12-06 21:07:36 -0300                     |
| origin (fetch/push)         | `https://github.com/tocxic77/design-intelligence-system.git`                                |
| origin/main                 | `897e31c79698b377bc08a429edafedf89e05a8e3`                                                  |
| Relación HEAD ↔ origin/main | **Idénticos** (HEAD está alineado con el remoto; no hay commits pendientes de push ni pull) |
| Merge-base HEAD/origin/main | `897e31c`                                                                                   |

### Contador de cambios (working tree vs HEAD)

```
git diff HEAD --shortstat  →  202 files changed, 19160 insertions(+), 13597 deletions(-)
git diff --cached --shortstat → 52 files changed, 3180 insertions(+), 1918 deletions(-)
git status --short            → 206 entradas (52 staged + ~150 unstaged + 3 untracked)
```

### Zona staged (índice vs HEAD) — 52 archivos

Entre ellos: `SKILLS/art-direction/SKILL.md`; todos los archivos de `TOOLKIT/design-critique/` (bin, package.json, scripts, src); `TOOLKIT/design-tokens/package.json`; `TOOLKIT/install/package.json`; `TOOLKIT/laravel-integration/` (bin, package.json, scripts, src, templates, test-projects); `TOOLKIT/image-research/` (bin, optimize-images*.mjs, scripts, src incl. `review.js` +1109 líneas, test-projects); `TOOLKIT/visual-qa/` (bin, scripts, src incl. `inspect.js` +1096 líneas); `TOOLKIT/visual-regression/bin/visual-regression.js`.

**Observación crítica (ver Hallazgo P1-03):** el área staged se presentó como "corrección de GitHub Actions", pero contiene cambios masivos en fuentes de toolkits (image-research, laravel-integration, visual-qa, visual-regression) que no guardan relación con workflows de CI.

### Zona unstaged (working tree vs índice) — ~150 archivos

Incluye la raíz (`.credentials.example.yaml`, `.gitignore`, `CHANGELOG.md`, `CONTRIBUTING.md`, `LICENSE`, `README.md`, `eslint.config.js`, `package.json`, `pnpm-workspace.yaml`), la totalidad de `SKILLS/*` (excepto `SKILL.md` de art-direction que está staged), `SKILLS/art-direction/ACCEPTANCE_TEST_REPORT.md` (eliminado), todos los workflows de `SKILLS/art-direction/workflows/`, `TOOLKIT/design-tokens/` (bin, scripts, src), `config/review-thresholds.json`, `demo/*`, `bundles/vision-bridge-mcp/*`, `scripts/*` (menos los staged), `test/fixtures/*`.

### Eliminados sin staged (working tree)

- `CORRECTION_AND_READINESS_REPORT.md` (raíz)
- `PUBLIC_RELEASE_AUDIT.md` (raíz)
- `SKILLS/art-direction/ACCEPTANCE_TEST_REPORT.md`
- `scripts/add-writedtcg.mjs`
- `scripts/fix-duplicate.js`
- `scripts/fix-duplicate.mjs`
- `scripts/generate-final-report.js`

**Nota:** copias de `CORRECTION_AND_READINESS_REPORT.md`, `PUBLIC_RELEASE_AUDIT.md` y `ACCEPTANCE_TEST_REPORT.md` existen **sin seguimiento** bajo `docs/audits/` (ver Hallazgo P1-04).

### Elementos sin seguimiento (untracked)

| Ruta                                             | Tipo                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `SKILLS/art-direction/bin/art-direction.test.js` | Archivo (nuevo test de art-direction, referenciado por su `package.json` pero no rastreado)                                                                                                                                                                                                                        |
| `THIRD_PARTY_LICENSES.md`                        | Archivo                                                                                                                                                                                                                                                                                                            |
| `docs/`                                          | Directorio (contiene `docs/audits/` con 17 archivos de informes de auditoría previos: `ACCEPTANCE_TEST_REPORT.md`, `CORRECTION_AND_READINESS_REPORT.md`, `D1_6_CIERRE.md`, `DSH_OPERATIONAL_RULES.md`, `FASE_C_REPORTE_FINAL.md`, `PRE_D1_6_*.md`, `PUBLIC_RELEASE_AUDIT.md`, `visual-regression-report.md`, etc.) |

### Advertencias de fin de línea (CRLF)

Git informa `warning: LF will be replaced by CRLF` para prácticamente **todos** los archivos rastreados al ser tocados → el cliente local tiene `core.autocrlf=true` (Windows) mientras el remoto almacena LF. `.prettierrc` declara `"endOfLine": "lf"`. Esto genera inconsistencia de formato entre working tree local (CRLF) y CI (Linux/LF). Ver Hallazgo P1-02.

---

## 2. Inventario técnico

### 2.1 GitHub Actions (`.github/workflows/`)

| Workflow                    | Archivo                                   | Trigger                                                | Jobs / Matriz                                                                                                                               | Comandos ejecutados (resumidos)                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------- | ----------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Validate Toolkits           | `.github/workflows/validate-toolkits.yml` | push `main`, `fix/public-release-hardening`; PR `main` | `validate-toolkits` (matrix 5 toolkits: design-tokens, image-research, laravel-integration, design-critique, visual-qa; `fail-fast: false`) | `actions/checkout@v4`; `pnpm/action-setup@v4` v9.12.0; `actions/setup-node@v4` node 20; `pnpm install --frozen-lockfile`; `cd TOOLKIT/<toolkit> && pnpm run test`; `pnpm run lint`; `pnpm run format:check`                                                                                                                                                                                                                                                         |
| Validate Skills & Standards | `.github/workflows/validate-skills.yml`   | push `main`, `fix/public-release-hardening`; PR `main` | `validate-skills`                                                                                                                           | checkout; setup pnpm 9.12.0; setup node 20; `pnpm install --frozen-lockfile`; `pnpm run validate:skills`; `pnpm run validate:standards`; `pnpm run validate:tokens`; `pnpm run lint`; `pnpm run format:check`                                                                                                                                                                                                                                                       |
| Integration Test            | `.github/workflows/integration-test.yml`  | push `main`, `fix/public-release-hardening`; PR `main` | `integration-test`                                                                                                                          | checkout; setup pnpm/node; `pnpm install --frozen-lockfile`; `pnpm run validate:skills`; tests de `TOOLT/design-tokens`, `image-research`, `laravel-integration`, `design-critique`, `visual-qa`; Vision Bridge self-test + MCP server startup (`pip install -r requirements.txt`, `python scripts/vision_bridge.py --self-test`, `timeout 10 python scripts/mcp_server.py --mcp`) con secretos `GOOGLE_API_KEY`, `NVIDIA_API_KEY`, `NOUS_API_KEY`; `pnpm run lint` |

**Comando de instalación común a los 3 workflows:** `pnpm install --frozen-lockfile` (requiere que `pnpm-lock.yaml` esté sincronizado con `package.json`).

### 2.2 Scripts de raíz (`scripts/`)

| Archivo                                                                                            | Propósito (según lectura)                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `validate-tokens.js`                                                                               | Valida tokens DTCG (esquema Ajv, `$value/$type/$description` requeridos) sobre `TOOLKIT/design-tokens/dist` y `PROJECT_SYSTEMS/*/tokens.dtcg.json`; salida con resumen y `process.exit(1)` si hay errores                    |
| `validate-skills.js`                                                                               | Valida frontmatter YAML de cada `SKILL.md` contra esquema requerido (18 campos: name, displayName, version, ..., entryPoints.cli/api/workflow, configSchema, capabilities, outputs, inputs, examples, references, changelog) |
| `validate-standards.js`                                                                            | Valida los 8 estándares de `STANDARDS/` (secciones requeridas por archivo, versión header `**Version:**`, markdownlint)                                                                                                      |
| `evaluate-projects.js`, `find-overflow.js`, `resolve-tokens.js`, `serve-demo.js`, `test-phase3.js` | Scripts auxiliares de evaluación y diagnóstico (sin cambios en esta fase)                                                                                                                                                    |
| `debug-tokens.js`                                                                                  | Depuración de tokens                                                                                                                                                                                                         |

### 2.3 Toolkits (`TOOLKIT/`)

| Toolkit               | package.json                                     | Scripts clave                                                                                                        | Dependencias notables                                                |
| --------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `design-tokens`       | `@design-intelligence/design-tokens` 1.0.0       | `build:tokens` (`node bin/build-tokens.js`), `test` (**build → adapters → validate-output**), `lint`, `format:check` | style-dictionary ^4.0.0, chalk, commander, ora, glob, yaml, fs-extra |
| `design-critique`     | `@design-intelligence/design-critique` 1.0.0     | `run`/`audit`/`score`, `test` (`scripts/test-rubric.js`)                                                             | chalk, commander, ora, glob, yaml, fs-extra                          |
| `image-research`      | `@design-intelligence/image-research` 1.0.0      | `search`/`review`/`download`/`verify-licenses`, `test` (`scripts/test-sources.js`)                                   | sharp ^0.33.5, node-fetch, form-data, inquirer, ...                  |
| `laravel-integration` | `@design-intelligence/laravel-integration` 1.0.0 | generators blade/tailwind, `test` (`scripts/test-generators.js`)                                                     | handlebars ^4.7.8, prettier ^3.3.0 (dependency!)                     |
| `visual-qa`           | `@design-intelligence/visual-qa` 1.0.0           | `test` (`scripts/test-visual-qa.js`), `inspect`/`diagnose`/`regress`                                                 | playwright ^1.45.0, axe-core ^4.10.0, pixelmatch, pngjs              |
| `visual-regression`   | `visual-regression` 1.0.0                        | `capture`/`compare`/`report`                                                                                         | playwright ^1.40.0, pixelmatch, pngjs, commander ^15.1.0             |
| `install`             | `@design-intelligence/install` 1.0.0             | `docs` (solo mensaje informativo)                                                                                    | (ninguna)                                                            |

### 2.4 Skills (`SKILLS/`)

8 skills: `art-direction`, `design-critique-engine`, `design-intelligence`, `design-system-architect`, `image-research`, `laravel-design-implementation`, `ui-ux-design`, `visual-qa`.

**Solo `SKILLS/art-direction` tiene `package.json`** (`@design-intelligence/art-direction` 1.0.0, `test: node --test bin/art-direction.test.js`). Las demás skills carecen de manifiesto npm propio.

Cada skill expone: `bin/*.js`, `src/index.js`, `references/*.md`, `workflows/*.yaml`.

### 2.5 Estándares, plantillas y otros

| Directorio                                                                                | Contenido                                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `STANDARDS/`                                                                              | 8 estándares: `token-levels-and-structure.md`, `tailwind-adapters.md`, `visual-qa-protocol.md`, `image-research-protocol.md`, `design-critique-rubric.md`, `laravel-design-contract.md`, `portability.md`, `versioning-policy.md` |
| `TEMPLATES/`                                                                              | `component-template`, `project-template`, `skill-template`, `visual-qa-fixture`                                                                                                                                                   |
| `config/`                                                                                 | `review-thresholds.json`                                                                                                                                                                                                          |
| `test/`                                                                                   | `fixtures/correct.html`, `overflow.html`, `token-fail.json`, `token-pass.json`                                                                                                                                                    |
| `bundles/`                                                                                | `vision-bridge-mcp` (Python MCP server, requirements.txt, locale, scripts) — no es un workspace pnpm                                                                                                                              |
| `demo/`                                                                                   | 4 sitios demo + scripts de captura                                                                                                                                                                                                |
| `audit-artifacts/`, `captures/`, `dist/`, `PROJECT_SYSTEMS/`, `prototypes/`, `resources/` | directorios generados / locales (varios en `.gitignore`)                                                                                                                                                                          |

### 2.6 Versiones efectivas (evidencia de `package.json` + `pnpm-lock.yaml` lockfileVersion 9.0)

| Componente                      | Especificador                                        | Versión resuelta (lockfile) | Origen                                                        |
| ------------------------------- | ---------------------------------------------------- | --------------------------- | ------------------------------------------------------------- |
| Node (engines / .tool-versions) | `>=20.0.0` / `20.18.0`                               | —                           | `.tool-versions`, `package.json`                              |
| pnpm                            | `>=9.0.0` / `9.12.0`                                 | lockfileVersion 9.0         | `.tool-versions`, `package.json` packageManager `pnpm@9.12.0` |
| pnpm (CI)                       | `version: 9.12.0`                                    | —                           | workflows `pnpm/action-setup@v4`                              |
| Node (CI)                       | `node-version: 20`                                   | —                           | workflows `actions/setup-node@v4`                             |
| eslint                          | `^9.39.5`                                            | `9.39.5`                    | root dependencies + lockfile                                  |
| prettier                        | `^3.10.2`                                            | `3.10.2`                    | root dependencies + lockfile                                  |
| style-dictionary                | `^4.0.0`                                             | `4.4.0`                     | TOOLKIT/design-tokens + lockfile                              |
| playwright                      | `^1.45.0` (visual-qa), `^1.40.0` (visual-regression) | `1.65.2`                    | lockfile                                                      |
| sharp                           | `^0.33.5`                                            | `0.33.5`                    | TOOLKIT/image-research + lockfile                             |
| ajv                             | `^8.12.0` / `^8.17.0`                                | `8.20.0`                    | root + catalog + lockfile                                     |
| markdownlint                    | `^0.35.0`                                            | `0.35.0`                    | root devDependencies + lockfile                               |
| typescript                      | `^5.5.0`                                             | `5.9.3`                     | catalog + lockfile                                            |
| tsx                             | `^4.19.0`                                            | `4.23.15`                   | catalog + lockfile                                            |
| commander                       | `^12.0.0`                                            | `12.1.0`                    | lockfile                                                      |
| axe-core / @axe-core/playwright | `^4.10.0`                                            | `4.14.1`                    | lockfile                                                      |

Nota: `pnpm-lock.yaml` está rastreado (`.gitignore` lo protege con `!pnpm-lock.yaml`). `package-lock.json` está en `.gitignore` y existe únicamente fuera del repo (directorio padre `desing sistem`), no afecta al repo.

---

## 3. Matriz CI / local

| #   | Workflow                    | Job                                         | Comando ejecutado                                                    | Archivos examinados                                  | Resultado local (este working tree)                         | Resultado remoto (GitHub, commit `897e31c`)                                                                          | Causa raíz comprobada / pendiente                                                                                                                      |
| --- | --------------------------- | ------------------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| M1  | Validate Skills & Standards | `validate-skills`                           | `pnpm run validate:skills` → `node scripts/validate-skills.js`       | Todos los `SKILL.md` de `SKILLS/` (frontmatter YAML) | No ejecutado localmente durante la auditoría (solo lectura) | **FAILURE** — paso `Validate skills` (step 6/10) falló el 2026-12-07T00:53:46Z; run id 47725381095, job 146322349680 | Pendiente: logs de CI no accesibles (403, sin credenciales de admin). Hipótesis: falla de esquema frontmatter en algún `SKILL.md` modificado/unstaged. |
| M2  | Validate Skills & Standards | `validate-skills`                           | `pnpm run validate:standards` → `node scripts/validate-standards.js` | `STANDARDS/*.md` (8 archivos)                        | No ejecutado localmente                                     | Skipped (falló el paso anterior)                                                                                     | Cascada de M1                                                                                                                                          |
| M3  | Validate Skills & Standards | `validate-skills`                           | `pnpm run validate:tokens` → `node scripts/validate-tokens.js`       | `TOOLKIT/design-tokens/dist`, `PROJECT_SYSTEMS/*`    | No ejecutado localmente                                     | Skipped                                                                                                              | Cascada de M1                                                                                                                                          |
| M4  | Validate Skills & Standards | `validate-skills`                           | `pnpm run lint`                                                      | `.js` (eslint.config.js)                             | No ejecutado localmente                                     | Skipped                                                                                                              | Cascada de M1                                                                                                                                          |
| M5  | Validate Skills & Standards | `validate-skills`                           | `pnpm run format:check` → `prettier --check .`                       | Todo el repo                                         | No ejecutado localmente                                     | Skipped                                                                                                              | Cascada de M1                                                                                                                                          |
| M6  | Validate Toolkits           | `validate-toolkits (image-research)`        | `cd TOOLKIT/image-research && pnpm run test`                         | `TOOLKIT/image-research/`                            | No ejecutado localmente                                     | **Test: PASS** (step 6)                                                                                              | —                                                                                                                                                      |
| M7  | Validate Toolkits           | `validate-toolkits (image-research)`        | `pnpm run lint`                                                      | `TOOLKIT/image-research/src bin`                     | No ejecutado localmente                                     | **Lint: PASS** (step 7)                                                                                              | —                                                                                                                                                      |
| M8  | Validate Toolkits           | `validate-toolkits (image-research)`        | `pnpm run format:check` → `prettier --check src bin scripts`         | `TOOLKIT/image-research/src bin scripts`             | No ejecutado localmente                                     | **FAILURE** — paso `Format check` (step 8) falló el 2026-12-07T00:53:47Z; run id 47725381093                         | Pendiente (logs 403). Sospecha: inconsistencia CRLF/LF o prettierrc vs working tree.                                                                   |
| M9  | Validate Toolkits           | `validate-toolkits (<otro toolkit, matriz)` | `pnpm run format:check`                                              | `<toolkit>/src bin scripts`                          | No ejecutado localmente                                     | **FAILURE** — al menos un segundo job de matriz falló en `Format check` (step 8), run id 47725381093                 | Pendiente (logs 403). Mismo patrón que M8.                                                                                                             |
| M10 | Integration Test            | `integration-test`                          | `pnpm run validate:skills` + 5 toolkit tests + Vision Bridge         | Todo el workspace + `bundles/vision-bridge-mcp`      | No ejecutado localmente                                     | Último run en `9ff634c`: FAILURE (run 47663109106, 2026-12-06T14:49:10Z)                                             | Pendiente (logs 403).                                                                                                                                  |
| L1  | Local (commit message)      | `validate:all`                              | `validate:skills && validate:standards && validate:tokens`           | 8 skills, 8 standards, 665 tokens                    | **Commit afirma 0 errores**                                 | CI en el mismo commit falló                                                                                          | **Inconsistencia local vs remoto confirmada** (ver P0-01)                                                                                              |
| L2  | Local (commit message)      | `test:all`                                  | 5 toolkits `pnpm run test`                                           | 62 tests                                             | **Commit afirma 62/62 pasando**                             | CI en el mismo commit falló                                                                                          | Ver P0-01                                                                                                                                              |
| L3  | Local (commit message)      | `lint` / `format:check`                     | `eslint .` / `prettier --check .`                                    | Todo el repo                                         | **Commit afirma 0 errores de lint, format:check PASS**      | CI `format:check` falló en al menos 2 toolkits                                                                       | Ver P1-02                                                                                                                                              |

**Fuente de resultados remotos:** GitHub REST API (`/actions/runs?per_page=10` → HTTP 200; `/actions/jobs/{id}` → HTTP 200 con resumen de steps; `/actions/jobs/{id}/logs` → HTTP 403 _Must have admin rights to Repository_). Los logs detallados de error no pudieron obtenerse sin credenciales.

### Verificación de los fallos históricos reportados

| Fallo histórico                                                   | Estado en `897e31c`                                                                                                                                                                                                                                                   | Veredicto                                                                                                                                                         |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Metadata incompleta en `SKILLS/art-direction/SKILL.md`            | Frontmatter contiene los 18 campos requeridos por `scripts/validate-skills.js` (líneas 1-48: name, displayName, version, description, category, tags, author, license, repository, systemVersion, entryPoints.cli/api/workflow, configSchema, capabilities, outputs…) | **Corregido aparentemente** (metadatos completos); sin embargo `SKILL.md` está **staged** con 210 líneas cambiadas → hay que revisar qué se modificó exactamente. |
| Referencias de workflows que no resolvían                         | `entryPoints.workflow` apunta a `workflows/complete-art-direction.yaml` que **existe**; todos los `define-*.yaml` de art-direction existen                                                                                                                            | **Resuelto** (archivos presentes)                                                                                                                                 |
| Test de `design-tokens` que no generaba adapters antes de validar | Script `test` de `TOOLKIT/design-tokens/package.json` (línea 14): `build --all && adapters --platforms css,tailwind-v3,tailwind-v4 && validate-output.js` → **sí genera adapters antes de validar**                                                                   | **Corregido**                                                                                                                                                     |
| Diferencias de Prettier entre toolkits y CI                       | `.prettierrc` (endOfLine: lf) existe en raíz; cada toolkit tiene su propio `format:check` sobre rutas distintas (root: `.` completo; toolkits: `src bin scripts`); CI ejecuta `format:check` y falla                                                                  | **Persiste** (ver P1-02)                                                                                                                                          |
| Validaciones locales sobre working tree distinto del remoto       | HEAD == origin/main (`897e31c`), pero working tree tiene 202 archivos modificados vs ese commit; commit dice "All validations pass locally" mientras CI falla                                                                                                         | **Persiste** (ver P0-01, P1-01)                                                                                                                                   |

---

## 4. Hallazgos clasificados

### P0 — Crítico (bloquea release / CI rojo en el commit de referencia)

**P0-01 — CI rojo en el commit de referencia `897e31c` mientras el commit afirma que todo pasa localmente.**

- Evidencia: commit message HEAD: "All validations pass locally: validate:all: 0 errors; test:all: 62/62; lint: 0 errors; format:check: PASS".
- Evidencia remota: run `47725381095` (Validate Skills & Standards) conclusion `failure`; run `47725381093` (Validate Toolkits) conclusion `failure`; ambos en `head_sha: 897e31c`, 2026-12-07T00:53:31Z.
- Diferencia entre lo ejecutado localmente (working tree con 202 archivos modificados) y lo que CI checkoutea (commit limpio `897e31c`).
- Causa raíz: **comprobada parcialmente** — validaciones locales se ejecutaron sobre un working tree sucio distinto del commit remoto; CI usa el commit limpio y falla. Logs de error exactos no obtenibles (API 403).
- Riesgo: merge/release sobre base roja sin saber por qué falla CI.

**P0-02 — Área staged con 52 archivos cuyo propósito declarado no coincide con su contenido.**

- Evidencia: usuario reporta staged asociado a "corrección de GitHub Actions"; `git diff --cached --stat` muestra cambios masivos en `TOOLKIT/image-research/src/review.js` (+1109), `TOOLKIT/visual-qa/src/inspect.js` (+1096), `TOOLKIT/laravel-integration/src/*`, `TOOLKIT/visual-regression/bin/visual-regression.js`, `TOOLKIT/design-critique/src/*` — nada relacionado con `.github/workflows/`.
- Ningún archivo de `.github/workflows/` aparece en el staged.
- Causa raíz: pendiente de confirmación por el autor; probable mezclado de cambios de corrección de CI con refactorización de toolkits.
- Riesgo: al commitear el área staged se incluiría código no revisado vinculado a una corrección de CI, dificultando auditoría y rollback.

### P1 — Alto (debe corregirse antes de la siguiente release)

**P1-01 — Working tree sucio vs commit de referencia (202 archivos, 19.160 inserciones / 13.597 borrados).**

- Evidencia: `git diff HEAD --shortstat`. El commit de referencia `897e31c` no refleja el estado real del disco.
- Riesgo: cualquier comando local (`validate:all`, `test:all`, `lint`, `format:check`) se ejecuta sobre código distinto al versionado; resultados no reproducibles en CI.

**P1-02 — Inconsistencia de formato Prettier / fin de línea entre local y CI.**

- Evidencia: `.prettierrc` declara `"endOfLine": "lf"`; git advierte `LF will be replaced by CRLF` para prácticamente todos los archivos (cliente Windows con `autocrlf=true`); CI checkoutea LF en Linux y ejecuta `prettier --check`; falló en al menos 2 toolkits (jobs M8, M9).
- Cada toolkit define su propio `format:check` sobre rutas distintas (`src bin scripts`) mientras la raíz chequea `.` completo (incluye `.md`, `.json`, `.yml`, workflows de SKILLS).
- Causa raíz: probable (pendiente ver logs 403): CRLF en working tree local vs LF en CI, o prettierrc no aplicado uniformemente a todos los archivos que CI chequea.

**P1-03 — `validate:tokens` de raíz no valida tokens si `dist/` no existe.**

- Evidencia: `scripts/validate-tokens.js` (líneas 19-20) lee `TOOLKIT/design-tokens/dist`; `dist/` no existe en el working tree (gitignorado, no generado). El validador salta con warnings, no valida los 665 tokens del commit.
- Mientras tanto `test:tokens` de design-tokens sí genera build + adapters + validate-output. Dos caminos de validación de_tokens no equivalentes.

**P1-04 — Archivos de auditoría eliminados del rastreo pero con copias sin seguimiento en `docs/`.**

- Evidencia: `CORRECTION_AND_READINESS_REPORT.md`, `PUBLIC_RELEASE_AUDIT.md` (raíz, eliminados `D`), `SKILLS/art-direction/ACCEPTANCE_TEST_REPORT.md` (eliminado `D`); copias idénticas/nombres iguales en `docs/audits/` (untracked).
- Riesgo: pérdida de trazabilidad y duplicación de informes fuera de control de versiones.

**P1-05 — Test de art-direction referenciado pero sin seguimiento.**

- Evidencia: `SKILLS/art-direction/package.json` (línea 11) `"test": "node --test bin/art-direction.test.js"`; el archivo `bin/art-direction.test.js` está **untracked** (`??`).
- En CI (checkout limpio) ese test no existe → `pnpm --filter art-direction run test` fallaría o se saltaría si se añadiera al workspace.

### P2 — Medio (mejora / deuda técnica)

**P2-01 — Solo 1 de 8 skills tiene `package.json`.**

- Evidencia: `SKILLS/art-direction/package.json` existe; las otras 7 skills (design-critique-engine, design-intelligence, design-system-architect, image-research, laravel-design-implementation, ui-ux-design, visual-qa) carecen de manifiesto propio. `pnpm-workspace.yaml` solo incluye `SKILLS/art-direction` de entre las skills.

**P2-02 — Duplicidad de validadores de tokens.**

- Evidencia: `scripts/validate-tokens.js` (raíz) vs `TOOLKIT/design-tokens/scripts/validate-tokens.js` (CLI con commander) vs `TOOLKIT/design-tokens/src/validate.js`. Tres puntos de validación con alcances distintos.

**P2-03 — Workflow `integration-test` requiere secretos (`GOOGLE_API_KEY`, `NVIDIA_API_KEY`, `NOUS_API_KEY`) para Vision Bridge; sin ellos los pasos de MCP fallarían o se saltarían.**

- Evidencia: `.github/workflows/integration-test.yml` líneas 68-80.

**P2-04 — `visual-regression` usa `commander ^15.1.0` mientras el resto usa `^12.0.0`; `playwright ^1.40.0` vs `^1.45.0` — rangos dispares entre toolkits.**

- Evidencia: `TOOLKIT/visual-regression/package.json` vs `TOOLKIT/visual-qa/package.json`.

**P2-05 — `laravel-integration` declara `prettier ^3.3.0` como dependencia de producción (línea 32), no devDependency.**

- Evidencia: `TOOLKIT/laravel-integration/package.json`.

**P2-06 — `.husky` contiene solo `_` (hook generado); `prepare` ejecuta `husky install`. No se verificó comportamiento de pre-commit.**

---

## 5. Cambios staged que no corresponden a su propósito y modificaciones preexistentes

| Área                                                                                                                                                                                                   | Qué se observa                                                                           | Evaluación                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Staged vinculado a "corrección de GitHub Actions"                                                                                                                                                      | 52 archivos staged; **ninguno** bajo `.github/workflows/`; masivo en fuentes de toolkits | **No corresponde al propósito declarado** — revisar antes de commitear                             |
| Staged `SKILLS/art-direction/SKILL.md` (210 líneas)                                                                                                                                                    | Metadatos de skill (posible corrección del fallo histórico de metadata incompleta)       | **Sí corresponde** a corrección reportada; verificar diff antes de incluir                         |
| Unstaged eliminados: `CORRECTION_AND_READINESS_REPORT.md`, `PUBLIC_RELEASE_AUDIT.md`, `ACCEPTANCE_TEST_REPORT.md`, 4 scripts (`add-writedtcg.mjs`, `fix-duplicate.js/mjs`, `generate-final-report.js`) | Eliminaciones preexistentes en working tree                                              | **No tocar** (restricción de auditoría); son modificaciones preexistentes que no deben descartarse |
| Untracked `docs/` (17 informes de auditoría)                                                                                                                                                           | Informes previos fuera de control de versiones                                           | **No tocar**                                                                                       |

---

## 6. Riesgos

1. **Release sobre base CI roja:** `897e31c` tiene CI en `failure` (skills validation + format check de toolkits). Hacer release sin conocer el error exacto (logs inaccesibles) es riesgoso.
2. **Resultados locales no reproducibles:** validaciones locales en working tree sucio (202 archivos modificados) no representan el commit remoto.
3. **Pérdida de trazabilidad:** informes de auditoría y reportes eliminados del rastreo con copias untracked en `docs/`.
4. **Inconsistencia de formato CRLF/LF:** puede hacer que `format:check` pase localmente y falle en CI (o viceversa) según la plataforma.
5. **Staged mezclado:** commitear el área staged tal cual incluiría cambios de toolkits no relacionados con la corrección de CI, dificultando revisión y rollback.
6. **Test de art-direction no rastreado:** si CI añade ese paso, fallaría por archivo ausente tras checkout.

---

## 7. Recomendación de fases posteriores

**FASE 1 — Diagnóstico de fallos CI (bloqueante).**

- Obtener credenciales de administrador del repositorio GitHub y descargar logs de los jobs fallidos (`/actions/jobs/{id}/logs`) de los runs `47725381095` y `47725381093` en `897e31c`.
- Ejecutar localmente, sobre un checkout limpio de `897e31c` (sin tocar el working tree sucio): `pnpm install --frozen-lockfile`, `validate:all`, `test:all`, `lint`, `format:check` para comparar con CI.

**FASE 2 — Saneamiento del working tree y área staged.**

- Separar el área staged: aislar los cambios realmente relacionados con GitHub Actions de los cambios de toolkits (image-research, laravel-integration, visual-qa, visual-regression).
- Decidir qué hacer con los 7 archivos eliminados sin staged y las copias en `docs/` (restaurar, archivar o eliminar definitivamente — sin usar comandos destructivos hasta decidir).

**FASE 3 — Armonización de formato y validación.**

- Unificar `format:check` (raíz vs toolkits) y asegurar consistencia CRLF/LF entre `.prettierrc`, `.gitattributes` (ausente) y la configuración del cliente.
- Revisar que `validate:tokens` de raíz valide tokens fuente, no solo `dist/`.

**FASE 4 — Cobertura y metadatos.**

- Rastrear `SKILLS/art-direction/bin/art-direction.test.js` (añadir al índice) o ajustar el script `test` de su `package.json`.
- Verificar que los 8 `SKILL.md` cumplan el esquema de `validate-skills.js` en checkout limpio.
- Considerar añadir `package.json` a las skills que carecen de él si se desea incluirlas en el workspace pnpm.

**FASE 5 — Línea base y release.**

- Con CI verde en `897e31c` (o en un commit de corrección sobre él), usar ese commit como línea base estable para la release pública.

---

## 8. Limitaciones de esta auditoría

- No se ejecutaron comandos destructivos ni se modificó ningún archivo (restricción del mandato).
- Los logs detallados de error de GitHub Actions no estuvieron disponibles (HTTP 403: se requieren derechos de administrador del repositorio).
- Las validaciones locales (`validate:all`, `test:all`, `lint`, `format:check`) no se ejecutaron sobre el working tree ni sobre un checkout limpio de `897e31c` para no alterar el estado; los resultados locales citados provienen exclusivamente del mensaje del commit `897e31c`.
- No se generó documentación de justificación adicional más allá de este informe.

---

**Entregable listo para aprobación.** Una vez revisado, se procederá a la FASE 1 (diagnóstico de fallos CI) previo a cualquier modificación del repositorio.
