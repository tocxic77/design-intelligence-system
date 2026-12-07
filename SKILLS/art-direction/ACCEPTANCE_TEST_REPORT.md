# Art Direction v1 — Prueba de Aceptación Real

**Proyecto de prueba:** SolarCo (marketplace solar residencial)  
**Fecha:** 2026-12-06  
**Skill location:** `SKILLS/art-direction/`  
**Outputs:** `SKILLS/art-direction/PROJECT_SYSTEMS/test-acceptance/`

---

## 1. Auditoría Puntual

| Capacidad                                      | Estado       | Evidencia                                                                                                                    |
| ---------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Invocable desde Hermes (CLI)                   | ✅ FUNCIONA  | `node bin/art-direction.js --help` muestra 8 comandos                                                                        |
| 8 comandos documentados                        | ✅ FUNCIONA  | run, direction, scenes, visual-production, implementation, evaluate, validate, status                                        |
| API programática                               | ✅ FUNCIONA  | `import { ARCHETYPES, generateProjectTokens, ... } from './src/index.js'`                                                    |
| Outputs generados correctamente                | ✅ FUNCIONA  | 27 archivos por prueba (9 por dirección × 3)                                                                                 |
| Integración design-tokens                      | ⚠️ PARCIAL   | Path mismatch: art-direction usa `SKILLS/art-direction/PROJECT_SYSTEMS/` pero design-tokens busca en `PROJECT_SYSTEMS/` raíz |
| Integración ui-ux-design / laravel / visual-qa | ✅ DECLARADA | Checklist referencia comandos correctos                                                                                      |
| Validaciones (blur, grayscale, competitor)     | ⚠️ MOCK      | Siempre devuelven PASS/6 attributes — requiere juicio humano real                                                            |

---

## 2. Prueba Conversacional (sin `--skip-approval`)

### Flujo ejecutado:

```bash
node bin/art-direction.js run --project=test-acceptance --directions=3
```

### Resultados por etapa:

| Etapa                                   | Qué pasó                                                                                                                                                   | Funciona realmente                           | Requiere intervención humana                                                         |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------ |
| 1. Comprender proyecto                  | Lee `brief.md` existente                                                                                                                                   | ✅ Sí                                        | —                                                                                    |
| 2. Identificar intención/objetivos      | Genera `governing-idea.md` vacío (template)                                                                                                                | ⚠️ Estructura sí, contenido no               | **SÍ** — Humano debe escribir statement, rationale, pillars                          |
| 3. Proponer 3 direcciones diferenciadas | Genera 3 direcciones PERO idénticas (todas usan primer arquetype, ramp, accent, tipografía)                                                                | ⚠️ Estructura sí, diferenciación no          | **SÍ** — Humano debe elegir arquetype/ramp/accent/tipografía DISTINTOS por dirección |
| 4. Explicar diferencias                 | CLI muestra resumen en approval gate                                                                                                                       | ✅ Estructura                                | **SÍ** — Agente debe articular diferencias narrativas                                |
| 5. Esperar decisión usuario             | `humanApprovalGate()` auto-aprueba con mensaje "[Auto-approving for CLI demo]"                                                                             | ⚠️ Gate existe, pero no pausa real           | **SÍ** — Agente Hermes debe pausar y esperar confirmación explícita                  |
| 6. Desarrollar dirección aprobada       | Ejecuta scenes + visual-production + implementation                                                                                                        | ✅ Sí (si approved=true)                     | —                                                                                    |
| 7. Definir escenas (7 campos)           | Genera `scenes-{id}.md` con 7 campos vacíos (narrativeIntent, composition, atmosphere, materiality, focalPoint, gesture, transition, responsiveAdaptation) | ✅ Estructura completa                       | **SÍ** — Humano debe rellenar cada campo por escena                                  |
| 8. Generar prompts visuales             | Genera `visual-production-{id}.md` con prompts ChatGPT + Gemini por escena                                                                                 | ✅ Prompts generados                         | **SÍ** — Subject, lighting, mood requieren input humano                              |
| 9. Preparar implementación              | Genera tokens.dtcg.json, component-tokens.dtcg.json, tailwind.js, checklist                                                                                | ✅ Sí                                        | —                                                                                    |
| 10. Evaluación 3 modelos                | Genera `evaluation-{id}.md` con 3 tablas separadas (Spirit, Craft, Technical) — scores en 0                                                                | ✅ Estructura correcta (sin score compuesto) | **SÍ** — Experto debe puntuación 1-5 por criterio                                    |

