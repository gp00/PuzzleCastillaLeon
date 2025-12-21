# GEMINI.md - Puzzle Castilla y León

> **Documentación Completa del Proyecto**  
> Última actualización: 2025-12-21  
> Versión: 3.1.0

---

## 📋 Índice

1. [Visión General del Proyecto](#visión-general-del-proyecto)
2. [Arquitectura y Stack Tecnológico](#arquitectura-y-stack-tecnológico)
3. [Estructura de Archivos](#estructura-de-archivos)
4. [Componentes React](#componentes-react)
5. [Datos y Constantes](#datos-y-constantes)
6. [Flujo de Datos y Lógica del Juego](#flujo-de-datos-y-lógica-del-juego)
7. [Estilos y Diseño](#estilos-y-diseño)
8. [Configuración e Instalación](#configuración-e-instalación)
9. [Comandos Disponibles](#comandos-disponibles)
10. [Historial de Cambios Relevantes](#historial-de-cambios-relevantes)
11. [Despliegue](#despliegue)

---

## 🎯 Visión General del Proyecto

### Descripción
**Puzzle Castilla y León** es una aplicación web interactiva de tipo educativo. Su objetivo es que los usuarios aprendan la geografía de las 9 provincias de Castilla y León de forma visual y lúdica. La experiencia se basa en un sistema de **Drag & Drop** (Arrastrar y Soltar) con validación geométrica de alta precisión.

### Características Principales
- ✅ **Feedback Visual Premium**: Al colocar una pieza, se superpone una imagen de alta definición de la provincia sobre el mapa base, sustituyendo los indicadores genéricos por un mapa que se "completa" visualmente.
- ✅ **Validación Geométrica Circular**: Sistema de zonas de drop basado en coordenadas relativas (porcentajes) y radios de colisión.
- ✅ **Manejo de Activos Inteligente**: Normalización automática de nombres de archivo (manejo de tildes y espacios) para cargar las superposiciones dinámicamente.
- ✅ **Gamificación**: Cronómetro en tiempo real, contador de errores y barra de progreso.
- ✅ **Flujo de Cierre**: Tras completar el puzle, se muestra un modal de estadísticas que permite navegar a una pantalla final limpia (página en blanco).
- ✅ **Arquitectura Robusta**: Uso de `ErrorBoundary` y componentes memoizados para optimizar el rendimiento.

---

## 🏗️ Arquitectura y Stack Tecnológico

### Stack Principal
| Tecnología | Versión | Propósito |
| :--- | :--- | :--- |
| **React** | 19.2.1 | Framework de UI |
| **TypeScript** | 5.8.2 | Tipado estático y seguridad |
| **Vite** | 6.2.0 | Herramienta de construcción y servidor de desarrollo |
| **Tailwind CSS** | CDN | Estilos utilitarios rápidos y eficientes |

---

## 📁 Estructura de Archivos

```
c:\a\UPLOAD\Puzzle\
├── 📄 App.tsx                   # Componente Raíz: Estado global y lógica de flujo
├── 📄 constants.ts               # Definición de provincias y zonas de drop
├── 📄 types.ts                   # Interfaces y tipos TypeScript
├── 📂 components/
│   ├── 📄 PuzzleMap.tsx          # Mapa interactivo con capas dinámicas
│   ├── 📄 PiecesTray.tsx         # Bandeja de piezas con Shuffle y Lazy Loading
│   ├── 📄 InfoPanel.tsx          # Panel de mensajes dinámicos
│   └── 📄 ErrorBoundary.tsx      # Captura de fallos imprevistos en la UI
└── 📂 public/images/
    ├── 📄 Mapa_CL.png            # Mapa base (azul/fondo)
    ├── 📄 Mapa_[Provincia].png   # Capas transparentes de cada provincia (Superposición)
    └── 📄 [Provincia].png        # Imágenes HD de las piezas para la bandeja
```

---

## ⚛️ Componentes React

### 1. App.tsx (Cerebro de la Aplicación)
Gestiona el estado global del juego:
- `placedProvinces`: Array de IDs de provincias acertadas.
- `elapsedTime` y `errorCount`: Métricas del juego.
- `showFinalScreen`: Switch para mostrar la página blanca final.

**Lógica de Finalización**:
Al alcanzar las 9 provincias, se activa un modal de éxito. El botón **"Finalizar"** de este modal activa `showFinalScreen`, desmontando la UI para mostrar una pantalla blanca vacía.

### 2. PuzzleMap.tsx (Sistema de Capas)
Es el componente más técnico. Implementa una **arquitectura de 3 capas**:
1.  **Capa Fondo**: Imagen raster `Mapa_CL.png`.
2.  **Capa Dinámica (Overlays)**: Renderiza componentes `<img>` de forma condicional para cada provincia en `placedProvinces`. Usa `Mapa_Avila.png`, `Mapa_Burgos.png`, etc.
3.  **Capa de Interacción**: Zonas de drop invisibles (divs circulares) configuradas en `constants.ts`.

### 3. PiecesTray.tsx (Bandeja)
- Realiza un **Shuffle automático** cada vez que el juego se reinicia.
- Implementa **Lazy Loading** para las piezas mediante un `IntersectionObserver` interno, optimizando la carga de imágenes HD.
- Filtra automáticamente las piezas que ya han sido colocadas en el mapa.

---

## 📊 Datos y Constantes

### constants.ts
Define el objeto `PROVINCES` con 9 entradas. Cada una incluye:
- `id`: Identificador único (ej: 'leon').
- `name`: Nombre visual (ej: 'Ávila').
- `dropZone`: Objeto con `cx`, `cy` (centro en %) y `diameter` (tamaño circular en %).

**Nota Crucial**: Para la carga de imágenes de superposición, el sistema normaliza `name` quitando tildes y convirtiendo espacios en guiones bajos (ej: "Ávila" -> `images/Mapa_Avila.png`).

---

## 🔄 Flujo de Datos y Lógica del Juego

1.  **Inicio**: Las piezas se mezclan y se muestran en la bandeja derecha. El mapa izquierdo muestra la base azul.
2.  **Acción**: El usuario arrastra una pieza y la suelta sobre el mapa.
3.  **Validación**:
    - Se calculan las coordenadas relativas al contenedor del mapa.
    - Se verifica mediante el **Teorema de Pitágoras** si el punto de drop está dentro del radio del círculo definido en `dropZone`.
    - Si el ID de la pieza coincide con la zona, el acierto es válido.
4.  **Acierto**: El ID se añade a `placedProvinces`, lo que dispara la aparición instantánea (con animación *pop-in*) de la capa `Mapa_[Provincia].png`.
5.  **Cierre**: Al completar 9/9, el modal bloquea la UI, muestra tiempo y errores, y ofrece el botón de salida final.

---

## 🎨 Estilos y Diseño
- **Estética**: Colores vibrantes (Tailwind Palette), fuentes redondeadas (Fredoka) y fondos con profundidad.
- **Responsive**: El layout alterna entre 65/35 (Desktop) y ajustes flexibles manteniendo la proporción del mapa.
- **Feedback**: El mapa es interactivo; al pasar una pieza sobre una zona válida, esta se ilumina sutilmente para guiar al usuario.

---

## 📜 Historial de Cambios Relevantes

### v3.1.0 (Diciembre 2025) - Deployment Ready
- **Infraestructura**: Configuración de GitHub Pages automatizada.
- **CI/CD**: Scripts `predeploy` y `deploy` añadidos para validación y publicación.
- **Documentación**: Actualización de guías de instalación y despliegue.

### v3.0.0 (Diciembre 2025) - Actual
- **Cambio de Feedback**: Se han eliminado los círculos verdes genéricos. Ahora el mapa se completa con imágenes HD transparentes por provincia.
- **Normalización de Activos**: Lógica de tratamiento de tildes para archivos de imagen.
- **Pantalla Final**: Implementación de salida a página en blanco tras completar el puzle.
- **Optimización de Capas**: Ajuste de `z-index` para que las zonas de drop siempre detecten el cursor por encima de las provincias ya colocadas.
- **Corrección de Bugs**: Eliminado error inesperado al desmontar la aplicación durante la transición final.

---

## 🚀 Despliegue

La aplicación está configurada para desplegarse automáticamente en **GitHub Pages**.

### URL de Producción
`https://gp00.github.io/PuzzleCastillaLeon/`

### Comandos de Despliegue
Para desplegar una nueva versión manualmente:
```bash
npm run deploy
```
Este comando ejecuta secuencialmente:
1.  `vite build` (Genera dist/)
2.  `gh-pages -d dist` (Sube dist a la rama gh-pages)

---
*Este documento es la referencia técnica definitiva para el desarrollo y mantenimiento del Puzzle Castilla y León.*
