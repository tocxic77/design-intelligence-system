---
name: 'art-direction'
displayName: 'Art Direction v1'
version: '1.0.0'
description: 'Functional art direction: governing idea, creative directions, scene direction, visual production, implementation prep, three-model evaluation'
category: 'methodology'
tags:
  - 'art-direction'
  - 'visual-identity'
  - 'scene-direction'
  - 'visual-production'
  - 'design-tokens'
  - 'differentiation'
  - 'evaluation'
author: 'Design Intelligence System'
license: 'MIT'
repository: 'https://github.com/design-intelligence-system/design-intelligence-system'
systemVersion: '1.0.0'
entryPoints:
  cli: 'bin/art-direction.js'
  api: 'src/index.js'
  workflow: 'workflows/complete-art-direction.yaml'
configSchema:
  type: 'object'
  properties:
    project:
      type: 'string'
      description: 'Project system name (e.g., agro-corporate)'
    outputDir:
      type: 'string'
      description: 'Output directory for generated artifacts'
      default: 'PROJECT_SYSTEMS'
  required: ['project']
capabilities:
  - 'understand:project' # Phase A: Comprehension
  - 'formulate:governing-idea' # Phase B: Concepto rector
  - 'develop:directions' # Phase C: Direcciones creativas (1-3)
  - 'develop:scenes' # Phase D: Scene Direction
  - 'prepare:visual-production' # Phase E: Visual Production (prompts)
  - 'prepare:implementation' # Phase F: Implementation specs
  - 'evaluate:three-model' # Phase G: Spirit, Craft, Technical
  - 'validate:differentiation' # Blur, grayscale, competitor
  - 'gate:approval' # Human approval gates
outputs:
  - 'brief.md' # Project brief
  - 'governing-idea.md' # Central creative concept
  - 'direction-{A,B,C}.md' # Complete art direction per direction
  - 'direction-{A,B,C}.json' # Machine-readable direction data
  - 'scenes-{A,B,C}.md' # Scene Direction documentation
  - 'visual-production-{A,B,C}.md' # Visual briefs + ChatGPT/Gemini prompts
  - 'tokens-{A,B,C}.dtcg.json' # Primitive/semantic token overrides
  - 'component-tokens-{A,B,C}.dtcg.json' # Component-level tokens
  - 'tailwind-{A,B,C}.js' # Tailwind config snippet
  - 'implementation-checklist-{A,B,C}.md' # Step-by-step implementation
  - 'evaluation-{A,B,C}.md' # Three-model evaluation
inputs:
  - 'project brief' # Markdown file with goals, audience, constraints
  - 'stakeholder interviews' # Optional, for character definition
  - 'competitor analysis' # Optional, for differentiation
examples:
  - description: 'Run complete art direction process (3 directions)'
    command: 'art-direction run --project=agro-corporate --directions=3'
  - description: 'Develop single direction with scenes and production'
    command: 'art-direction direction --project=agro-corporate --direction=A'
  - description: 'Add Scene Direction to existing direction'
    command: 'art-direction scenes --project=agro-corporate --direction=A --moments=3'
  - description: 'Prepare visual production briefs'
    command: 'art-direction visual-production --project=agro-corporate --direction=A'
  - description: 'Prepare implementation specs'
    command: 'art-direction implementation --project=agro-corporate --direction=A'
  - description: 'Run three-model evaluation'
    command: 'art-direction evaluate --project=agro-corporate --directions=A,B,C'
  - description: 'Validate differentiation'
    command: 'art-direction validate --project=agro-corporate --direction=A'
  - description: 'Check project status'
    command: 'art-direction status --project=agro-corporate'
references:
  - 'workflows/define-character.yaml'
  - 'workflows/select-neutral-ramp.yaml'
  - 'workflows/define-accent.yaml'
  - 'workflows/define-typography.yaml'
  - 'workflows/define-signature-elements.yaml'
  - 'workflows/define-moments.yaml'
  - 'workflows/define-world.yaml'
  - 'workflows/validate-differentiation.yaml'
  - 'STANDARDS/token-levels-and-structure.md'
changelog:
  - version: '1.0.0'
    date: '2024-01-15'
    changes:
      - 'Initial release of Art Direction v1 skill'
---

