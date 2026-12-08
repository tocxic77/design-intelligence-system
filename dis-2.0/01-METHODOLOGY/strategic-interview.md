# DIS 2.0 — Entrevista Estratégica Adaptativa

**Estado:** Propuesta de metodología (no implementada aún)  
**Rama:** `dis-2.0`  
**Competencia:** Comprensión estratégica  
**Relación con `art-direction`:** Integración sin modificar su lógica interna

---

## 1. Objetivo

Que DIS conduzca una **entrevista adaptativa** antes de invocar `art-direction`, para que el brief no sea un texto suelto entregado por el cliente, sino el resultado de una investigación guiada que descubra necesidades que el cliente no sabe expresar.

El resultado de la entrevista es un **brief estructurado** que `art-direction` recibe como entrada. `art-direction` no cambia: solo recibe un brief mejor investigado.

---

## 2. Por qué es necesario

El cliente no siempre sabe explicar qué quiere. DIS debe:

- Descubrir necesidades no expresadas mediante preguntas.
- Detectar contradicciones entre respuestas.
- Reconocer cuándo todavía no comprende suficientemente el negocio.
- Saber cuándo tiene información suficiente para detenerse.

Sin esto, `art-direction` recibe un brief incompleto o contradictorio y produce decisiones creativas sin justificación trazable.

---

## 3. Flujo propuesto (sin programación nueva ahora)

```
Pregunta inicial (contexto del negocio)
        │
        ▼
Profundización condicional según respuesta
        │
        ├─ Si hay contradicción → pregunta de clarificación
        ├─ Si hay información insuficiente → pregunta de expansión
        └─ Si hay suficiente información → criterio de parada
        │
        ▼
Entrega de brief estructurado a art-direction
```

### 3.1. Preguntas base (ejemplo, no exhaustivo)

| Área | Pregunta | Qué descubre |
|------|----------|--------------|
| Negocio | ¿Qué hace esta empresa y para quién lo hace? | Posicionamiento y público |
| Diferenciación | ¿Por qué un cliente elegiría a esta empresa y no a la competencia? | Propuesta de valor |
| Identidad | ¿Qué tres palabras deberían asociarse a esta marca tras ver el sitio? | Rasgos de identidad |
| Restricciones | ¿Qué no debe comunicar el sitio bajo ninguna circunstancia? | Límites creativos |
| Éxito | ¿Cómo sabremos dentro de 6 meses que el sitio funcionó? | Objetivos medibles |

### 3.2. Reglas de profundización (condicionales)

| Si el cliente responde... | Entonces DIS pregunta... |
|---------------------------|--------------------------|
| "Queremos transmitir confianza" | "¿Confianza en qué aspecto: seguridad de datos, experiencia del equipo, resultados comprobados?" |
| "Nos diferenciamos por calidad" | "¿Cómo se ve esa calidad en el sitio: contenido, diseño, casos de éxito, procesos?" |
| "El público es todo el mundo" | "¿Quién es el cliente ideal que genera el 80% de los ingresos?" |
| Dos respuestas contradictorias | "He notado que dijiste X y también Y. ¿Cuál tiene prioridad cuando entran en conflicto?" |

### 3.3. Criterio de parada ("información suficiente")

DIS puede detener la entrevista y entregar el brief cuando:

1. Tiene respuesta para cada área base (negocio, diferenciación, identidad, restricciones, éxito).
2. No hay contradicciones sin resolver.
3. Puede justificar por qué cada decisión creativa futura se deriva del brief.

Si no se cumple, DIS informa al usuario qué falta y solicita continuar.

---

## 4. Integración con `art-direction` (sin tocar su código)

| Paso | Qué hace DIS | Qué recibe `art-direction` |
|------|--------------|----------------------------|
| 1 | Conduce entrevista adaptativa | — |
| 2 | Detecta contradicciones y solicita clarificación | — |
| 3 | Determina criterio de parada | — |
| 4 | Genera brief estructurado | `brief.md` (entrada existente de art-direction) |
| 5 | Invoca `art-direction` con el brief | `governing-idea.md`, `direction-{A,B,C}.md`, etc. |

`art-direction` conserva íntegramente su lógica: `understand:project`, `formulate:governing-idea`, `develop:directions`, `develop:scenes`, `prepare:visual-production`, `prepare:implementation`, `evaluate:three-model`, `validate:differentiation`, `gate:approval`.

La única diferencia: su entrada `brief.md` proviene de una entrevista guiada en lugar de ser un texto entregado sin investigación previa.

---

## 5. Estructura del brief resultante

```yaml
project_id: string
version: 1
interview:
  completed: boolean
  contradictions_resolved: boolean
  sufficiency_criteria_met: boolean
  questions_asked: [id, response, follow_up]
business:
  what_it_does: string
  for_whom: string
  differentiation: string
  value_proposition: string
identity:
  three_words: [string, string, string]
  must_not_communicate: string
  success_metric: string
constraints:
  budget: string | unknown
  timeline: string | unknown
  technical: string | unknown
traceability:
  design_decision: string
  brief_source: string  # qué respuesta de la entrevista justifica esta decisión
```

---

## 6. Criterios de éxito

| Prueba | Qué valida | Criterio de éxito |
|--------|------------|-------------------|
| 1 | Brief permite decisiones creativas sin inventar información | Cada decisión de `art-direction` puede rastrearse a una respuesta del brief |
| 2 | Tres conceptos visuales realmente diferentes | Las 3 direcciones de `art-direction` son coherentes con el brief pero no variaciones de una misma plantilla |
| 3 | Identidad visual apropiada | La paleta, tipografía, composición y movimiento se justifican por los rasgos de identidad del brief |

---

## 7. Qué NO hace esta propuesta (alcance acotado)

- No desarrolla código nuevo.
- No modifica las 8 skills existentes.
- No modifica los toolkits existentes.
- No crea adaptadores, instaladores ni infraestructura.
- No implementa persistencia de entrevistas entre sesiones (futuro: D3/D7).

---

## 8. Próximo paso tras aprobación

Si esta propuesta es aceptada, se puede proceder a:
1. Validar el flujo de entrevista con un proyecto real (simulado o real).
2. Verificar que el brief resultante permite a `art-direction` tomar decisiones con trazabilidad.
3. Decidir si se implementa como código ejecutable o se mantiene como metodología guiada por el agente.
