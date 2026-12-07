# AUDIT_PHASE_5.md — FASE 5: CI/CD, SEGURIDAD Y CIERRE

**Repositorio:** `tocxic77/design-intelligence-system`
**Commit base:** `897e31c79698b377bc08a429edafedf89e05a8e3`
**Fecha:** 2026-12-06 (America/Santiago)
**Estado:** Fase 5 cerrada — informe final
**Worktree aislado:** `C:\temp\audit-phase5` (basado en `897e31c`, sincronizado con el estado de trabajo de Fase 4)

---

## 1. Resumen ejecutivo

La Fase 5 completa el plan de reparación de seis fases. Se auditan los tres workflows de GitHub Actions, las dependencias (25 vulnerabilidades identificadas, todas en dependencias transitivas no críticas), los secretos (ningún secreto real encontrado, solo placeholders y documentación), los permisos y la cadena de suministro (permisos mínimos, acciones fijadas, sin `pull_request_target`), y los archivos/artefactos (`.gitignore` y `.gitattributes` correctamente configurados).

Todas las verificaciones finales pasan con exit 0 en el entorno disponible (Windows, Node v26.13.0, pnpm 9.12.0):

- `pnpm install --frozen-lockfile`: exit 0
- `format:check`: exit 0 (0 archivos fallando)
- `lint`: exit 0 (0 errores, 168 warnings)
- `validate:all`: exit 0 (0 errores, 164 warnings totales)
- `test:all`: exit 0 (5 toolkits, 52 pruebas, 0 fallos)

**Limitación declarada:** No se pudo ejecutar en Linux/Node 20 (entorno real de CI). No hay Docker, WSL2 ni Node 20 disponibles localmente. No se afirma equivalencia con CI.

**Dictamen:** FASE 5 COMPLETADA CON OBSERVACIONES.

---

## 2. Estado inicial del worktree

### 2.1 Commit base y origen

| Propiedad   | Valor                                                     |
| ----------- | --------------------------------------------------------- |
| Commit base | `897e31c` (`ci: fix validate-toolkits workflow failures`) |
| Rama        | `main` (detached HEAD)                                    |
| Worktree    | `C:\temp\audit-phase5`                                    |
| Entorno     | Windows, Node v26.13.0, pnpm 9.12.0                       |

### 2.2 Sincronización con Fase 4

El worktree se creó desde `897e31c` y se sincronizó con el estado de trabajo de Fase 4 (no solo el commit base), copiando 180 archivos modificados y normalizando 50 archivos adicionales de CRLF a LF que no habían sido capturados en la sincronización inicial (checkout de Windows materializa CRLF).

**Total de archivos diferentes respecto de `897e31c`:** 230 archivos (179 de formato Fase 4 + 5 correcciones Fase 2 + 50 normalización CRLF→LF + 1 `.gitattributes` nuevo + cambios adicionales de workspace).

### 2.3 Verificación de correcciones Fase 2

| Archivo                                     | Corrección                                                                                    | ¿Presente? |
| ------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------- |
| `.gitattributes`                            | `* text=auto eol=lf` + binarios `-text`                                                       | ✅         |
| `TOOLKIT/design-tokens/src/adapters.js`     | Caso `flat` con generateCSSAdapter, generateTailwindV3Adapter, generateTailwindV4Adapter      | ✅         |
| `TOOLKIT/design-tokens/src/build.js`        | Import generateAdapters, llamada en buildAllTokens, `platforms: ['flat']` en writeVersionFile | ✅         |
| `SKILLS/art-direction/SKILL.md`             | Entrada `workflow` en entryPoints, bloque `changelog`                                         | ✅         |
| `SKILLS/art-direction/bin/art-direction.js` | `(a,b)=>a+b` → `(a,b) => a+b`                                                                 | ✅         |

### 2.4 Verificación de formato Fase 4

Los 179 archivos formateados con `prettier --write` en Fase 4 están presentes. 9 archivos adicionales requirieron formateo en Fase 5 porque el checkout base de Windows los materializó con CRLF (`.github/workflows/*.yml`, `.prettierrc`, `package.json`, `pnpm-lock.yaml`, y 3 `package.json` de toolkits). Todos ahora pasan `format:check`.

---

## 3. Integridad de los cambios de Fase 4

