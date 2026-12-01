# ADR-003 — Patrón arquitectónico del front-end de Confía

- **Estado:** aceptado
- **Fecha:** 2026-12-01
- **Contexto:** Entrega 2 del módulo Arquitectura Front-End (Unidad 3)

## Contexto

Confía evoluciona de una arquitectura diseñada en la Entrega 1 (Angular, sistema de estilos por tokens,
leyes UX y esquema de estado con señales, store y fachada) a un prototipo funcional verificable. Faltaba
nombrar el patrón que articula esas decisiones, delimitar responsabilidades y demostrar el comportamiento
en ejecución.

El equipo es pequeño (tres personas), el producto es regulado y de ciclo largo, y el cambio más frecuente
es de tres tipos: reglas del crédito, formularios por exigencia regulatoria y origen de los datos.

## Decisión

Se adopta **MVVM** como patrón de presentación y el **flujo unidireccional de estado** (principio de Flux)
como política de gestión de estado, implementada con NgRx.

Consecuencias directas:

1. La **Vista** no calcula ni llama HTTP; solo presenta y emite eventos.
2. El **ViewModel** (componente de página + fachada) expone señales y comandos, y es el único que escribe.
3. El **Modelo** concentra estado (store) y reglas (servicios y utilidades puras).
4. Ninguna capa conoce a la superior; la vista nunca importa `state/`.

## Alternativas descartadas

| Alternativa | Motivo del descarte |
|-|-|
| MVC | En una SPA el controlador se diluye en el componente y la lógica migra a la plantilla; la prueba exige DOM. |
| MVP | Requiere una interfaz de vista por pantalla; formalismo que Angular resuelve con DI y bindings, con costo alto en equipos pequeños. |
| Flux como patrón principal | Responde dónde vive el estado, no cómo se separa la presentación. Se conserva su principio unidireccional, no su rol principal. |

## Consecuencias

**Positivas**

- Cambio localizado: una regla toca un archivo y una capa.
- Pruebas sin navegador: reducer, selectores y utilidades puras (10 casos).
- Dominios independientes: un slice y una carpeta de *feature* por dominio.

**Negativas (aceptadas)**

- Más archivos y más ceremonia que un componente único (50 archivos, 2.501 líneas).
- Dependencia del ecosistema NgRx, contenida por la fachada.
- Riesgo de "God store" si no se revisa la cohesión de cada slice.

## Reglas de verificación

- Un `import` de `state/` dentro de `features/` se rechaza en revisión.
- `ChangeDetection.OnPush` obligatorio en componentes de página.
- Todo estado asíncrono declara cuatro estados: inicial, cargando, con datos y con error.
- La persistencia solo ocurre en efectos (`TokenStorageService`, borrador del asistente).