### Hallazgo crítico: **Las 3 direcciones son idénticas**

El CLI usa `ARCHETYPES[0]`, `NEUTRAL_RAMPS[0]`, `ACCENT_RECOMMENDATIONS[0]`, `FONT_STRATEGIES[0]` por defecto. Para diferenciación real, el agente Hermes debe:

1. Presentar las 8 opciones de arquetipo y guiar selección distinta por dirección
2. Presentar 5 neutral ramps con rationale
3. Presentar 6 acentos con harmonics y accesibilidad
4. Presentar 6 estrategias tipográficas
5. Definir signature elements por dirección

---

## 3. Verificación Específica: Scene Direction

### Moments definidos por defecto:

| Moment  | Tipo                  | Trigger         | User Goal         | Emotional Target |
| ------- | --------------------- | --------------- | ----------------- | ---------------- |
| `hero`  | **Narrativo** (HERO)  | First visit     | Understand value  | Trust            |
| `empty` | **Estado UI** (EMPTY) | No data         | Take first action | Encouragement    |
| `error` | **Estado UI** (ERROR) | Something fails | Recover           | Reassurance      |

### Estructura de escena (7 campos obligatorios) — ✅ PRESENTE:

1. `narrativeIntent` — ✅
2. `composition` — ✅
3. `atmosphere` — ✅
4. `materiality` — ✅
5. `focalPoint` — ✅
6. `gesture` — ✅
7. `transition` — ✅
8. `responsiveAdaptation` — ✅

### Diferenciación HERO/EVIDENCIA/GESTO vs EMPTY/ERROR:

- **El skill SÍ distingue conceptualmente:** Los moments tienen `trigger`, `userGoal`, `emotionalTarget` que definen su naturaleza
- **El CLI NO permite configurarlos:** Hardcodea hero/empty/error
- **Para uso real:** El agente debe reemplazar el array `moments` en `direction-{id}.json` ANTES de ejecutar `scenes` command con los moments narrativos del proyecto (ej. HERO, EVIDENCIA, GESTO, DECISIÓN, CELEBRACIÓN) y estados UI (EMPTY, ERROR, LOADING, SUCCESS)

### Veredicto Scene Direction: **APTO CON LIMITACIONES**

- Estructura completa y correcta
- Requiere intervención humana para definir moments del proyecto
- No confundir: el skill soporta ambos tipos, pero el CLI no los configura

---

## 4. Capacidades que FUNCIONAN REALMENTE (sin intervención)

| Capacidad                                     | Comando                    | Output                                                                                                                                                      |
| --------------------------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Leer/crear brief                              | `run`, `direction`         | `brief.md`                                                                                                                                                  |
| Generar estructura governing idea             | `run`                      | `governing-idea.md`                                                                                                                                         |
| Generar 3 direcciones (estructura)            | `run`, `direction`         | `direction-{a,b,c}.json/.md`                                                                                                                                |
| Generar Scene Direction (estructura 7 campos) | `run`, `scenes`            | `scenes-{a,b,c}.md`                                                                                                                                         |
| Generar Visual Production briefs + prompts    | `run`, `visual-production` | `visual-production-{a,b,c}.md`                                                                                                                              |
| Generar token overrides DTCG                  | `run`, `implementation`    | `tokens-{a,b,c}.dtcg.json`                                                                                                                                  |
| Generar component token overrides             | `run`, `implementation`    | `component-tokens-{a,b,c}.dtcg.json`                                                                                                                        |
| Generar Tailwind config snippet               | `run`, `implementation`    | `tailwind-{a,b,c}.js`                                                                                                                                       |
| Generar implementation checklist              | `run`, `implementation`    | `implementation-checklist-{a,b,c}.md`                                                                                                                       |
| Generar evaluación 3 modelos (estructura)     | `run`, `evaluate`          | `evaluation-{a,b,c}.md`                                                                                                                                     |
| Validación diferenciación (estructura)        | `validate`                 | Consola PASS/FAIL                                                                                                                                           |
| Status del proyecto                           | `status`                   | Lista archivos + estado por dirección                                                                                                                       |
| API programática                              | `import from src/index.js` | ARCHETYPES, NEUTRAL_RAMPS, ACCENT_RECOMMENDATIONS, FONT_STRATEGIES, generateProjectTokens, validateDirection, validateDifferentiation, generateImageQueries |