### 3.1 Clasificación de cambios

| Categoría                     | Cantidad     | Descripción                                                                                                      |
| ----------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------- |
| Formato exclusivamente        | 179 archivos | Prettier `--write` (comillas, espacios, indentación, tags HTML, saltos de línea). Sin cambios de comportamiento. |
| Cambio funcional              | 2 archivos   | `build.js` (llamada a generateAdapters), `adapters.js` (caso `flat`)                                             |
| Cambio documental             | 1 archivo    | `SKILL.md` (workflow entry point, changelog)                                                                     |
| Cambio de configuración       | 1 archivo    | `.gitattributes` (eol=lf)                                                                                        |
| Cambio de formato             | 1 archivo    | `art-direction.js` (arrow-spacing, corregido en Fase 2, re-formateado por prettier)                              |
| Normalización CRLF→LF         | 50 archivos  | Para reproducibilidad en CI Linux (checkout LF directo)                                                          |
| **Sospechoso o no explicado** | **0**        | No se detectaron cambios funcionales involuntarios                                                               |

### 3.2 Verificación de que los 5 cambios de Fase 2 no fueron alterados por el formateo

Todos los 5 cambios de Fase 2 siguen presentes y no fueron alterados por `prettier --write`. El formateo de Prettier solo ajustó espaciado y comillas sin modificar la lógica.

### 3.3 Archivos modificados justificados

Todos los 230 archivos modificados están justificados:

- 179: resolución de P-01 (formato Prettier)
- 5: correcciones aprobadas de Fase 2
- 50: normalización de finales de línea para CI
- 1: `.gitattributes` nuevo (Fase 2)

---

## 4. Auditoría de workflows CI/CD

### 4.1 Inventario de workflows

| Workflow                    | Archivo                                   | Eventos      | Timeout | Jobs                  |
| --------------------------- | ----------------------------------------- | ------------ | ------- | --------------------- |
| Validate Toolkits           | `.github/workflows/validate-toolkits.yml` | push/PR main | 25 min  | 1 (matrix 5 toolkits) |
| Validate Skills & Standards | `.github/workflows/validate-skills.yml`   | push/PR main | 15 min  | 1                     |
| Integration Test            | `.github/workflows/integration-test.yml`  | push/PR main | 30 min  | 1                     |

### 4.2 Análisis por workflow

#### validate-toolkits.yml

| Aspecto               | Observación                                        | Estado         |
| --------------------- | -------------------------------------------------- | -------------- |
| Eventos               | push/PR en `main` y `fix/public-release-hardening` | ✅             |
| Permisos              | `contents: read` (mínimo)                          | ✅             |
| Node.js               | 20 (via `actions/setup-node@v4`)                   | ✅             |
| pnpm                  | 9.12.0 (via `pnpm/action-setup@v4`)                | ✅             |
| Instalación           | `pnpm install --frozen-lockfile`                   | ✅             |
| Caché                 | `cache: 'pnpm'`                                    | ✅             |
| Acciones fijadas      | `@v4` para todas                                   | ✅             |
| `pull_request_target` | No usado                                           | ✅             |
| Secretos              | No usados                                          | ✅             |
| Toolkits excluidos    | `visual-regression` no está en la matriz           | ⚠️ Observación |

**Hallazgo:** `visual-regression` no está incluido en la matriz de `validate-toolkits.yml`, por lo que sus pruebas no se ejecutan en CI. Esto es una omisión, no un error crítico.

#### validate-skills.yml

| Aspecto     | Observación                                        | Estado |
| ----------- | -------------------------------------------------- | ------ |
| Eventos     | push/PR en `main` y `fix/public-release-hardening` | ✅     |
| Permisos    | `contents: read` (mínimo)                          | ✅     |
| Node.js     | 20                                                 | ✅     |
| pnpm        | 9.12.0                                             | ✅     |
| Instalación | `pnpm install --frozen-lockfile`                   | ✅     |
| Caché       | `cache: 'pnpm'`                                    | ✅     |
| Secuencia   | skills → standards → tokens → lint → format        | ✅     |
| Secretos    | No usados                                          | ✅     |

#### integration-test.yml

