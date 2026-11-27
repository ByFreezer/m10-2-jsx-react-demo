# M10.2. JSX con React — Evolución Empresarial y Prototipo Funcional

**Módulo:** Desarrollo de Interfaces (Código 0488) — 2.º CFGS DAM  
**Alumno:** Héctor Fernández  
**Tecnologías:** React 18, Vite, JavaScript ES6+, CSS3  

---

## 🔗 Enlaces Oficiales de Entrega

* 🌐 **Despliegue en Producción (Vercel):** [https://m10-2-jsx-react-demo.vercel.app](https://m10-2-jsx-react-demo.vercel.app)
* 🔗 **Repositorio GitHub:** [https://github.com/ByFreezer/m10-2-jsx-react-demo](https://github.com/ByFreezer/m10-2-jsx-react-demo)

---

## 📋 Resumen del Sprint: 10 Tickets de Backlog Implementados

Este proyecto evoluciona la demo técnica inicial `m10-2-jsx-react-demo` hacia un prototipo funcional empresarial cumpliendo el 100% de los criterios de aceptación:

| Ticket | Componente Afectado | Objetivo y Criterios Cumplidos |
| :--- | :--- | :--- |
| **Ticket 01** | `App.jsx`, `index.css` | **Identidad Corporativa y Tema (Claro / Oscuro):** Selector de tema dinámico en header con conmutación de variables CSS y pie de página corporativo con año dinámico (`new Date().getFullYear()`). |
| **Ticket 02** | `01_SintaxisYFragmentos.jsx` | **Validación Reactiva de Formulario:** Input controlado con validación reactiva: mensaje de error con `role="alert"` si longitud < 3 y saludo personalizado en tiempo real si ≥ 3. |
| **Ticket 03** | `02_ExpresionesYEstilos.jsx` | **Calculadora Fiscal con Descuentos e IVA:** Selector de tipo de IVA (21%, 10%, 4%), campo de descuento (0-50%), desglose completo a 2 decimales y resaltado en verde con `style={{ ... }}` cuando hay descuento. |
| **Ticket 04** | `03_RenderizadoCondicional.jsx` | **Corrección Bug "Trampa del 0" y Estado Vacío:** Corrección de la expresión con `notificaciones > 0 && ...`, botón "Marcar todas como leídas" con `disabled` y mensaje informativo cuando está a 0. |
| **Ticket 05** | `04_ListasYKeys.jsx` | **Buscador y Control de Duplicados:** Validación insensible a mayúsculas/minúsculas para evitar duplicados en catálogo, buscador en tiempo real y contador *"Mostrando X de Y módulos"*. |
| **Ticket 06** | `05_EventosYSeguridadXSS.jsx` | **Auditoría de Eventos y Banco XSS:** Historial de los últimos 5 eventos renderizado con `.map()` y `key` única, botón de vaciado de historial y 3 botones con payloads XSS maliciosos de prueba neutralizados por JSX. |
| **Ticket 07** | `06_DemoIntegradora.jsx` | **Buscador y Ordenación de Expedientes:** Búsqueda combinada por nombre y aprobados, select de ordenación (Nota desc, Nota asc, Nombre A-Z) y estado vacío amigable. |
| **Ticket 08** | `06_DemoIntegradora.jsx` | **Alta Dinámica de Nuevos Expedientes:** Conversión de expedientes en estado reactivo con formulario controlado (Nombre, Nota 0-10, Módulos), id único y reseteo automático. |
| **Ticket 09** | `ResumenKPIs.jsx` (Nuevo) | **Cuadro de Mando Reutilizable (KPIs):** Componente independiente que recibe `alumnos` por props y calcula Total de alumnos, Nota media (2 decimales) y % de aprobados en tiempo real. |
| **Ticket 10** | `06_DemoIntegradora.jsx` | **Persistencia en localStorage y Calidad:** Almacenamiento y sincronización continua en cliente, botón para restablecer datos originales y verificación de compilación limpia sin errores. |

---

## 🚀 Puesta en Marcha Local

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Ejecutar en modo desarrollo:
   ```bash
   npm run dev
   ```
3. Compilar para producción:
   ```bash
   npm run build
   ```