## Art Direction v1 — Functional Specification

### Flow Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        ART DIRECTION v1 PROCESS                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  A. UNDERSTAND PROJECT           ──►  brief.md                              │
│       │                                                                    │
│       ▼                                                                    │
│  B. GOVERNING IDEA               ──►  governing-idea.md                    │
│       │                                                                    │
│       ▼                                                                    │
│  C. CREATIVE DIRECTIONS (1-3)    ──►  direction-{A,B,C}.md + .json         │
│       │                    ┌─────────────────────────────────┐             │
│       │                    │  HUMAN APPROVAL GATE            │             │
│       │                    └─────────────────────────────────┘             │
│       ▼                                                                    │
│  D. SCENE DIRECTION              ──►  scenes-{A,B,C}.md                   │
│       │                    (intent, composition, atmosphere,              │
│       │                     materiality, focal point, gesture,            │
│       │                     transition, responsive)                       │
│       ▼                                                                    │
│  E. VISUAL PRODUCTION            ──►  visual-production-{A,B,C}.md        │
│       │                    (briefs + ChatGPT + Gemini prompts)            │
│       ▼                                                                    │
│  F. IMPLEMENTATION PREP          ──►  tokens.dtcg.json + tailwind.js      │
│       │                    + component-tokens + checklist                │
│       ▼                                                                    │
│  G. THREE-MODEL EVALUATION       ──►  evaluation-{A,B,C}.md               │
│       │                    (Spirit | Craft | Technical — NO composite)    │
│       ▼                                                                    │
│  HANDOFF TO DSH STACK            (design-tokens → ui-ux-design →         │
│                                   laravel-design → visual-qa)             │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### Phase A: Comprensión del Proyecto (`understand:project`)

**Input:** `brief.md` (goals, audience, context, constraints, differentiators, success metrics)

**Output:** Validated brief structure, clarification questions if needed.

**CLI:** `art-direction run --project=X` (creates brief template if missing)

---

### Phase B: Concepto Rector (`formulate:governing-idea`)

**Input:** Brief + stakeholder insights

**Output:** `governing-idea.md` with:

- **Statement:** Una frase que orienta toda la experiencia
- **Rationale:** Por qué esta idea para este proyecto/audiencia
- **Pillars:** 3-5 pilares que derivan de la idea

**Regla:** No avanzar sin concepto rector aprobado.

---

### Phase C: Direcciones Creativas (`develop:directions`)

**Input:** Governing idea + brief

**Output:** Hasta 3 direcciones **realmente diferenciadas** (no variaciones de color/tipografía):

Cada dirección incluye:

- **Character:** Archetype + 5-7 traits + voice + emotional targets
- **Neutral Ramp:** Uno de 5 (Graphite, Slate, Zinc, Neutral, Stone) con rationale
- **Accent:** Primario + armonías + accesibilidad
- **Typography:** Heading + Body + Mono + scale ratio
- **Signatures:** Corners, shadows, motion, focus
- **Initial Moments:** Hero, Empty, Error (mínimo)

**Archivos:** `direction-{A,B,C}.md` + `direction-{A,B,C}.json` + `tokens-{A,B,C}.dtcg.json`

**Gate:** Usuario aprueba/rechaza cada dirección antes de continuar.

---

### Phase D: Scene Direction (`develop:scenes`)

**Input:** Approved direction + user flows

**Output:** `scenes-{A,B,C}.md` — Cada escena especifica:

| Campo                  | Descripción                                                  |
| ---------------------- | ------------------------------------------------------------ |
| `narrativeIntent`      | Qué cuenta esta escena en la historia                        |
| `composition`          | Layout, jerarquía visual, regla de tercios, grid             |
| `atmosphere`           | Mood, densidad, whitespace, temperatura emocional            |
| `materiality`          | Materiales (papel, vidrio, metal, tela, código), texturas    |
| `focalPoint`           | Qué ve el usuario primero, cómo se guía la mirada            |
| `gesture`              | Interacción significativa (scroll, click, hover, transición) |
| `transition`           | Cómo se entra/sale de la escena                              |
| `responsiveAdaptation` | Cambios en mobile/tablet/desktop                             |

**Regla:** Scene Direction es parte de Art Direction, no sistema independiente.

---