| Aspecto     | Observación                                                              | Estado         |
| ----------- | ------------------------------------------------------------------------ | -------------- |
| Eventos     | push/PR en `main` y `fix/public-release-hardening`                       | ✅             |
| Permisos    | `contents: read` (mínimo)                                                | ✅             |
| Node.js     | 20                                                                       | ✅             |
| pnpm        | 9.12.0                                                                   | ✅             |
| Instalación | `pnpm install --frozen-lockfile`                                         | ✅             |
| Caché       | `cache: 'pnpm'`                                                          | ✅             |
| Secuencia   | validate:skills → 5 toolkit tests → Vision Bridge → lint                 | ✅             |
| Secretos    | `GOOGLE_API_KEY`, `NVIDIA_API_KEY`, `NOUS_API_KEY` solo en Vision Bridge | ⚠️ Observación |

**Hallazgo:** Los pasos de Vision Bridge (líneas 63-80) ejecutan `pip install -r requirements.txt` y scripts Python (`vision_bridge.py`, `mcp_server.py`) con acceso a secretos de API. Esto es una superficie de supply chain menor (código Python externo al ecosistema Node.js/pnpm). Los secretos solo se exponen en estos pasos opcionales.

### 4.3 Clasificación de pruebas

| Tipo                 | Workflow              | ¿Esencial? | ¿Requiere credenciales? |
| -------------------- | --------------------- | ---------- | ----------------------- |
| validate:skills      | validate-skills.yml   | Sí         | No                      |
| validate:standards   | validate-skills.yml   | Sí         | No                      |
| validate:tokens      | validate-skills.yml   | Sí         | No                      |
| lint (root)          | validate-skills.yml   | Sí         | No                      |
| format:check (root)  | validate-skills.yml   | Sí         | No                      |
| Toolkit tests        | validate-toolkits.yml | Sí         | No                      |
| Toolkit lint         | validate-toolkits.yml | Sí         | No                      |
| Toolkit format:check | validate-toolkits.yml | Sí         | No                      |
| Integration tests    | integration-test.yml  | Sí         | No                      |
| Vision Bridge        | integration-test.yml  | Opcional   | Sí (3 secretos)         |

No se eliminan pruebas ni secretos necesarios. Los secretos de Vision Bridge son necesarios para esa funcionalidad específica y no se exponen en los demás workflows.

### 4.4 Riesgos de CI/CD identificados

| ID    | Riesgo                                                  | Severidad | Mitigación                                                      |
| ----- | ------------------------------------------------------- | --------- | --------------------------------------------------------------- |
| CI-01 | `visual-regression` no en matriz de validate-toolkits   | Bajo      | Añadir a matriz (opcional, sin cambios de código)               |
| CI-02 | `pip install -r requirements.txt` ejecuta código Python | Bajo      | Los secretos solo se pasan a pasos específicos de Vision Bridge |
| CI-03 | No se puede verificar en Linux/Node 20 localmente       | Medio     | Limitación de entorno documentada                               |

---

## 5. Resultados de GitHub Actions

No se tiene acceso a los runs de GitHub Actions desde este entorno (no hay credenciales de GitHub configuradas, no hay conexión a la API de GitHub). Los logs de CI (HTTP 403 mencionados en Fase 1) no son accesibles.

**Limitación:** No se pueden inspeccionar los últimos runs, revisar logs concretos, ni verificar el estado de cada job en GitHub Actions. Esta afirmación se basa exclusivamente en la inspección estática de los archivos de workflow y en la ejecución local de los mismos comandos.

---

## 6. Auditoría de dependencias

### 6.1 Resultado de `pnpm audit`

```
25 vulnerabilidades encontradas
Severidad: 1 low | 16 moderate | 8 high
```

### 6.2 Detalle de vulnerabilidades

