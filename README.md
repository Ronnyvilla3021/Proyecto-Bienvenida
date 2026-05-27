# ⚡ Proyecto Bienvenida — Sistema Automatizado de Incorporación de Empleados

Sitio web del proyecto:
https://ronnyvilla3021.github.io/Proyecto-Bienvenida/


> Sistema web que automatiza el primer día de trabajo de un empleado: crea cuentas, asigna permisos y gestiona tareas según el rol asignado, todo con una interfaz visual en tiempo real.

---

## 📋 Tabla de Contenidos

1. [¿Qué es Proyecto Bienvenida?](#qué-es-Proyecto Bienvenida)
2. [¿Para qué sirve?](#para-qué-sirve)
3. [Tecnologías utilizadas](#tecnologías-utilizadas)
4. [Estructura del proyecto](#estructura-del-proyecto)
5. [Instalación y ejecución](#instalación-y-ejecución)
6. [Cómo usar el sistema](#cómo-usar-el-sistema)
7. [Arquitectura del código](#arquitectura-del-código)
8. [Descripción de cada archivo](#descripción-de-cada-archivo)
9. [Módulos en detalle](#módulos-en-detalle)
10. [Flujo completo del sistema](#flujo-completo-del-sistema)
11. [Roles disponibles](#roles-disponibles)
12. [Sistema de permisos](#sistema-de-permisos)
13. [Cálculo del progreso](#cálculo-del-progreso)
14. [Almacenamiento de datos](#almacenamiento-de-datos)
15. [Patrones de diseño utilizados](#patrones-de-diseño-utilizados)
16. [Cómo agregar un nuevo rol](#cómo-agregar-un-nuevo-rol)
17. [Cómo modificar tareas o permisos](#cómo-modificar-tareas-o-permisos)
18. [Posibles mejoras futuras](#posibles-mejoras-futuras)
19. [Preguntas frecuentes](#preguntas-frecuentes)

---

## ¿Qué es Proyecto Bienvenida?

**Proyecto Bienvenida** es una aplicación web de una sola página (SPA) construida con HTML, CSS y JavaScript puro (sin frameworks ni librerías externas). Simula y automatiza el proceso de incorporación (_onboarding_) de nuevos empleados dentro de una empresa.

El sistema resuelve un problema real: cuando llega un empleado nuevo, el área de TI y RRHH deben coordinar manualmente la creación de cuentas, la asignación de permisos y la entrega de tareas iniciales, lo que suele ser lento, propenso a errores y desorganizado.

Proyecto Bienvenida centraliza todo ese proceso en una interfaz guiada, paso a paso, personalizada según el rol del empleado.

---

## ¿Para qué sirve?

Al registrar a un nuevo empleado, el sistema automáticamente:

- **Crea sus cuentas** en todas las herramientas que necesita según su rol (GitHub, Jira, Slack, Figma, etc.)
- **Asigna sus permisos** de acceso (lectura, escritura, acceso total, etc.) recurso por recurso
- **Genera su lista de tareas** personalizada para los primeros días
- **Muestra el progreso** en tiempo real con animaciones mientras todo se configura
- **Guarda el avance** del empleado para que pueda retomar donde lo dejó

---

## Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| HTML5 | — | Estructura de la aplicación |
| CSS3 | — | Estilos, animaciones y diseño responsivo |
| JavaScript | ES2020 | Lógica de la aplicación, módulos, async/await |
| Google Fonts | — | Tipografías Space Mono y DM Sans |
| localStorage | API del navegador | Persistencia de sesión y progreso |

**No se usa ningún framework, librería externa ni servidor.** El proyecto corre completamente en el navegador.

---

## Estructura del proyecto

```
onboarding-system/
│
├── index.html              → Punto de entrada. Carga todos los scripts en orden.
├── style.css               → Todos los estilos visuales del sistema.
├── app.js                  → Controlador principal. Maneja todas las pantallas y la lógica de UI.
│
├── data/
│   └── roles.js            → Base de datos de roles: cuentas, permisos y tareas por rol.
│
└── modules/
    ├── auth.js             → Gestión de sesión del empleado (registro, carga, cierre de sesión).
    ├── accounts.js         → Creación simulada de cuentas en tiempo real.
    ├── permissions.js      → Asignación simulada de permisos con formato legible.
    ├── tasks.js            → Gestión de tareas: obtener, completar y calcular estadísticas.
    └── progress.js         → Guardado, carga y cálculo del progreso general del empleado.
```

---

## Instalación y ejecución

### Requisitos

- Un navegador web moderno (Chrome, Firefox, Edge, Safari)
- Visual Studio Code (recomendado)
- Extensión **Live Server** de VS Code (de Ritwick Dey)

### Pasos

**1. Descargar el proyecto**

Clona o descarga la carpeta `onboarding-system` completa en tu computadora.

**2. Abrir en VS Code**

```
File → Open Folder → selecciona la carpeta onboarding-system
```

**3. Instalar Live Server**

En VS Code, ve a la pestaña de Extensiones (`Ctrl+Shift+X`), busca **Live Server** e instálala.

**4. Ejecutar**

Haz clic derecho sobre el archivo `index.html` y selecciona **"Open with Live Server"**.

El sistema se abrirá automáticamente en tu navegador en `http://127.0.0.1:5500`.

> **¿Por qué Live Server?** Los scripts de módulos en JavaScript tienen restricciones de seguridad cuando se abren como archivos locales (`file://`). Live Server levanta un servidor HTTP local que evita ese problema.

---

## Cómo usar el sistema

### Pantalla 1 — Registro

Al abrir el sistema por primera vez verás el formulario de registro:

1. Escribe el **nombre completo** del empleado
2. Escribe su **correo corporativo**
3. Selecciona su **rol** haciendo clic en una de las 4 tarjetas (Desarrollador, Administrador, Diseñador, Gerente)
4. Haz clic en **"Comenzar Incorporación"**

Si algún campo está vacío o no se seleccionó un rol, aparecerá un mensaje de error en rojo.

### Pantalla 2 — Aprovisionamiento

Esta pantalla muestra el proceso automático en 3 pasos:

- **Paso 1 — Creando Cuentas:** Las cuentas aparecen una por una con un pequeño retraso que simula el tiempo de creación real. Cada cuenta muestra ✅ al completarse con la hora exacta.
- **Paso 2 — Asignando Permisos:** Una vez terminadas las cuentas, se otorgan los permisos uno por uno. Cada permiso cambia de 🔒 a 🔓 al concederse.
- **Paso 3 — Preparando Tareas:** Se carga la lista de tareas personalizadas para ese rol.

Cuando los 3 pasos terminan, aparece el botón **"Ir al Panel"**.

### Pantalla 3 — Panel de Control (Dashboard)

El panel tiene 4 pestañas en el menú lateral:

- **📋 Resumen:** Tarjetas con estadísticas generales, las 3 próximas tareas pendientes y la fecha de ingreso.
- **🖥️ Cuentas:** Lista completa de todas las cuentas creadas con su estado y hora de creación.
- **🔐 Permisos:** Lista de todos los permisos otorgados con nombre técnico y descripción legible.
- **✅ Tareas:** Lista completa de tareas con barra de progreso, filtro por prioridad y botón para marcar como completadas.

En la esquina superior derecha hay un **indicador circular de progreso total** (0% al 100%) que se actualiza automáticamente al completar tareas.

### Cerrar sesión

El botón **"Cerrar sesión"** en la parte inferior del menú lateral cierra la sesión. El sistema pregunta confirmación antes de borrar los datos. Al volver a entrar, el empleado puede retomar desde donde lo dejó mientras no cierre sesión.

---

## Arquitectura del código

El proyecto sigue una arquitectura **modular con estado centralizado**, inspirada en el patrón MVC simplificado:

```
┌─────────────────────────────────────────────────┐
│                    index.html                    │
│         (carga scripts en el orden correcto)     │
└──────────────────────┬──────────────────────────┘
                       │
           ┌───────────▼───────────┐
           │        app.js         │  ← Controlador central
           │   (estado + vistas)   │
           └──┬──┬──┬──┬──────────┘
              │  │  │  │
    ┌─────────┘  │  │  └──────────┐
    │         ┌──┘  └──┐          │
    ▼         ▼        ▼          ▼
 Auth.js  Accounts  Permissions  Tasks/Progress
              └──────────────────┘
                       │
                  data/roles.js
              (fuente única de verdad)
```

### Estado global

`app.js` mantiene un objeto `state` que es la única fuente de verdad de la UI:

```javascript
let state = {
  employee: null,      // Datos del empleado registrado
  accounts: [],        // Lista de cuentas con su estado
  permissions: [],     // Lista de permisos con su estado
  tasks: [],           // Lista de tareas con su estado
  currentStep: "login" // Pantalla actual
};
```

Cada módulo recibe datos, los procesa y devuelve resultados. Nunca modifican el `state` directamente: eso lo hace `app.js`.

### Patrón IIFE (Módulos)

Cada módulo usa el patrón **IIFE (Immediately Invoked Function Expression)** para encapsular su lógica y exponer solo una API pública:

```javascript
const NombreModulo = (() => {
  // Variables y funciones privadas (no accesibles desde fuera)
  let variablePrivada = null;

  function funcionPrivada() { ... }

  // Solo esto es accesible desde fuera:
  return {
    funcionPublica1,
    funcionPublica2,
  };
})();
```

Este patrón evita contaminar el scope global y simula el comportamiento de módulos ES6 sin necesidad de bundlers.

---

## Descripción de cada archivo

### `index.html`

Es el único archivo HTML del proyecto. Su función es:

1. Definir la estructura base de la página (`<head>`, `<body>`, fuentes de Google)
2. Crear el contenedor principal `<div id="app">` donde `app.js` inyecta todo el HTML dinámicamente
3. Cargar los scripts en el orden correcto (primero los datos, luego los módulos, luego el controlador)

El orden de carga de scripts es crítico porque `app.js` depende de que `ROLES`, `Auth`, `Accounts`, etc. ya existan en el scope global cuando se ejecuta.

### `style.css`

Contiene todos los estilos del sistema organizados en secciones:

- **Variables CSS** (`:root`): paleta de colores, tamaños de borde, sombras. Cambiar una variable aquí afecta todo el sistema.
- **Reset y base**: normalización de márgenes/padding, tipografía global.
- **Pantalla de login**: tarjeta centrada, grid de roles, formulario.
- **Pantalla de aprovisionamiento**: pasos con estados dimmed/activo.
- **Dashboard**: layout sidebar + contenido principal.
- **Tabs individuales**: estilos para las vistas de Cuentas, Permisos, Tareas y Resumen.
- **Responsivo**: media queries para pantallas menores a 900px y 640px.

La paleta de colores principal:

```css
--bg:      #0a0b0e   /* fondo principal, casi negro */
--bg2:     #111318   /* fondo de tarjetas */
--bg3:     #1a1d24   /* fondo de inputs y elementos internos */
--accent:  #00d4ff   /* azul cian — color de acento principal */
--success: #22c55e   /* verde — éxito, tareas completadas */
--warning: #f59e0b   /* ámbar — pendiente */
--danger:  #ef4444   /* rojo — errores, alta prioridad */
```

Cada rol tiene su propio color definido en `roles.js` que se aplica dinámicamente en el avatar y el anillo de progreso del dashboard.

### `app.js`

Es el archivo más grande (~430 líneas) y el controlador principal. Contiene:

- **`state`**: el objeto de estado global de la aplicación
- **`renderLogin()`**: genera el HTML de la pantalla de registro
- **`selectRole(role)`**: maneja la selección visual de un rol en el grid
- **`startOnboarding()`**: valida el formulario, registra al empleado e inicia el aprovisionamiento
- **`renderProvisioning()`**: pantalla animada de aprovisionamiento (función `async`)
- **`renderAccountList(accounts)`**: actualiza en tiempo real la lista de cuentas durante el aprovisionamiento
- **`renderPermList(perms)`**: actualiza en tiempo real la lista de permisos durante el aprovisionamiento
- **`renderDashboard()`**: genera el HTML completo del panel de control con sidebar
- **`renderOverviewTab()`**: genera el contenido de la pestaña "Resumen"
- **`showTab(tab)`**: maneja el cambio entre pestañas del dashboard
- **`renderTasksTab(container)`**: genera la vista de tareas con barra de progreso
- **`completeTask(taskId)`**: marca una tarea como completada y guarda el progreso
- **`handleLogout()`**: cierra la sesión con confirmación
- **`formatTime(iso)`**: formatea una fecha ISO a hora legible en español
- **`delay(ms)`**: función de utilidad que devuelve una Promise que espera N milisegundos

### `data/roles.js`

Define el objeto global `ROLES` que es la **única fuente de verdad** para todo el sistema. Contiene la configuración de los 4 roles disponibles. Cada rol tiene esta estructura:

```javascript
{
  label: "Nombre del rol en español",
  icon: "emoji",
  color: "#hexcolor",          // Color único del rol para la UI
  accounts: ["App1", "App2"],  // Nombres de cuentas a crear
  permissions: ["recurso:accion", ...], // Permisos en formato clave
  tasks: [
    {
      id: "id-unico",
      title: "Descripción de la tarea",
      duration: "2h",           // Tiempo estimado
      priority: "high"          // high | medium | low
    }
  ]
}
```

---

## Módulos en detalle

### `modules/auth.js` — Módulo Auth

Gestiona la sesión del empleado. Expone 4 funciones públicas:

**`Auth.register(name, email, role)`**
Valida que los campos no estén vacíos y que el rol exista en `ROLES`. Crea el objeto empleado con un ID único basado en `Date.now()` (timestamp), lo guarda en `localStorage` y lo retorna.

```javascript
// Estructura del objeto empleado creado:
{
  id: "EMP-1716300000000",
  name: "Ana García",
  email: "ana@empresa.com",
  role: "developer",
  startDate: "2024-05-21T14:30:00.000Z",
  status: "active"
}
```

**`Auth.loadSession()`**
Intenta recuperar un empleado guardado en `localStorage`. Si existe, lo devuelve; si no, devuelve `null`. Se llama al iniciar la app para saber si hay una sesión activa.

**`Auth.logout()`**
Elimina tanto el empleado como el progreso de `localStorage` y limpia la variable interna.

**`Auth.getEmployee()`**
Devuelve el empleado actualmente en memoria, sin consultar `localStorage`.

---

### `modules/accounts.js` — Módulo Accounts

Gestiona la creación simulada de cuentas. Expone 2 funciones:

**`Accounts.provision(role)`**
Toma el nombre del rol y devuelve un array de objetos de cuenta, todos con `status: "pending"` y `createdAt: null`.

```javascript
// Ejemplo de salida para rol "developer":
[
  { name: "GitHub",      status: "pending", createdAt: null },
  { name: "Jira",        status: "pending", createdAt: null },
  { name: "Slack",       status: "pending", createdAt: null },
  // ...
]
```

**`Accounts.simulateCreation(accounts, onUpdate)`**
Función `async` que recorre el array de cuentas una por una. Para cada cuenta espera entre 600ms y 1000ms (aleatorio) usando `delay()`, luego la marca como `"created"` con la hora actual y llama al callback `onUpdate` con el array actualizado. Esto permite que `app.js` re-renderice la lista en tiempo real con cada cambio.

---

### `modules/permissions.js` — Módulo Permissions

Gestiona los permisos del sistema. Expone 3 funciones:

**`Permissions.getForRole(role)`**
Toma el rol y devuelve un array de objetos de permiso, todos con `granted: false`, incluyendo la clave técnica (`"repo:write"`) y la etiqueta legible generada por `formatPermission`.

```javascript
// Ejemplo de objeto permiso:
{
  key: "repo:write",
  label: "Repositorio — Lectura y Escritura",
  granted: false
}
```

**`Permissions.assignAll(permissions, onUpdate)`**
Función `async` similar a `simulateCreation`. Recorre cada permiso, espera entre 400ms y 700ms, lo marca como `granted: true` y llama al callback.

**`Permissions.formatPermission(perm)`**
Función privada... bueno, técnicamente pública pero de uso interno. Recibe una clave en formato `"recurso:accion"`, la divide por `:` y la traduce usando dos diccionarios internos (`resourceMap` y `actionMap`) a un texto legible en español.

```javascript
formatPermission("repo:write")   // → "Repositorio — Lectura y Escritura"
formatPermission("slack:full")   // → "Slack — Acceso Total"
formatPermission("hr:read")      // → "Portal RRHH — Sólo Lectura"
```

---

### `modules/tasks.js` — Módulo Tasks

Gestiona la lista de tareas del empleado. Expone 3 funciones:

**`Tasks.getForRole(role)`**
Clona las tareas del rol (usando spread `...task`) y agrega los campos `completed: false` y `completedAt: null` a cada una. Clonar es importante para no mutar el objeto original de `ROLES`.

**`Tasks.complete(tasks, taskId)`**
Busca la tarea por ID, la marca como completada con la hora actual y devuelve una copia del array (con spread `[...tasks]`) para garantizar inmutabilidad y que `app.js` detecte el cambio.

**`Tasks.getStats(tasks)`**
Calcula y devuelve un objeto con estadísticas completas:

```javascript
{
  total: 6,        // Total de tareas
  done: 2,         // Completadas
  remaining: 4,    // Pendientes
  percent: 33,     // Porcentaje completado
  byPriority: {
    high: 2,       // Tareas de prioridad alta pendientes
    medium: 1,     // Tareas de prioridad media pendientes
    low: 1         // Tareas de prioridad baja pendientes
  }
}
```

---

### `modules/progress.js` — Módulo Progress

Gestiona el guardado y cálculo del progreso general. Expone 4 funciones:

**`Progress.save(data)`**
Serializa con `JSON.stringify` y guarda el objeto `{ accounts, permissions, tasks }` en `localStorage` bajo la clave `"onboarding_progress"`.

**`Progress.load()`**
Recupera y deserializa el progreso guardado. Devuelve `null` si no existe nada guardado.

**`Progress.clear()`**
Elimina el progreso de `localStorage`. Se usa al cerrar sesión.

**`Progress.compute(state)`**
Calcula el progreso total en porcentaje usando un sistema de **pesos ponderados**:

```
Cuentas    → peso 30%  (cuentas creadas / total cuentas × 30)
Permisos   → peso 30%  (permisos otorgados / total permisos × 30)
Tareas     → peso 40%  (tareas completadas / total tareas × 40)
─────────────────────────────────────────────────────────────
TOTAL      →           suma de los tres = 0% a 100%
```

Las tareas tienen más peso porque representan la acción activa del empleado.

---

## Flujo completo del sistema

```
Usuario abre el navegador
        │
        ▼
¿Hay sesión guardada en localStorage?
        │
   SÍ ─►│ Cargar estado + ir al Dashboard
        │
   NO ─►│
        ▼
   Pantalla de Registro
   [Nombre] [Email] [Rol]
        │
        ▼
   Auth.register() → crea objeto empleado → guarda en localStorage
   Accounts.provision() → crea array de cuentas en estado "pending"
   Permissions.getForRole() → crea array de permisos en estado no otorgado
   Tasks.getForRole() → crea array de tareas no completadas
        │
        ▼
   Pantalla de Aprovisionamiento (async)
        │
   Paso 1: Accounts.simulateCreation()
        ├── espera 600-1000ms por cada cuenta
        ├── marca cuenta como "created"
        └── llama onUpdate() → re-renderiza lista en tiempo real
        │
   Paso 2: Permissions.assignAll()
        ├── espera 400-700ms por cada permiso
        ├── marca permiso como granted:true
        └── llama onUpdate() → re-renderiza lista en tiempo real
        │
   Paso 3: Carga de tareas (delay 800ms)
        │
   Progress.save() → guarda todo en localStorage
        │
        ▼
   Pantalla Dashboard
        │
   ┌────┴─────────────────────────────────────┐
   │  📋 Resumen  🖥️ Cuentas  🔐 Permisos  ✅ Tareas  │
   └────┬─────────────────────────────────────┘
        │
   Usuario completa una tarea
        │
   Tasks.complete() → marca tarea
   Progress.save() → actualiza localStorage
   renderDashboard() → re-renderiza todo
        │
        ▼
   Usuario cierra sesión
        │
   Auth.logout() + Progress.clear() → limpia localStorage
   → vuelve a Pantalla de Registro
```

---

## Roles disponibles

### 💻 Desarrollador

| Categoría | Detalle |
|---|---|
| Cuentas | GitHub, Jira, Slack, AWS Console, Figma |
| Permisos | repo:read, repo:write, deploy:staging, jira:full, slack:full |
| Color | `#00d4ff` (azul cian) |
| Tareas | 6 tareas (3 alta prioridad, 2 media, 1 baja) |

### 🛡️ Administrador

| Categoría | Detalle |
|---|---|
| Cuentas | Portal RRHH, Slack, Google Workspace, Notion, Zoom |
| Permisos | hr:full, reports:read, slack:full, gdrive:full, calendar:manage |
| Color | `#ff6b35` (naranja) |
| Tareas | 6 tareas (4 alta prioridad, 1 media, 1 baja) |

### 🎨 Diseñador

| Categoría | Detalle |
|---|---|
| Cuentas | Figma, Slack, Notion, Adobe CC, Miro |
| Permisos | figma:edit, assets:read, assets:write, slack:full, notion:full |
| Color | `#a855f7` (púrpura) |
| Tareas | 6 tareas (3 alta prioridad, 2 media, 1 baja) |

### 📊 Gerente

| Categoría | Detalle |
|---|---|
| Cuentas | Slack, Jira, Portal RRHH, Google Workspace, Notion, Zoom |
| Permisos | team:manage, reports:full, hr:read, jira:full, slack:full, gdrive:full, calendar:manage |
| Color | `#22c55e` (verde) |
| Tareas | 6 tareas (4 alta prioridad, 2 media) |

---

## Sistema de permisos

Los permisos siguen el formato `recurso:accion`. Recursos disponibles:

| Clave | Nombre legible |
|---|---|
| `repo` | Repositorio |
| `deploy` | Despliegue |
| `jira` | Jira |
| `slack` | Slack |
| `hr` | Portal RRHH |
| `reports` | Reportes |
| `gdrive` | Google Drive |
| `calendar` | Calendario |
| `figma` | Figma |
| `assets` | Recursos de Diseño |
| `team` | Gestión de Equipo |
| `notion` | Notion |

Acciones disponibles:

| Clave | Nombre legible |
|---|---|
| `read` | Sólo Lectura |
| `write` | Lectura y Escritura |
| `full` | Acceso Total |
| `edit` | Edición |
| `manage` | Administrar |
| `staging` | Despliegue Staging |

---

## Cálculo del progreso

El progreso general visible en el anillo del dashboard se calcula con pesos ponderados:

```
Progreso = (cuentas_creadas / total_cuentas × 30)
         + (permisos_otorgados / total_permisos × 30)
         + (tareas_completadas / total_tareas × 40)
```

**Ejemplo con Desarrollador (5 cuentas, 5 permisos, 6 tareas) y 2 tareas completadas:**

```
Cuentas:    5/5 × 30 = 30
Permisos:   5/5 × 30 = 30
Tareas:     2/6 × 40 = 13.3 → redondeado a 13
─────────────────────────────
TOTAL:      73%
```

---

## Almacenamiento de datos

El sistema usa `localStorage` del navegador para persistir datos entre sesiones. Se usan dos claves:

| Clave | Contenido | Cuándo se crea | Cuándo se borra |
|---|---|---|---|
| `onboarding_employee` | Objeto con datos del empleado (ID, nombre, email, rol, fecha, estado) | Al hacer clic en "Comenzar Incorporación" | Al cerrar sesión |
| `onboarding_progress` | Objeto con arrays de cuentas, permisos y tareas con sus estados | Al terminar el aprovisionamiento | Al cerrar sesión |

Los datos se serializan con `JSON.stringify()` al guardar y se deserializan con `JSON.parse()` al leer.

> **Limitación:** `localStorage` es específico del navegador y dominio. Si el usuario abre el sistema en otro navegador o en modo incógnito, no verá su progreso anterior.

---

## Patrones de diseño utilizados

### 1. IIFE (Immediately Invoked Function Expression)
Todos los módulos usan este patrón para encapsular su lógica y evitar contaminar el scope global con variables internas.

### 2. Módulo Revelador (Revealing Module Pattern)
Cada IIFE devuelve un objeto con solo las funciones que deben ser públicas. Todo lo demás queda privado dentro del closure.

### 3. Callback para actualizaciones en tiempo real
Las funciones `simulateCreation` y `assignAll` reciben un callback `onUpdate` que se llama cada vez que hay un cambio. Esto desacopla la lógica de negocio del re-renderizado de la UI.

### 4. Estado centralizado
Todo el estado de la aplicación vive en el objeto `state` de `app.js`. Los módulos no guardan estado propio; reciben datos, los procesan y devuelven resultados.

### 5. Inmutabilidad de arrays
Las funciones que modifican arrays devuelven copias (`[...array]`) en lugar de mutar el array original, siguiendo el principio de inmutabilidad.

### 6. Renderizado por reemplazo de innerHTML
Cada pantalla se genera completamente reemplazando el `innerHTML` del contenedor. Es una forma sencilla de SPA sin Virtual DOM.

---

## Cómo agregar un nuevo rol

Solo necesitas editar `data/roles.js`. Agrega una nueva entrada al objeto `ROLES`:

```javascript
const ROLES = {
  // ... roles existentes ...

  soporte: {
    label: "Soporte Técnico",
    icon: "🎧",
    color: "#f43f5e",  // Elige un color en hexadecimal
    accounts: ["Zendesk", "Slack", "Google Workspace"],
    permissions: ["zendesk:full", "slack:full", "gdrive:read"],
    tasks: [
      { id: "s1", title: "Acceder al sistema de tickets Zendesk", duration: "1h", priority: "high" },
      { id: "s2", title: "Revisar procedimientos de escalación", duration: "2h", priority: "high" },
      { id: "s3", title: "Completar capacitación de atención al cliente", duration: "3h", priority: "medium" },
    ],
  },
};
```

El sistema lo reconocerá automáticamente: aparecerá en el grid de selección de roles, creará sus cuentas, asignará sus permisos y generará su lista de tareas. No es necesario tocar ningún otro archivo.

> **Importante con los IDs de tareas:** Cada tarea debe tener un ID único en todo el sistema. Usa un prefijo que identifique el rol, por ejemplo `"s1"`, `"s2"` para soporte.

---

## Cómo modificar tareas o permisos

**Para agregar una tarea a un rol existente**, edita el array `tasks` del rol en `roles.js`:

```javascript
// Ejemplo: agregar tarea al desarrollador
{ id: "d7", title: "Revisar documentación de la API", duration: "2h", priority: "medium" },
```

**Para agregar un permiso a un rol**, agrega la clave al array `permissions` del rol:

```javascript
permissions: ["repo:read", "repo:write", "deploy:staging", "jira:full", "slack:full", "notion:full"],
```

Y si usas una clave de recurso nueva que no existe en el diccionario de `permissions.js`, agrégala al `resourceMap`:

```javascript
const resourceMap = {
  // ... existentes ...
  notion: "Notion",   // ya existe
  zendesk: "Zendesk", // nuevo
};
```

---

## Posibles mejoras futuras

- **Backend real:** Conectar a una API REST (Node.js + Express) para persistir datos en base de datos en lugar de `localStorage`.
- **Autenticación real:** Agregar login con contraseña o integración con Google OAuth.
- **Panel de administrador:** Una vista para que RRHH o TI vean el estado de onboarding de todos los empleados.
- **Notificaciones por email:** Enviar correos automáticos al empleado con sus credenciales y tareas.
- **Más roles:** Agregar roles como Soporte, Ventas, Marketing, Legal, etc.
- **Tareas con fechas límite:** Agregar fecha de vencimiento y alertas de tareas vencidas.
- **Exportar informe:** Generar un PDF o Excel con el resumen del onboarding completado.
- **Modo oscuro / claro:** Toggle para cambiar entre el tema oscuro actual y uno claro.
- **Múltiples idiomas:** Soporte para inglés u otros idiomas además del español.
- **Tests unitarios:** Agregar pruebas automatizadas para cada módulo con Jest o similares.

---

## Preguntas frecuentes

**¿Puedo usar el sistema sin Live Server?**
No directamente desde el sistema de archivos. Los navegadores modernos bloquean la carga de scripts entre archivos locales por seguridad. Necesitas un servidor HTTP local, y Live Server es la opción más sencilla en VS Code. Alternativas: `python -m http.server 5500` o `npx serve .` en la terminal.

**¿Los datos del empleado se envían a algún servidor?**
No. Todo se guarda localmente en el `localStorage` de tu navegador. Ningún dato sale de tu computadora.

**¿Qué pasa si cierro el navegador sin cerrar sesión?**
El progreso se guarda automáticamente en `localStorage`. Al volver a abrir el sistema, detectará la sesión activa y te llevará directamente al Dashboard con todo tu progreso intacto.

**¿Puedo registrar varios empleados?**
Actualmente el sistema maneja un empleado a la vez. Para registrar otro debes cerrar sesión primero. Una mejora futura sería agregar un panel multi-empleado.

**¿Por qué los tiempos de creación de cuentas son aleatorios?**
Para simular de forma realista que diferentes servicios tienen diferentes tiempos de respuesta. En un sistema real, cada API externa tardaría distinto. El tiempo actual es entre 600ms y 1000ms por cuenta, y entre 400ms y 700ms por permiso.

**¿Se puede usar en producción tal como está?**
No. Es un sistema de demostración. Para producción real necesitarías backend, base de datos, autenticación segura, integración con APIs reales de los servicios (GitHub API, Google Workspace API, etc.) y cumplimiento de normativas de seguridad.

---

## Créditos

Desarrollado como proyecto de demostración de automatización empresarial.

**Stack:** HTML5 · CSS3 · JavaScript ES2020  
**Tipografías:** Space Mono · DM Sans (Google Fonts)  
**Patrón:** SPA (Single Page Application) sin frameworks  
**Almacenamiento:** Web Storage API (localStorage)
