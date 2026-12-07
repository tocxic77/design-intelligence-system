# CLAUDE.md

Contexto para Claude Code al trabajar en este repositorio.

## Proyecto

**Repositorio:** `tocxic77/design-intelligence-system`
**Descripción:** Sistema de diseño inteligente — toolkits de diseño, skills de IA, validadores y flujos de trabajo CI/CD.
**Estado:** Seis fases de auditoría completadas e integradas en `main`.

## Estructura principal

```
SKILLS/          # Skills de IA (art-direction, design-critique-engine, etc.)
TOOLKIT/         # Toolkits de diseño (design-tokens, image-research, etc.)
scripts/         # Scripts de utilidad y validadores
STANDARDS/       # Estándares de diseño (markdown)
demo/            # Páginas y scripts de demostración
bundles/         # Vision Bridge MCP (Python)
test/            # Fixtures de prueba
.github/workflows/  # CI/CD
```

## Comandos principales (pnpm)

| Comando                          | Qué hace                                               |
| -------------------------------- | ------------------------------------------------------ |
| `pnpm install --frozen-lockfile` | Instalar dependencias (reproducible)                   |
| `pnpm run format:check`          | Verificar estilo Prettier                              |
| `pnpm run lint`                  | ESLint (0 errores, warnings no-unused-vars)            |
| `pnpm run validate:all`          | validate:skills + validate:standards + validate:tokens |
| `pnpm run test:all`              | Pruebas de 5 toolkits (52 pruebas totales)             |

## Toolkits con pruebas

| Toolkit             | Ruta                          | Pruebas                      |
| ------------------- | ----------------------------- | ---------------------------- |
| design-tokens       | `TOOLKIT/design-tokens`       | Sí (build + validate-output) |
| image-research      | `TOOLKIT/image-research`      | 13/13                        |
| laravel-integration | `TOOLKIT/laravel-integration` | 14/14                        |
| design-critique     | `TOOLKIT/design-critique`     | 13/13                        |
| visual-qa           | `TOOLKIT/visual-qa`           | 9/9                          |
| visual-regression   | `TOOLKIT/visual-regression`   | No tiene script test         |

## Validadores

| Comando              | Qué verifica                                                |
| -------------------- | ----------------------------------------------------------- |
| `validate:skills`    | Frontmatter YAML, schema JSON Schema, referencias workflows |
| `validate:standards` | 8 estándares, secciones requeridas, markdownlint, versión   |
| `validate:tokens`    | Tokens DTCG contra schema, salidas de dist/                 |

## Reglas de trabajo

- No modificar Art Direction v1 funcionalmente.
- No ocultar warnings ni desactivar validadores.
- No actualizar dependencias sin analizar compatibilidad.
- No reescribir historial Git.
- No hacer push sin autorización explícita.

## Informes de auditoría

`AUDIT_PHASE_0.md` a `AUDIT_PHASE_5.md` + `INFORME_INTEGRACION.md` documentan las seis fases completadas.

## Notas

- Los warnings de ESLint son todos `no-unused-vars` (documentados, no bloqueantes).
- `validate:tokens` advierte si no existe `dist/` — comportamiento intencional.
- No hay secretos reales versionados (solo placeholders).