---

## 5. Capacidades que REQUIEREN INTERVENCIÓN HUMANA (agente Hermes + usuario)

| Capacidad                                      | Qué hace el humano                                                                                               | Qué hace el agente                             |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Escribir brief inicial                         | ✅ Contenido completo                                                                                            | Guía estructura                                |
| Governing Idea (statement, rationale, pillars) | ✅ Decide y redacta                                                                                              | Propone borrador desde brief                   |
| Seleccionar arquetipo por dirección            | ✅ Elige de 8 opciones                                                                                           | Explica tradeoffs, recomienda                  |
| Seleccionar neutral ramp                       | ✅ Elige de 5 + rationale                                                                                        | Explica temp/character                         |
| Seleccionar accent + harmonics                 | ✅ Elige de 6 + accessibility check                                                                              | Verifica contraste AA/AAA                      |
| Seleccionar tipografía                         | ✅ Elige de 6 estrategias                                                                                        | Explica scale ratio, character                 |
| Definir signature elements                     | ✅ Corners, shadows, motion, focus                                                                               | Propone sistema coherente                      |
| Aprobar/rechazar direcciones                   | ✅ Decisión final en gate                                                                                        | Presenta comparación, no decide                |
| Definir moments del proyecto                   | ✅ Lista moments narrativos + UI states                                                                          | Diferencia HERO/EVIDENCIA/GESTO vs EMPTY/ERROR |
| Rellenar 7 campos por escena                   | ✅ Narrative intent, composition, atmosphere, materiality, focalPoint, gesture, transition, responsiveAdaptation | Estructura, sugiere desde direction            |
| Subject, lighting, mood por visual brief       | ✅ Contenido específico                                                                                          | Genera prompts optimizados                     |
| Puntuar evaluación 3 modelos (1-5)             | ✅ Juicio experto por criterio                                                                                   | Presenta rúbrica, no puntúa                    |
| Decisión final (PROCEED/CONDITIONAL/REVISE)    | ✅ Decisión de negocio                                                                                           | Sintetiza evaluación                           |

---

## 6. Fallos y Limitaciones Confirmadas

| #   | Limitación                                    | Impacto                                             | Workaround                                                                                                     |
| --- | --------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1   | **Direcciones idénticas por defecto**         | Sin diferenciación real sin intervención            | Agente guía selección distinta por dirección                                                                   |
| 2   | **Auto-approval en CLI**                      | No hay pausa real para decisión humana              | Agente Hermes pausa conversación y espera confirmación explícita                                               |
| 3   | **Moments hardcodeados** (hero/empty/error)   | No sirve para proyectos con otros moments           | Editar `direction-{id}.json` → `moments[]` antes de `scenes`                                                   |
| 4   | **Path mismatch design-tokens**               | `build:tokens` no encuentra tokens de art-direction | Copiar `tokens-{dir}.dtcg.json` → `PROJECT_SYSTEMS/{project}/tokens.dtcg.json` o ajustar ruta en design-tokens |
| 5   | **Validación diferenciación es mock**         | Siempre PASS, no valida realmente                   | Juicio humano + herramientas externas (blur/grayscale en imágenes reales)                                      |
| 6   | **Scores evaluación en 0**                    | Recomendación siempre REVISE                        | Experto puntúa 1-5 tras revisar outputs                                                                        |
| 7   | **Governing idea vacía**                      | Template sin contenido                              | Agente redacta borrador desde brief para aprobación                                                            |
| 8   | **Campos escena vacíos (TBD)**                | Prompts visuales genéricos                          | Humano rellena antes de `visual-production`                                                                    |
| 9   | **Sin persistencia de estado entre sesiones** | Cada comando es stateless                           | Archivos JSON/MD son la fuente de verdad                                                                       |
| 10  | **Checklist usa project name = direction ID** | `pnpm build:tokens --project=a` falla               | Ajustar project name en checklist o renombrar directorio                                                       |