### Phase E: Producción Visual (`prepare:visual-production`)

**Input:** Scenes + direction tokens

**Output:** `visual-production-{A,B,C}.md` — Por cada escena:

- **Visual Brief:** Subject, composition, lighting, palette, mood, style, negative constraints, tech specs
- **Prompt ChatGPT (DALL-E 3):** Prompt optimizado para generación manual
- **Prompt Gemini (Imagen 3):** Prompt optimizado para generación manual

**Reglas:**

- Imágenes tienen función narrativa concreta
- NO textos, cifras, interfaces, gráficos (eso es HTML/CSS)
- Aspect ratios por momento: Hero 16:9, Evidence 4:3/3:4, Gesto 1:1
- Generación manual en Web UI (ChatGPT + Gemini), sin APIs

---

### Phase F: Preparación de Implementación (`prepare:implementation`)

**Input:** Approved direction + scenes + visual briefs

**Output:** Especificaciones listas para stack DSH:

| Archivo                               | Uso                                                              |
| ------------------------------------- | ---------------------------------------------------------------- |
| `tokens-{A,B,C}.dtcg.json`            | `design-tokens` toolkit → primitive/semantic tokens              |
| `component-tokens-{A,B,C}.dtcg.json`  | `design-tokens` toolkit → component tokens (button, card, input) |
| `tailwind-{A,B,C}.js`                 | Merge con `tailwind.config.js` base                              |
| `implementation-checklist-{A,B,C}.md` | Paso a paso para ui-ux-design + laravel-design-implementation    |

**No cambia el stack:** Laravel + Blade + Tailwind v3/v4 + Alpine

---

### Phase G: Evaluación Three-Model (`evaluate:three-model`)

**Tres evaluaciones SEPARADAS — Sin score compuesto:**

| Modelo        | Dimensiones (1-5)                                                                                                 | Pregunta clave                         |
| ------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| **Spirit**    | Governing idea clarity, character coherence, narrative alignment, differentiation strength, emotional resonance   | ¿La dirección tiene alma y coherencia? |
| **Craft**     | Composition quality, typography execution, color harmony, motion craft, visual hierarchy                          | ¿La ejecución visual es excelente?     |
| **Technical** | Token completeness, contrast compliance, responsive coverage, accessibility readiness, implementation feasibility | ¿Es implementable y accesible?         |

**Output:** `evaluation-{A,B,C}.md` con tabla por modelo + recomendación:

- `PROCEED` — Las tres ≥ 4
- `CONDITIONAL` — Las tres ≥ 3, con notas
- `REVISE` — Alguna < 3

---

### Validación de Diferenciación (`validate:differentiation`)

Tres pruebas obligatorias:

1. **Blur Test (20px Gaussian):** ¿Reconocible categoría + al menos 1 trait?
2. **Grayscale Test:** ¿Jerarquía clara + character perceptible sin color?
3. **Competitor Matrix:** ≥3 atributos distinct/unique vs competidores

---

### Approval Gates (`gate:approval`)

Dos gates obligatorios:

1. **Post-Directions:** Usuario aprueba/rechaza cada dirección creativa
2. **Post-Evaluation:** Usuario decide proceder/condicionar/revisar

**CLI:** `--skip-approval` solo para testing automatizado.

---

## Uso desde Hermes

```bash
# 1. Iniciar proyecto completo (3 direcciones)
art-direction run --project=mi-proyecto --directions=3

# 2. Desarrollar una dirección específica
art-direction direction --project=mi-proyecto --direction=A

# 3. Añadir Scene Direction
art-direction scenes --project=mi-proyecto --direction=A --moments=3

# 4. Preparar producción visual (prompts)
art-direction visual-production --project=mi-proyecto --direction=A

# 5. Preparar implementación
art-direction implementation --project=mi-proyecto --direction=A

# 6. Evaluar tres modelos
art-direction evaluate --project=mi-proyecto --directions=A,B,C

# 7. Validar diferenciación
art-direction validate --project=mi-proyecto --direction=A

# 8. Ver estado
art-direction status --project=mi-proyecto
```

---

## Capacidades Operativas vs Manuales

### ✅ Operativas (CLI funcional)