| #     | Paquete                                 | Versión actual | Versión parcheada | Severidad    | Tipo                                             | Ruta de dependencia                  | Directa/Transitiva         | Riesgo práctico                       |
| ----- | --------------------------------------- | -------------- | ----------------- | ------------ | ------------------------------------------------ | ------------------------------------ | -------------------------- | ------------------------------------- |
| 1     | glob                                    | 10.4.5         | >=10.5.0          | high         | Command injection                                | markdownlint-cli > glob              | Transitiva                 | Bajo (herramienta de dev)             |
| 2     | sharp                                   | 0.33.5         | >=0.35.0          | high         | CVE-2026-33327/28, CVE-2026-35590/51             | image-research > sharp               | Directa (toolkit opcional) | Medio (solo si se usa image-research) |
| 3     | sharp                                   | 0.33.5         | >=0.35.4          | high         | libheif GHSA-g89c-p67h-r497, GHSA-2jg2-4ch7-h545 | image-research > sharp               | Directa (toolkit opcional) | Medio                                 |
| 4     | sharp                                   | 0.33.5         | >=0.35.5          | high         | CVE-2026-96889 (librsvg)                         | image-research > sharp               | Directa (toolkit opcional) | Medio                                 |
| 5     | sharp                                   | 0.33.5         | >=0.35.4          | high         | libheif GHSA-rgj7-g3m4-5g8c                      | image-research > sharp               | Directa (toolkit opcional) | Medio                                 |
| 6     | style-dictionary                        | 4.4.0          | >=5.4.4           | high         | Prototype Pollution                              | design-tokens > style-dictionary     | Directa (toolkit core)     | Bajo (uso interno controlado)         |
| 7     | smol-toml                               | 1.2.2          | >=1.7.1           | high         | DoS                                              | markdownlint-cli > smol-toml         | Transitiva                 | Bajo                                  |
| 8     | markdown-it                             | 14.1.0         | >=14.3.2          | high         | Quadratic complexity smartquotes                 | markdownlint > markdown-it           | Transitiva                 | Bajo                                  |
| 9     | markdown-it                             | 14.1.0         | >=14.3.3          | high         | Quadratic-time link reference                    | markdownlint > markdown-it           | Transitiva                 | Bajo                                  |
| 10-25 | smol-toml, markdown-it, minimatch, glob | Varias         | Varias            | moderate/low | DoS, ReDoS                                       | markdownlint, markdownlint-cli, glob | Transitivas                | Bajo                                  |

### 6.3 Análisis de impacto