---

## 7. Veredicto Final

### **APTO CON LIMITACIONES**

**Justificación:**

- ✅ El CLI ejecuta todas las fases y genera todos los archivos especificados en SKILL.md
- ✅ La estructura de datos es correcta (direcciones, scenes, visual briefs, tokens, evaluación 3-modelos)
- ✅ La API programática expone todos los catálogos y generadores necesarios
- ✅ Scene Direction distingue conceptualmente momentos narrativos vs estados UI
- ✅ Integración con stack DSH declarada y comandos correctos en checklist

**Limitaciones que impiden uso "llave en mano":**

1. **Diferenciación automática ausente** — Requiere guía conversacional del agente para elegir arquetipos/ramps/acentos/tipografías distintos
2. **Approval gate simulado** — El agente Hermes debe implementar la pausa real
3. **Moments no configurables via CLI** — Requieren edición manual de JSON o agente que los defina
4. **Path mismatch con design-tokens** — Requiere paso manual de copia/ajuste de ruta
5. **Validaciones y evaluaciones son plantillas** — Requieren juicio experto humano

---

## 8. Instrucción Exacta de Invocación desde Hermes

```markdown
## Invocar Art Direction v1 desde Hermes

**Para proyecto nuevo:**

1. Crear brief en `SKILLS/art-direction/PROJECT_SYSTEMS/{project}/brief.md`
2. Ejecutar: `node SKILLS/art-direction/bin/art-direction.js run --project={project} --directions=3`
3. **PAUSA OBLIGATORIA:** Leer las 3 direcciones generadas en `direction-{a,b,c}.md`
4. Guiar al usuario para:
   - Aprobar/rechazar cada dirección
   - Si rechaza: editar `direction-{id}.json` con nuevo arquetype/ramp/accent/tipografía y re-ejecutar `direction` command
   - Definir `moments[]` del proyecto en `direction-{id}.json` (reemplazar hero/empty/error)
5. Ejecutar: `node SKILLS/art-direction/bin/art-direction.js scenes --project={project} --direction={A|B|C}`
6. Usuario rellena 7 campos por escena en `scenes-{id}.md`
7. Ejecutar: `node SKILLS/art-direction/bin/art-direction.js visual-production --project={project} --direction={A|B|C}`
8. Usuario completa subject/lighting/mood en `visual-production-{id}.md` y genera imágenes en ChatGPT/Gemini Web UI
9. Ejecutar: `node SKILLS/art-direction/bin/art-direction.js implementation --project={project} --direction={A|B|C}`
10. **INTEGRACIÓN:** Copiar `tokens-{dir}.dtcg.json` → `PROJECT_SYSTEMS/{project}/tokens.dtcg.json` y ejecutar `pnpm build:tokens --project={project} --level=all`
11. Ejecutar: `node SKILLS/art-direction/bin/art-direction.js evaluate --project={project} --directions={A,B,C}`
12. Experto puntúa 1-5 cada criterio en `evaluation-{id}.md`
13. Decisión: PROCEED / CONDITIONAL / REVISE

**Comandos individuales disponibles:**

- `direction` — Solo una dirección + scenes + visual + implementation
- `scenes` — Solo Scene Direction para dirección existente
- `visual-production` — Solo prompts para dirección existente
- `implementation` — Solo specs para dirección existente
- `evaluate` — Solo evaluación 3 modelos
- `validate` — Solo validación diferenciación
- `status` — Estado del proyecto
```

---

## 9. Próximos Pasos (requieren autorización v2)

1. **Conversational selection flow** — Agente guía selección arquetype/ramp/accent/tipografía con tradeoffs
2. **Real approval gate** — Pausa real con confirmación explícita usuario
3. **Moments configurables** -- `--moments=HERO,EVIDENCIA,GESTO,EMPTY,ERROR` o similar
4. **Path unificado** — Single source of truth en `PROJECT_SYSTEMS/` raíz
5. **Validación real** — Integración con image-research para blur/grayscale test automatizado
6. **Evaluación asistida** — design-critique para sugerir scores iniciales
7. **State persistence** — Sesión continua entre comandos

---

**Art Direction v1 — CERRADA**  
_Esperando autorización para v2_