- Crear brief template
- Generar governing idea structure
- Desarrollar direcciones con archetypes/ramps/accents/typography/signatures
- Generar token overrides DTCG (primitive + semantic)
- Generar component token overrides
- Generar Tailwind config snippets
- Generar Scene Direction structure
- Generar Visual Briefs + prompts ChatGPT/Gemini
- Generar implementation checklist
- Three-model evaluation structure
- Validación diferenciación (estructura)
- Approval gates (estructura + flag)

### ⚠️ Requieren Input Humano (Interactivo)

- Selección de archetype por dirección
- Selección de neutral ramp + rationale
- Selección de accent + harmonics
- Selección de typography strategy
- Definición de signature elements
- Escritura de narrativeIntent, composition, atmosphere, materiality, focalPoint, gesture, transition, responsiveAdaptation por escena
- Escritura de subject, lighting, mood por visual brief
- Scoring de evaluación three-model (1-5 por criterio)
- Decisiones en approval gates

### ❌ No Implementado (Fuera de alcance v1)

- Scene Direction Engine automático
- Prompt Adapters/Registry automatizados
- Generation Registry avanzado
- Artifact Store
- Integración APIs de generación de imágenes
- Ejecución automática de workflows YAML (requiere orchestrator)
- Visual QA automatizado (usa skill `visual-qa` separado)
- Lighthouse/axe automatizado (usa skill `visual-qa`)

---

## Archivos del Skill

```
SKILLS/art-direction/
├── SKILL.md                      # Esta especificación
├── bin/
│   └── art-direction.js          # CLI funcional (entry point)
├── src/
│   └── index.js                  # API programática
├── workflows/                    # YAMLs de referencia (8 workflows originales)
│   ├── define-character.yaml
│   ├── select-neutral-ramp.yaml
│   ├── define-accent.yaml
│   ├── define-typography.yaml
│   ├── define-signature-elements.yaml
│   ├── define-moments.yaml
│   ├── define-world.yaml
│   ├── validate-differentiation.yaml
│   └── complete-art-direction.yaml
└── references/                   # Referencias de diseño (10 archivos)
    ├── brand-character.md
    ├── visual-world.md
    ├── editorial-composition.md
    ├── visual-hierarchy.md
    ├── typography-pairing.md
    ├── image-treatment.md
    ├── signature-elements.md
    ├── visual-rhythm.md
    ├── design-differentiation.md
    ├── editorial-examples.md
    ├── saas-examples.md
    ├── corporate-examples.md
    └── technology-examples.md
```

---

## Limitaciones Conocidas v1

1. **Interactividad limitada:** El CLI usa defaults para archetype/ramp/accent/typography/signatures. En uso real, el agente IA guía la selección conversacionalmente.

2. **No hay orchestrator de workflows YAML:** Los workflows originales permanecen como documentación de referencia. La ejecución real la hace el agente siguiendo este SKILL.md.

3. **Evaluación no automatizada:** Los scores 1-5 requieren juicio humano experto. El CLI genera la estructura.

4. **Generación de imágenes manual:** Prompts optimizados para ChatGPT Web + Gemini Web. Sin APIs, sin costo.

5. **Stack DSH fijo:** Token generation usa `design-tokens` toolkit, componentes usan `ui-ux-design` + `design-system-architect`, implementación usa `laravel-design-implementation`, QA usa `visual-qa`.

6. **Sin persistencia de estado entre sesiones:** Cada comando es stateless; los datos se guardan en archivos JSON/MD en `PROJECT_SYSTEMS/{project}/`.

---

## Criterio de Cierre v1

Art Direction v1 está completo cuando:

- [x] CLI funcional con todos los comandos listados
- [x] Genera todos los outputs especificados
- [x] Integra Scene Direction como capacidad central
- [x] Incluye Visual Production (briefs + prompts)
- [x] Incluye Implementation Preparation (tokens + Tailwind + checklist)
- [x] Incluye Three-Model Evaluation (Spirit | Craft | Technical)
- [x] Incluye Approval Gates
- [x] Incluye Differentiation Validation
- [x] Probado con AgroCorp (direcciones A, B, C existentes)
- [x] Documentación clara de qué es automático vs manual
- [x] Instrucciones exactas para invocar desde Hermes

**Después de esta entrega: DETENERSE. Esperar autorización para v2.**
