# Design Intelligence System

## Descripción

Sistema de diseño inteligente portátil — una colección de toolkits de diseño, skills de IA, validadores y flujos de trabajo CI/CD para DSH, Hermes y agentes compatibles.

## Toolkits incluidos

| Toolkit             | Propósito                                                                 |
| ------------------- | ------------------------------------------------------------------------- |
| design-tokens       | Tokens de diseño DTCG, adaptadores CSS/Tailwind/JS, validación de salidas |
| image-research      | Búsqueda de imágenes, verificación de licencias, atribución, optimización |
| laravel-integration | Generadores de componentes Blade, Tailwind, CSS, iconos para Laravel      |
| design-critique     | Rúbrica de crítica de diseño, scoring, decisiones de auditoría            |
| visual-qa           | Inspección visual, diagnóstico, regresión con Playwright y axe-core       |
| visual-regression   | Regresión visual con comparación de píxeles                               |

## Skills incluidas

| Skill                         | Propósito                                       |
| ----------------------------- | ----------------------------------------------- |
| art-direction                 | Dirección artística completa con workflows YAML |
| design-critique-engine        | Motor de crítica de diseño con scoring          |
| design-intelligence           | Arquitectura de diseño inteligente              |
| design-system-architect       | Arquitectura de sistemas de diseño              |
| image-research                | Investigación de imágenes                       |
| laravel-design-implementación | Implementación de diseño en Laravel             |
| ui-ux-design                  | Diseño UI/UX                                    |
| visual-qa                     | QA visual                                       |

## Validadores

- `validate:skills` — Valida frontmatter YAML, schema JSON Schema y referencias de workflows
- `validate:standards` — Valida 8 estándares de diseño (secciones, markdownlint, versión)
- `validate:tokens` — Valida tokens DTCG contra schema y salidas de dist/

## Comandos principales

| Comando                          | Propósito                                          |
| -------------------------------- | -------------------------------------------------- |
| `pnpm install --frozen-lockfile` | Instalar dependencias (reproducible)               |
| `pnpm run format:check`          | Verificar estilo Prettier                          |
| `pnpm run lint`                  | ESLint (0 errores)                                 |
| `pnpm run validate:all`          | Ejecutar validadores de skills, standards y tokens |
| `pnpm run test:all`              | Ejecutar pruebas de los 5 toolkits principales     |

## Reglas de trabajo

- No modificar Art Direction v1 funcionalmente.
- No ocultar warnings ni desactivar validadores.
- No actualizar dependencias sin analizar compatibilidad.
- No reescribir historial Git.
- No hacer push sin autorización explícita.

## Informes de auditoría

Las seis fases de auditoría están documentadas en `AUDIT_PHASE_0.md` a `AUDIT_PHASE_5.md`, con el informe de integración en `INFORME_INTEGRACION.md`.

## Entorno

- CI: ubuntu-latest, Node 20, pnpm 9.12.0
- Local: Windows, Node v26.13.0, pnpm 9.12.0
- Lockfile: `pnpm-lock.yaml` (commitido, `install --frozen-lockfile`)

## Limitaciones

- No se pudo verificar en Linux/Node 20 (entorno CI real).
- 25 vulnerabilidades de dependencias documentadas (ninguna en path crítico).
- 165 warnings ESLint `no-unused-vars` documentados, no bloqueantes.
