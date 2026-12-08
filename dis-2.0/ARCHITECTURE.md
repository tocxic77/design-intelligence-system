# DIS 2.0 — Decisiones Arquitectónicas

**Estado:** Documento de diseño (no implementado aún)  
**Rama:** `dis-2.0`  
**Relación con `main`:** `main` preserva DIS 1.x sin cambios

---

## 1. Principios arquitectónicos obligatorios

| Principio | Aplicación en DIS 2.0 |
|-----------|----------------------|
| Núcleo independiente | No depende de APIs exclusivas de DSH o Hermes |
| Contratos explícitos | Toda operación tiene entradas, salidas y errores definidos |
| Estado persistente | Las decisiones sobreviven al cierre de la sesión |
| Aprobación humana | Ninguna aprobación se infiere de una respuesta del agente |
| Ejecución controlada | Las herramientas no gobiernan el workflow |
| Evidencia verificable | Toda evaluación declara qué comprobó y cómo |
| Fallo seguro | Un error no se convierte en un resultado válido |
| Migración gradual | Se conserva lo que funciona y se reemplaza lo defectuoso |
| Portabilidad | Un mismo caso se comporta equivalentemente en ambos entornos |

---

## 2. Dos roles, un sistema

**Director creativo digital (DIS)** — rol principal
- Entrevista al cliente y descubre necesidades que este no sabe expresar.
- Comprende identidad, posicionamiento y diferenciación.
- Investiga competidores, referentes y tendencias.
- Define concepto, narrativa y dirección de arte.
- Selecciona o genera recursos visuales.
- Diseña composición, jerarquía, ritmo y movimiento.
- Evalúa el resultado desde la perspectiva del usuario y la identidad.
- Justifica sus decisiones y solicita aprobación.

**Programador web** — capacidad de ejecución de cada runtime
- Define arquitectura técnica.
- Implementa HTML, CSS, JavaScript y componentes.
- Integra imágenes, animaciones e interacciones.
- Optimiza rendimiento y responsive.
- Respeta el diseño aprobado.

---

## 3. Arquitectura lógica

```
┌─────────────────────────────────────────────────────────────┐
│              DIS — DIRECTOR CREATIVO DIGITAL                 │
│  (núcleo metodológico: comprende → decide → dirige → evalúa) │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│ COMPRENDER    │    │   DIRIGIR     │    │  EVALUAR      │
│ (Strategy +   │    │  (Art Dir. +  │    │  (Critique +  │
│  Research)    │    │  Visual Prod) │    │  Experience)  │
└───────────────┘    └───────────────┘    └───────────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│          CAPA DE EJECUCIÓN (programador web de cada runtime) │
│  DSH Adapter → HTML/CSS/JS/Componentes/Performance/Responsive│
│  Hermes Adapter → mismo contrato, mismo resultado            │
└─────────────────────────────────────────────────────────────┘
```

El núcleo metodológico no debe ser otra skill que le diga al agente qué hacer. Debe tener mecanismos verificables para controlar qué se puede ejecutar y cuándo.

---

## 4. Canales de distribución y actualización

### 4.1. Dos canales

| Canal | Origen | Propósito |
|-------|--------|-----------|
| `stable` | Versiones publicadas mediante tags Git (por ejemplo, `v1.2.0`) | Línea estable para instalaciones productivas |
| `preview` | Rama de desarrollo `dis-2.0` | Versiones de prueba para validar nuevas capacidades |

### 4.2. Separación entre desarrollo, versiones e instalaciones

1. `main` se mantiene como línea estable de DIS 1.x.
2. `dis-2.0` es una rama de desarrollo independiente, creada desde `main`.
3. Las instalaciones de DSH y Hermes **no deben seguir automáticamente una rama Git** ni cambiar de branch para actualizar.
4. Cada instalación debe poder identificar:
   - Su plataforma (DSH o Hermes).
   - Su canal (`stable` o `preview`).
   - Su versión instalada.
   - La versión disponible para actualizar.
5. Las actualizaciones deben ser explícitas, verificables y reversibles, preservando configuraciones locales, proyectos, datos y decisiones creativas aprobadas.
6. El mecanismo de distribución es independiente del runtime, con adaptadores específicos para DSH y Hermes.

### 4.3. Modelo de actualización

```
GitHub — DIS 2.0
  └─ tags (stable: v1.2.0, v1.2.1, ...)
  └─ rama dis-2.0 (preview)
        │
        ▼
Sistema de actualización (detecta versión, descarga cambios, verifica integridad)
        │
        ▼
Instalación local (actualiza solamente los componentes del producto)
        │
        ▼
Producto (skills, workflows, metodología, herramientas, adaptadores)
  └─ Datos locales NO se reemplazan al actualizar:
     └─ Proyectos, briefs, aprobaciones, configuración, evidencias
```

### 4.4. Qué se actualiza y qué se conserva

| Elemento | Qué sucede al actualizar |
|----------|-------------------------|
| Skills | Se actualizan si tienen cambios |
| Workflows | Se actualizan con control de versión |
| Documentación | Se actualiza |
| Adaptadores | Se actualizan según compatibilidad |
| Briefs de clientes | Se conservan |
| Proyectos anteriores | Se conservan |
| Aprobaciones y decisiones | Se conservan |
| Configuración personal | Se conserva |
| Credenciales y secretos | No se sobrescriben |

### 4.5. Versiones

Convención Semantic Versioning:
- `2.0.0`: primera versión estable de DIS 2.0.
- `2.1.0`: nuevas capacidades compatibles.
- `2.1.1`: correcciones.
- `3.0.0`: cambios incompatibles que requieren migración.

Git tags identifican versiones exactas. GitHub Releases distribuye versiones estables.

---

## 5. Decisiones técnicas por confirmar (pendientes de auditoría)

- Mecanismo real de registro de herramientas en DSH.
- Capacidades de ejecución de Hermes (filesystem, node execution, browser).
- Si los CLI existentes pueden importarse como módulos.
- Dependencias y versiones de Node.
- Modelo actual de instalación y distribución.
- Posibles conflictos de ejecución concurrente.
- Si SQLite puede utilizarse directamente desde ambos entornos o si conviene un servicio local compartido.

Estas decisiones no deben resolverse por preferencia: deben responder a evidencia del repositorio y de los runtimes.

---

## 6. Relación con DIS 1.x (`main`)

| Aspecto | `main` (DIS 1.x) | `dis-2.0` (DIS 2.0) |
|---------|------------------|---------------------|
| Estado | Línea estable | Rama de desarrollo |
| Modificaciones | Ninguna durante el desarrollo de DIS 2.0 | Libre, con revisión |
| Habilidades | 8 skills + 6 toolkits | Conservadas sin cambios |
| Instaladores | No implementados (pendiente) | No implementados (pendiente) |
| Adaptadores DSH/Hermes | Parciales (DSH vía symlink) | No implementados (pendiente) |

**Regla de trabajo:** DIS 1.x no se elimina ni se modifica durante el desarrollo de DIS 2.0.
