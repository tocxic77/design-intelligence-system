# AGENTS.md

Contexto para agentes de IA que trabajan en este repositorio.

## Proyecto

**Repositorio:** `tocxic77/design-intelligence-system`
**Descripción:** Sistema de diseño inteligente — toolkits de diseño, skills de IA, validadores y flujos de trabajo CI/CD.
**Commit base:** `897e31c` (`ci: fix validate-toolkits workflow failures`)
**Estado actual:** Seis fases de auditoría completadas e integradas en `main`.

## Estructura principal

```
design-intelligence-system/
├── SKILLS/                 # Skills de IA (art-direction, design-critique-engine, etc.)
├── TOOLKIT/                # Toolkits de diseño (design-tokens, image-research, etc.)
├── scripts/                # Scripts de utilidad y validadores
├── STANDARDS/              # Estándares de diseño (markdown)
├── TEMPLATES/              # Plantillas (skill-template, componentes Blade)
├── demo/                   # Páginas y scripts de demostración
├── bundles/                # Vision Bridge MCP (Python)
├── test/                   # Fixtures de prueba
├── resources/views/        # Componentes Blade/HTML
├── config/                 # Configuración de revisión
└── .github/workflows/      # CI/CD (validate-toolkits, validate-skills, integration-test)
```

## Comandos disponibles (pnpm)

| Comando                          | Propósito                                                       |
| -------------------------------- | --------------------------------------------------------------- |
| `pnpm install --frozen-lockfile` | Instalar dependencias (reproducible)                            |
| `pnpm run format:check`          | Verificar estilo Prettier (0 archivos fallando)                 |
| `pnpm run lint`                  | ESLint (0 errores, warnings no-unused-vars documentados)        |
| `pnpm run validate:all`          | Ejecutar validate:skills + validate:standards + validate:tokens |
| `pnpm run test:all`              | Ejecutar pruebas de los 5 toolkits principales                  |

## Toolkits (TOOLKIT/)

| Toolkit             | Ruta                          | Pruebas         | Script principal             |
| ------------------- | ----------------------------- | --------------- | ---------------------------- |
| design-tokens       | `TOOLKIT/design-tokens`       | Sí              | `bin/build-tokens.js`        |
| image-research      | `TOOLKIT/image-research`      | 13 pruebas      | `scripts/test-sources.js`    |
| laravel-integration | `TOOLKIT/laravel-integration` | 14 pruebas      | `scripts/test-generators.js` |
| design-critique     | `TOOLKIT/design-critique`     | 13 pruebas      | `scripts/test-rubric.js`     |
| visual-qa           | `TOOLKIT/visual-qa`           | 9 pruebas       | `scripts/test-visual-qa.js`  |
| visual-regression   | `TOOLKIT/visual-regression`   | No tiene `test` | `bin/visual-regression.js`   |

## Skills (SKILLS/)

8 skills validadas por `scripts/validate-skills.js`:

- art-direction
- design-critique-engine
- design-intelligence
- design-system-architect
- image-research
- laravel-design-implementation
- ui-ux-design
- visual-qa

## Validadores (scripts/)

| Validador          | Archivo                         | Qué verifica                                                   |
| ------------------ | ------------------------------- | -------------------------------------------------------------- |
| validate:skills    | `scripts/validate-skills.js`    | Frontmatter YAML, schema JSON Schema, referencias de workflows |
| validate:standards | `scripts/validate-standards.js` | 8 estándares, secciones requeridas, markdownlint, versión      |
| validate:tokens    | `scripts/validate-tokens.js`    | Tokens DTCG contra schema, salidas de dist/                    |

## Workflows CI/CD (`.github/workflows/`)

| Workflow              | Eventos      | Jobs principales                                                         | Secretos                                                          |
| --------------------- | ------------ | ------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| validate-toolkits.yml | push/PR main | 5 toolkits en matriz (test, lint, format:check)                          | Ninguno                                                           |
| validate-skills.yml   | push/PR main | validate:skills, validate:standards, validate:tokens, lint, format:check | Ninguno                                                           |
| integration-test.yml  | push/PR main | validate:skills, 5 toolkit tests, Vision Bridge, lint                    | GOOGLE_API_KEY, NVIDIA_API_KEY, NOUS_API_KEY (solo Vision Bridge) |

## Entorno

- **CI:** ubuntu-latest, Node 20, pnpm 9.12.0
- **Local:** Windows, Node v26.13.0, pnpm 9.12.0
- **Lockfile:** `pnpm-lock.yaml` (commitido, `install --frozen-lockfile`)
- **Formato:** Prettier (endOfLine: lf, singleQuote: true, tabWidth: 2)
- **Linter:** ESLint 9 flat config (`eslint.config.js`)

## Reglas de trabajo (importante)

- No modificar Art Direction v1 funcionalmente.
- No ocultar warnings ni desactivar validadores.
- No actualizar dependencias sin analizar compatibilidad.
- No reescribir historial Git.
- No hacer push sin autorización explícita.

## Informes de auditoría

| Informe                                   | Archivo                                                      | Fase              |
| ----------------------------------------- | ------------------------------------------------------------ | ----------------- |
| Diagnóstico y línea base                  | `AUDIT_PHASE_0.md`                                           | Fase 0            |
| Reproducción de fallos CI                 | `AUDIT_PHASE_1.md`                                           | Fase 1            |
| Higiene Git y control de cambios          | `AUDIT_PHASE_2.md`, `AUDIT_PHASE_2A.md`, `AUDIT_PHASE_2B.md` | Fase 2            |
| Entorno y reproducibilidad                | `AUDIT_PHASE_3.md`                                           | Fase 3            |
| Calidad de código, validadores y toolkits | `AUDIT_PHASE_4.md`                                           | Fase 4            |
| CI/CD, seguridad y cierre                 | `AUDIT_PHASE_5.md`                                           | Fase 5            |
| Informe de integración                    | `INFORME_INTEGRACION.md`                                     | Integración final |

## Notas para agentes

- Los cambios de formato (Prettier) no alteran el comportamiento del código.
- Los 165 warnings de ESLint son todos `no-unused-vars` — documentados, no bloqueantes.
- `validate:tokens` emite warning si no existe `dist/` — comportamiento intencional.
- `visual-regression` no tiene script `test` ni está en la matriz de CI de validate-toolkits.
- No hay secretos reales versionados (solo placeholders en `.credentials.example.yaml`).
