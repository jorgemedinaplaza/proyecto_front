# Confia Front-End - Prototipo funcional (Actividad Sumativa U3)

Prototipo funcional de la aplicacion web **fintech Confia**, construido con **Angular 17**
(standalone components), **NgRx** y **Signals**. Implementa el patron **MVVM** con **flujo
unidireccional de estado** y demuestra, en codigo ejecutable, las decisiones arquitectonicas
justificadas en el documento de la Entrega 2.

---

## 1. Requisitos

- Node.js 20 LTS o superior (probado en 20.x)
- npm 10 o superior
- Navegador Chromium, Edge o Firefox actualizado

## 2. Puesta en marcha

```bash
npm install
npm start
```

La aplicacion se abre en `http://localhost:4200`.

**Credenciales de demostracion**

| Campo | Valor |
|-|-|
| Correo | `demo@confia.co` |
| Contrasena | `Confia2024` |

> La API se simula con un interceptor HTTP (`core/interceptors/mock-api.interceptor.ts`),
> por lo que el prototipo es demostrable sin servidor y sin base de datos.

## 3. Arquitectura: MVVM con flujo unidireccional

```
VISTA (plantillas, OnPush, sin logica)
   │  evento
   ▼
VIEWMODEL (componente de pagina + fachada con signals)
   │  dispatch(accion)
   ▼
MODELO (store NgRx: reducer puro -> selectores memoizados)
   │  effect
   ▼
SERVICIOS DE DOMINIO -> HTTP -> INTERCEPTORES (token, errores, API simulada)
```

| Capa | Carpeta | Responsabilidad |
|-|-|-|
| Vista | `src/app/features/**/*.page.ts`, `src/app/shared/ui` | Presentar, emitir eventos, accesibilidad. Cero calculos. |
| ViewModel | `*.facade.ts` + componente de pagina | Exponer `signals`, comandos, validacion por paso, estado de presentacion. |
| Modelo | `src/app/state`, `src/app/domain` | Reglas de negocio, estado compartido, servicios, modelos. |
| Datos | `src/app/domain/services`, `src/app/core/interceptors` | HTTP, token, manejo de errores, API simulada. |
| Transversal | `src/app/core/guards`, `src/styles` | Guardas de ruta, tokens de diseno, accesibilidad. |

Regla de dependencia: **una capa solo conoce a la inmediatamente inferior**. Un componente
nunca importa acciones ni selectores; solo la fachada de su dominio.

## 4. Estructura del repositorio

```
src/
├── app/
│   ├── core/
│   │   ├── guards/            auth.guard.ts (area privada y publica)
│   │   ├── interceptors/      auth, error, mock-api
│   │   ├── mock/              datos de demostracion
│   │   └── services/          token.storage.ts, token-storage.service.ts
│   ├── domain/
│   │   ├── models/            user, portfolio, application
│   │   └── services/          auth, portfolio, application, installment.util
│   ├── features/
│   │   ├── auth/              login.page.ts
│   │   ├── portfolio/         cartera del cliente
│   │   ├── application/       asistente de 4 pasos + steps/
│   │   ├── requests/          estado de solicitudes
│   │   └── profile/           datos del usuario
│   ├── layout/                shell.component.ts (barra + nav de 4 destinos)
│   ├── shared/ui/             button, status-badge, skeleton
│   ├── state/                 auth, portfolio, applications (actions/reducer/selectors/effects/facade)
│   ├── app.config.ts          providers raiz
│   └── app.routes.ts          arbol de rutas con lazy loading
├── styles/_tokens.scss        diseno en 3 niveles
├── styles.scss                estilos globales
└── main.ts
```

## 5. Scripts

| Comando | Descripcion |
|-|-|
| `npm start` | Servidor de desarrollo en `http://localhost:4200` |
| `npm run build` | Compila a `dist/confia-frontend` |
| `npm test` | Pruebas unitarias (Karma + Jasmine) |

## 6. Decisiones que el codigo evidencia

1. **MVVM**: la plantilla no calcula; la fachada expone `signals` y comandos.
2. **Flujo unidireccional**: toda escritura ocurre por una accion; el reducer es puro.
3. **Estado por ambitos**: `signal` local (paso, filtros), store (sesion, cartera, solicitudes),
   servidor (servicios HTTP) y fachada (unica puerta de entrada).
4. **Testabilidad**: reducer, selectores y utilidades de dominio se prueban sin DOM.
5. **Accesibilidad**: etiquetas asociadas, `aria-invalid`, `role="alert"`, foco visible,
   areas tactiles de 44 px y respeto de `prefers-reduced-motion`.
6. **Escalabilidad**: rutas diferidas por dominio y guardas declarativas.

## 7. Sustitucion de la API simulada

1. Eliminar `mockApiInterceptor` del arreglo `withInterceptors([...])` en `app.config.ts`.
2. Apuntar las URLs de `src/app/domain/services` al backend real.
3. Los componentes, el store y las fachadas no requieren cambios: el contrato vive en
   `domain/services`.

## 8. Documentación del repositorio

| Documento | Contenido |
|-|-|
| `docs/adr-003-mvvm.md` | Registro de decisión arquitectónica: contexto, alternativas descartadas y consecuencias aceptadas. |
| `docs/img/arquitectura-mvvm.png` | Diagrama de capas del patrón con flujo unidireccional. |
| `docs/img/flujo-estado.png` | Ciclo de una operación: comando, acción, reducer, selector y señal. |
| `docs/img/wireframes.png` | Wireframes de baja fidelidad de las cuatro pantallas. |

## 9. Guion corto para la demostración

1. Abrir `http://localhost:4200/cartera` sin sesión y mostrar la redirección al acceso (guarda de ruta).
2. Ingresar con `demo@confia.co` / `Confia2024` y señalar el token guardado en `localStorage`.
3. En la cartera, mostrar el esqueleto de carga y el dato ya resuelto.
4. En el asistente, intentar continuar con campos vacíos y luego completar los cuatro pasos.
5. Recargar la página en el paso 2 y comprobar que el borrador persiste.
6. Radicar la solicitud y verla como primera fila del listado con estado "Radicada".
7. Con Redux DevTools, despachar `[Portfolio] Load Failed` para mostrar el estado de error y luego reintentar.

## 10. Autor

Jorge Ismael Medina Plaza - Modulo Arquitectura Front-End, Unidad 3.
