# DIS 2.0 — Backlog Acotado

**Estado:** Documento de planificación  
**Rama:** `dis-2.0`  
**Regla:** Ningún ítem se desarrolla sin criterios de aceptación explícitos

---

## Cómo leer este backlog

Cada ítem tiene:
- **ID**: identificador único (D0, D1, ...)
- **Título**: qué se entrega
- **Competencia**: a cuál de las 5 pertenece (o Infra)
- **Prioridad**: Crítica / Alta / Media
- **Criterios de aceptación**: qué debe cumplirse para darlo por terminado
- **Fase**: en qué momento del plan se aborda

No se desarrolla programación nueva hasta que el método de dirección creativa demuestre producir mejores decisiones.

---

## Ítems del backlog

### D0 — Establecer espacio de trabajo DIS 2.0 (esta etapa)

| Campo | Valor |
|-------|-------|
| Título | Crear rama `dis-2.0`, estructura mínima de documentación, decisiones arquitectónicas |
| Competencia | Infra |
| Prioridad | Crítica |
| Criterios de aceptación | - Rama `dis-2.0` creada desde `main`<br>- `main` permanece intacta<br>- README.md, ARCHITECTURE.md, BACKLOG.md, 01-METHODOLOGY/strategic-interview.md creados<br>- No se modifican las 8 skills ni los toolkits<br>- No se desarrollan adaptadores, instaladores ni infraestructura |
| Fase | D0 (actual) |

### D1 — Definir visión, alcance y principios del director creativo digital

| Campo | Valor |
|-------|-------|
| Título | Documentar visión, las 5 competencias, regla de oro (brief gobierna todo) |
| Competencia | Todas |
| Prioridad | Crítica |
| Criterios de aceptación | - README.md aprobado<br>- Las 5 competencias claramente definidas<br>- Regla de oro establecida |
| Fase | D0 (completado con esta entrega) |

### D2 — Auditar las ocho skills actuales y clasificar conocimiento frente a programación

| Campo | Valor |
|-------|-------|
| Título | Matriz de capacidades por competencia (estado real vs. necesario) |
| Competencia | Todas |
| Prioridad | Alta |
| Criterios de aceptación | - Matriz publicada con 4 estados: implementado y probado / implementado pero no integrado / documentado pero no implementado / ausente o incompatible<br>- Lista de contradicciones entre código, documentación y reportes anteriores<br>- Criterio de salida: no se inicia reconstrucción hasta conocer el estado real |
| Fase | D0 (completado en fase de auditoría previa; documento de referencia) |

### D3 — Diseñar la metodología de entrevista y discovery

| Campo | Valor |
|-------|-------|
| Título | Propuesta acotada: entrevista estratégica adaptativa integrada con art-direction |
| Competencia | Comprensión estratégica |
| Prioridad | Crítica |
| Criterios de aceptación | - Documento 01-METHODOLOGY/strategic-interview.md aprobado<br>- Flujo: pregunta inicial → profundización condicional → detección de contradicciones → criterio de parada → brief estructurado<br>- Integración con art-direction sin modificar su lógica interna<br>- No requiere programación nueva ahora |
| Fase | D0 (esta entrega) |

### D4 — Diseñar dirección creativa, investigación y producción visual

| Campo | Valor |
|-------|-------|
| Título | Definir cómo se traduce brief → lenguaje visual (foto, paleta, typo, composición, movimiento, narrativa) con justificación trazable |
| Competencia | Inteligencia de identidad, Dirección de arte, Producción visual |
| Prioridad | Alta |
| Criterios de aceptación | - Pipeline de traducción breve→lenguaje visual definido<br>- Trazabilidad decisión→brief establecida<br>- Criterios de selección visual por criterio estético, no solo técnico |
| Fase | D4 |

### D5 — Definir workflows, aprobaciones y evaluación

| Campo | Valor |
|-------|-------|
| Título | Workflows declarativos, compuertas humanas, estados de evaluación (PASS/CONDITIONAL/BLOCK/INCONCLUSIVE) |
| Competencia | Dirección de experiencia |
| Prioridad | Alta |
| Criterios de aceptación | - Estados de ejecución, evaluación y aprobación separados<br>- Ninguna fase cambia a APPROVED sin autorización humana registrada<br>- Evidencia asociada a cada afirmación importante |
| Fase | D5 |

### D6 — Diseñar arquitectura multiplataforma

| Campo | Valor |
|-------|-------|
| Título | Adaptadores DSH y Hermes, contratos comunes, modelo de estados, persistencia |
| Competencia | Infra |
| Prioridad | Media |
| Criterios de aceptación | - Contratos comunes definidos<br>- Adaptadores delgados (no duplican el núcleo)<br>- Cada adaptador declara capacidades del entorno |
| Fase | D6 |

### D7 — Definir sistema de versiones, instalación, actualización y migración

| Campo | Valor |
|-------|-------|
| Título | Canales stable/preview, tags, actualizaciones explícitas y reversibles, separación producto/datos |
| Competencia | Infra |
| Prioridad | Media |
| Criterios de aceptación | - Documentado en ARCHITECTURE.md (canales, separación, modelo de actualización)<br>- Ítems futuros en BACKLOG para implementación del actualizador |
| Fase | D0 (arquitectura documentada; implementación futura) |

### D8 — Implementar y probar el primer MVP

| Campo | Valor |
|-------|-------|
| Título | MVP que demuestre: entrevista → brief → identidad visual → aprobación → implementación fiel |
| Competencia | Todas |
| Prioridad | Crítica |
| Criterios de aceptación | - Prueba 1: brief que permite decisiones creativas sin inventar información<br>- Prueba 2: tres conceptos visuales realmente diferentes, coherentes con el brief<br>- Prueba 3: implementación que conserva la identidad aprobada |
| Fase | D8 |

---

## Ítems futuros (no en esta etapa)

| ID | Título | Motivo de aplazamiento |
|----|--------|----------------------|
| U1 | Implementar actualizador de DIS (manifiestos, detección de versión, rollback) | Requiere producto que actualizar primero |
| U2 | Desarrollar adaptador DSH real (más allá del symlink actual) | Requiere confirmación de capacidades de DSH |
| U3 | Desarrollar adaptador Hermes real | Requiere confirmación de capacidades de Hermes |
| U4 | Integrar generación IA de imágenes (Midjourney, DALL-E, Flux) | Requiere APIs y selección por criterio estético |
| U5 | Integrar Figma MCP (edición y composición) | Requiere configuración de Figma MCP |
| U6 | Añadir dimensión Motion/Animation a la evaluación crítica | Requiere extensión de la rúbrica de critique |
| U7 | Construir métrica de memorabilidad | Requiere definición de criterio medible |

---

## Criterios de salida globales

Ningún ítem se da por terminado sin:
1. Criterios de aceptación cumplidos.
2. Evidencia de que el método produce mejores decisiones creativas (no solo más código).
3. Verificación de que `main` (DIS 1.x) permanece intacta y operativa.