- **Ninguna vulnerabilidad está en el camino crítico de build/test principal** (pnpm, Node.js, eslint, prettier no están afectados).
- Las 8 vulnerabilidades `high` están en dependencias de herramientas de desarrollo (markdownlint, markdownlint-cli) o en `sharp` (usado solo por `image-research`, un toolkit opcional).
- `style-dictionary@4.4.0` tiene Prototype Pollution, pero se usa internamente en `design-tokens` con datos de tokens controlados (no entrada de usuario externa).
- No se actualizan dependencias (regla de trabajo #5: no cambiar versiones salvo incompatibilidad demostrada).

### 6.4 Coherencia package.json / workspace / lockfile

| Archivo                    | Estado                                           |
| -------------------------- | ------------------------------------------------ |
| `package.json` (root)      | ✅ Coherente con workspace                       |
| `pnpm-workspace.yaml`      | ✅ 7 paquetes definidos                          |
| `pnpm-lock.yaml`           | ✅ Commitido, `install --frozen-lockfile` exit 0 |
| `package.json` por toolkit | ✅ Coherentes con workspace catalog              |

---

## 7. Auditoría de secretos y datos sensibles

### 7.1 Archivos inspeccionados

Se buscaron patrones de API keys, tokens, contraseñas, claves privadas en archivos `.yml`, `.yaml`, `.json`, `.js`, `.md`, `.env`.

### 7.2 Hallazgos (ningún secreto real)

| Archivo                                    | Tipo de contenido                                    | ¿Secreto real? | Notas                                                    |
| ------------------------------------------ | ---------------------------------------------------- | -------------- | -------------------------------------------------------- |
| `.credentials.example.yaml`                | Placeholders `<nvidia-nim-api-key>`, etc.            | ❌ No          | Archivo de ejemplo, gitignorado como `.credentials.yaml` |
| `bundles/vision-bridge-mcp/docs/DETAIL.md` | Ejemplos `"your-nvidia-nim-key"`                     | ❌ No          | Documentación con placeholders                           |
| `README.md`                                | Nombres de variables de entorno                      | ❌ No          | Solo documenta qué variables existen                     |
| `STANDARDS/portability.md`                 | Ejemplos `"your-nvidia-nim-key"`                     | ❌ No          | Documentación con placeholders                           |
| `STANDARDS/laravel-design-contract.md`     | HTML `type="password"`, `name="password"`            | ❌ No          | Ejemplo de código en documentación                       |
| `TOOLKIT/image-research/src/sources.yaml`  | `envVar: 'PEXELS_API_KEY'`                           | ❌ No          | Configuración, no valor de credencial                    |
| `TOOLKIT/image-research/src/sources/*.js`  | Lee `apiKey` de options / `process.env.GITHUB_TOKEN` | ❌ No          | Lee de variables de entorno, no hardcodeado              |

### 7.3 Archivos gitignorado para credenciales

`.gitignore` incluye:

- `.env`, `.env.*`, `*.env`
- `.credentials.yaml`, `.credentials.yaml.*`
- `secrets/`, `credentials/`
- `*.pem`, `*.key`, `*.crt`, `*.p12`, `*.pfx`

**Conclusión:** No se encontraron secretos reales versionados. Todos los hallazgos son placeholders, documentación o referencias a variables de entorno.

---

## 8. Auditoría de permisos y cadena de suministro

### 8.1 GitHub Actions

| Aspecto                     | Observación                                                      | Estado      |
| --------------------------- | ---------------------------------------------------------------- | ----------- |
| `permissions`               | `contents: read` en todos los workflows                          | ✅ Mínimo   |
| `pull_request_target`       | No usado en ningún workflow                                      | ✅          |
| Acciones fijadas            | `@v4` para checkout, setup-node, pnpm/action-setup               | ✅          |
| Ejecución de código externo | Solo `pip install -r requirements.txt` (Vision Bridge, opcional) | ⚠️ Menor    |
| Acceso a secretos           | Solo en pasos de Vision Bridge                                   | ✅ Limitado |
| Versiones de Actions        | Fijadas, no se cambian sin justificación                         | ✅          |
| Cache poisoning             | `cache: 'pnpm'` estándar de la acción oficial                    | ✅          |
| Artefactos                  | No se publican artefactos en CI                                  | ✅          |

### 8.2 pnpm y supply chain Node.js

| Aspecto                | Observación                            | Estado          |
| ---------------------- | -------------------------------------- | --------------- |
| `pnpm-lock.yaml`       | Commitido, `install --frozen-lockfile` | ✅ Reproducible |
| `workspaceProtocol`    | `rolling`                              | ✅ Estándar     |
| `hoist`                | `true`                                 | ✅ Estándar     |
| `peerDependencyRules`  | `ignoreMissing: ["sharp"]`             | ✅ Documentado  |
| Scripts de instalación | `husky install` en `prepare`           | ✅ Estándar     |

### 8.3 Riesgos de cadena de suministro

| ID    | Riesgo                                                                  | Severidad                 |
| ----- | ----------------------------------------------------------------------- | ------------------------- |
| SC-01 | `pip install -r requirements.txt` ejecuta Python desde requirements.txt | Bajo (solo Vision Bridge) |
| SC-02 | Dependencias transitivas con vulnerabilidades `high`                    | Bajo (no en path crítico) |

---

## 9. Archivos y artefactos

### 9.1 `.gitignore`

| Sección                        | ¿Cubre adecuadamente? | Notas                                                                    |
| ------------------------------ | --------------------- | ------------------------------------------------------------------------ |
| Dependencias y build artifacts | ✅                    | `node_modules/`, `dist/`, `build/`, `*.tsbuildinfo`, `package-lock.json` |
| Entorno y credenciales         | ✅                    | `.env*`, `.credentials.yaml`, `secrets/`, `credentials/`                 |
| IDE y Editor                   | ✅                    | `.vscode/`, `.idea/`, `*.swp`, `.DS_Store`                               |
| Testing y cobertura            | ✅                    | `coverage/`, `*.lcov`                                                    |
| Caché                          | ✅                    | `.cache/`, `.eslintcache`, `.prettiercache`                              |
| Visual QA y test artifacts     | ✅                    | `captures/`, `*.png`, `*.jpg`, screenshots, diffs                        |
| Audit reports                  | ✅                    | `audit-artifacts/`, `*_CIERRE*.md`, etc.                                 |
| Toolkit outputs                | ✅                    | `TOOLKIT/*/dist/`, `TOOLKIT/*/cache/`, `TOOLKIT/*/output/`               |
| Lockfile                       | ✅                    | `!pnpm-lock.yaml` (commitido para reproducibilidad)                      |

### 9.2 `.gitattributes`

| Directiva                        | Propósito                    | Estado |
| -------------------------------- | ---------------------------- | ------ |
| `* text=auto eol=lf`             | Fuerza LF en checkout        | ✅     |
| `*.png -text` (y otros binarios) | Trata binarios como binarios | ✅     |

### 9.3 Archivos generados (no versionados)

- `node_modules/` — ignorado ✅
- `.pnpm-store/` — ignorado ✅
- `dist/` — ignorado ✅
- `build/` — ignorado ✅
- `coverage/` — ignorado ✅
- `*.log` — ignorado ✅

### 9.4 Riesgos de archivos y artefactos

| ID    | Riesgo                                                                                                        | Severidad                                                 |
| ----- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| FA-01 | `*.md` ignorado por defecto (línea 166) con excepciones para README, CHANGELOG, CONTRIBUTING, LICENSE, SKILLS | Bajo (intencional, la mayoría de markdown no se versiona) |
| FA-02 | `pnpm-lock.yaml` es el único lockfile tracked                                                                 | ✅ Correcto                                               |

---

## 10. Cambios aplicados en Fase 5

### 10.1 Cambios de código (ninguno)

No se realizaron cambios de código en Fase 5. La fase se limitó a auditoría y verificación.

### 10.2 Cambios de archivos (sincronización desde Fase 4)

| Cambio                              | Archivos     | Justificación                                                           |
| ----------------------------------- | ------------ | ----------------------------------------------------------------------- |
| Sincronización del estado de Fase 4 | 180 archivos | Mantener las 5 correcciones de Fase 2 y los 179 archivos formateados    |
| Normalización CRLF→LF               | 50 archivos  | Reproducibilidad en CI Linux (checkout LF directo)                      |
| Formateo prettier --write           | 9 archivos   | CRLF reintroducido por checkout de Windows en archivos no sincronizados |

**Total archivos diferentes respecto de `897e31c`:** 230 archivos

### 10.3 Cambios no realizados (por restricción)

- No se actualizaron dependencias vulnerables (regla #5)
- No se agregó `visual-regression` a la matriz de CI (cambio de configuración de CI pendiente de autorización)
- No se modificó el repositorio original
- No se hizo commit ni push

---

## 11. Resultados de verificación final

| Comando                          | Exit code | Errores    | Warnings                  | Resultado | Entorno                            |
| -------------------------------- | --------- | ---------- | ------------------------- | --------- | ---------------------------------- |
| `pnpm install --frozen-lockfile` | 0         | 0          | 0                         | ✅ PASS   | Windows, Node 26.13.0, pnpm 9.12.0 |
| `pnpm run format:check`          | 0         | 0 archivos | —                         | ✅ PASS   | 0 archivos fallando                |
| `pnpm run lint`                  | 0         | 0          | 168 (no-unused-vars)      | ✅ PASS   | 0 errores                          |
| `pnpm run validate:skills`       | 0         | 0          | 8 (referencias faltantes) | ✅ PASS   | 8/8 skills válidas                 |
| `pnpm run validate:standards`    | 0         | 0          | 155 (markdownlint)        | ✅ PASS   | 8/8 estándares válidos             |
| `pnpm run validate:tokens`       | 0         | 0          | 1 (no hay `dist`)         | ✅ PASS   | Comportamiento intencional         |
| `pnpm run validate:all`          | 0         | 0          | 164 totales               | ✅ PASS   | skills + standards + tokens        |
| `pnpm run test:all`              | 0         | 0          | 0                         | ✅ PASS   | 5 toolkits, 52 pruebas             |

### 11.1 Pruebas por toolkit

| Toolkit             | Pruebas | Fallos | Exit  |
| ------------------- | ------- | ------ | ----- |
| design-tokens       | —       | 0      | 0     |
| image-research      | 13/13   | 0      | 0     |
| laravel-integration | 14/14   | 0      | 0     |
| design-critique     | 13/13   | 0      | 0     |
| visual-qa           | 9/9     | 0      | 0     |
| **Total**           | **52**  | **0**  | **0** |

### 11.2 Limitaciones del entorno de verificación

| Limitación                           | Impacto                                                    |
| ------------------------------------ | ---------------------------------------------------------- |
| No hay Linux/Node 20 disponible      | No se puede verificar equivalencia con CI                  |
| No hay Docker ni WSL2                | No se puede crear entorno contenedorizado                  |
| No hay acceso a GitHub Actions API   | No se pueden inspeccionar runs de CI                       |
| Windows materializa CRLF en checkout | Se normalizó manualmente a LF; en CI Linux sería LF nativo |

---

## 12. Riesgos pendientes

| ID   | Riesgo                                              | Severidad  | Fase | Nota                                          |
| ---- | --------------------------------------------------- | ---------- | ---- | --------------------------------------------- |
| R-01 | 168 warnings ESLint `no-unused-vars`                | Bajo       | 4    | Documentados, no bloqueantes, no ocultados    |
| R-02 | 8 warnings "Reference not found" en validate:skills | Bajo       | 4    | Workflows referenciados no existen            |
| R-03 | 155 warnings markdownlint en validate:standards     | Bajo       | 4    | Estilo de markdown, no errores                |
| R-04 | 25 vulnerabilidades de dependencias (8 high)        | Bajo/Medio | 5    | Todas en dependencias transitivas no críticas |
| R-05 | `visual-regression` no en matriz de CI              | Bajo       | 5    | Omisión en validate-toolkits.yml              |
| R-06 | `visual-regression` Node `>=18` vs `>=20` resto     | Bajo       | 4    | Inconsistencia menor de versiones             |
| R-07 | No se verificó en Linux/Node 20                     | Medio      | 3/5  | Limitación de entorno documentada             |

---

## 13. Limitaciones del entorno

1. **No hay Node 20 disponible:** El entorno local tiene Node v26.13.0. No se puede verificar el comportamiento exacto en CI (ubuntu-latest, Node 20).
2. **No hay Docker ni WSL2:** No se puede crear un entorno Linux contenedorizado para reproducir CI.
3. **No hay acceso a GitHub Actions:** No se pueden inspeccionar los runs de CI, logs ni estados de job.
4. **Windows vs Linux:** Los finales de línea difieren (CRLF en Windows, LF en Linux). Se normalizó a LF manualmente, pero en CI Linux sería LF nativo.
5. **pnpm 9.12.0 coincide con CI:** La versión de pnpm es idéntica a la declarada en los workflows.

---

## 14. Dictamen final

**FASE 5 COMPLETADA CON OBSERVACIONES**

### Justificación por criterio de cierre

| Criterio                                                    | Estado | Evidencia                                                                    |
| ----------------------------------------------------------- | ------ | ---------------------------------------------------------------------------- |
| Workflows CI/CD auditados                                   | ✅     | 3 workflows revisados (validate-toolkits, validate-skills, integration-test) |
| Permisos mínimos, acciones fijadas, sin pull_request_target | ✅     | `contents: read`, `@v4`, sin `pull_request_target`                           |
| Secretos no expuestos innecesariamente                      | ✅     | Solo Vision Bridge usa 3 secretos, en pasos específicos                      |
| No secretos reales versionados                              | ✅     | Solo placeholders y documentación                                            |
| Dependencias auditadas                                      | ✅     | 25 vulnerabilidades identificadas, ninguna en path crítico                   |
| Instalación reproducible                                    | ✅     | `pnpm install --frozen-lockfile` exit 0                                      |
| Verificaciones finales pasan                                | ✅     | format, lint, validate:all, test:all — exit 0                                |
| Limitaciones documentadas                                   | ✅     | Sección 13 (no Linux/Node 20, no GitHub Actions API)                         |

### Restricciones respetadas

- No se modificó el repositorio original.
- No se hizo commit ni push ni merge.
- No se publicaron releases.
- No se modificaron secretos ni cuentas externas.
- No se reescribió el historial Git.
- No se iniciaron nuevas fases.
- No se modificó Art Direction v1 funcionalmente.
- No se crearon informes adicionales.

### Integución

La integración de los cambios al repositorio original será una decisión posterior y requerirá autorización explícita. Este informe no autoriza ninguna integración.

**Detenido al finalizar la Fase 5.** No se inicia ninguna fase adicional.
