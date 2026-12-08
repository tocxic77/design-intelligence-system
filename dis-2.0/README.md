# DIS 2.0 — Design Intelligence System

**Repositorio:** `tocxic77/design-intelligence-system`  
**Rama de desarrollo:** `dis-2.0`  
**Línea estable:** `main` (DIS 1.x, preservada sin cambios)

## Visión

DIS 2.0 no es una colección de herramientas. Es un **director creativo digital** que trabaja junto a un programador web.

- El **director creativo** define qué construir y por qué: comprende el negocio, interpreta el brief, desarrolla la identidad visual, dirige la dirección de arte, selecciona recursos visuales y evalúa el resultado.
- El **programador web** (capacidad de ejecución de DSH o Hermes) determina cómo materializarlo técnicamente: HTML, CSS, JavaScript, componentes, rendimiento y responsive.

El programador no decide por su cuenta la identidad visual. El director creativo no asume que una decisión es buena solo porque es fácil de programar.

## Las cinco competencias del director creativo digital

| Competencia | Pregunta que resuelve |
|-------------|----------------------|
| Comprensión estratégica | ¿Qué necesita realmente este negocio? |
| Inteligencia de identidad | ¿Qué lo hace diferente y cómo debe expresarse visualmente? |
| Dirección de arte | ¿Cómo traducimos esa identidad en una experiencia estética? |
| Producción visual | ¿Qué imágenes, recursos, herramientas y técnicas necesitamos? |
| Dirección de experiencia | ¿Cómo conseguimos una experiencia armónica, memorable y coherente? |

## Regla de oro

**El brief debe gobernar todo el proceso creativo.** Cada decisión creativa debe poder responder: *"¿Por qué esta tipografía/paleta/composición? → Porque el brief dice X y esta decisión transmite eso."* Si no hay trazabilidad brief → decisión, la decisión no existe.

## Alcance de esta etapa (dis-2.0)

1. Preservar íntegramente DIS 1.x en `main`.
2. Crear la rama `dis-2.0` sin modificar `main`.
3. Documentar la nueva visión, decisiones arquitectónicas y backlog mínimo.
4. No mover, reescribir ni eliminar las ocho Skills ni los toolkits actuales.
5. No desarrollar nuevos adaptadores, instaladores ni infraestructura.
6. Preparar una propuesta acotada para incorporar una entrevista estratégica adaptativa a la metodología existente de `art-direction`.

## Estructura de la rama `dis-2.0`

```
dis-2.0/
├── README.md                      # Este archivo: visión, alcance y principios
├── ARCHITECTURE.md                # Decisiones arquitectónicas y canales de distribución
├── BACKLOG.md                     # Backlog acotado con prioridades y criterios de aceptación
└── 01-METHODOLOGY/
    └── strategic-interview.md     # Propuesta: entrevista estratégica adaptativa + integración con art-direction
```

## Próximo hito inmediato

Demostrar que DIS puede comportarse como un director creativo digital que comprende el negocio, interpreta el brief y desarrolla una identidad visual apropiada — sin reconstrucción extensa, sin nueva programación, sin desestabilizar DIS 1.x.
