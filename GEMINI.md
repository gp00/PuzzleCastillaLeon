# GEMINI.md - Puzzle Castilla y León

> **Documentación Completa del Proyecto**  
> Última actualización: 2025-12-21  
> Versión: 3.1.1  
> 🌐 **URL de Producción:** [https://gp00.github.io/PuzzleCastillaLeon/](https://gp00.github.io/PuzzleCastillaLeon/)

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
10. [Despliegue en GitHub Pages](#despliegue-en-github-pages)
11. [Solución de Problemas](#solución-de-problemas)
12. [Historial de Cambios Relevantes](#historial-de-cambios-relevantes)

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
- `imageUrl`: Ruta relativa a la imagen de la pieza (ej: `'./images/Leon.png'`)
- `dropZone`: Objeto con `cx`, `cy` (centro en %) y `diameter` (tamaño circular en %).

**Nota Crucial sobre Rutas de Imágenes**: 
- Las rutas de imágenes utilizan **paths relativos** (`./images/...`) para garantizar compatibilidad con el `base` path de Vite.
- Para las superposiciones, el sistema normaliza `name` quitando tildes y convirtiendo espacios en guiones bajos (ej: "Ávila" -> `./images/Mapa_Avila.png`).
- Esta configuración permite que las imágenes funcionen correctamente tanto en desarrollo local como en GitHub Pages.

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

## 🔧 Solución de Problemas

### Imágenes no se Cargan en GitHub Pages

**Síntoma**: Las imágenes aparecen rotas (iconos de imagen rota) cuando la aplicación se despliega en GitHub Pages, aunque funcionan correctamente en local.

**Causa**: Las rutas de imágenes usan paths absolutos (`/images/...`) que no respetan el `base` path configurado en `vite.config.ts`.

**Solución**: Usar rutas relativas en lugar de absolutas:

```typescript
// ❌ Incorrecto (path absoluto)
imageUrl: '/images/Leon.png'
src="/images/Mapa_CL.png"

// ✅ Correcto (path relativo)
imageUrl: './images/Leon.png'
src="./images/Mapa_CL.png"
```

**Archivos a verificar**:
- `constants.ts`: Propiedad `imageUrl` de cada provincia
- `components/PuzzleMap.tsx`: Rutas del mapa base y overlays

**Verificación**: Tras el cambio, ejecutar:
```bash
npm run build
npm run preview  # Verificar en http://localhost:4173/PuzzleCastillaLeon/
npm run deploy   # Desplegar a GitHub Pages
```

---

## 📜 Historial de Cambios Relevantes

### v3.1.1 (21 Diciembre 2025) - Producción Estable ✅
- **Fix Crítico**: Corrección de rutas de imágenes para compatibilidad con GitHub Pages
  - Cambio de paths absolutos (`/images/...`) a relativos (`./images/...`)
  - Archivos modificados: `constants.ts` (9 líneas), `PuzzleMap.tsx` (2 líneas)
- **Verificación Completa**: Aplicación probada y funcionando en:
  - ✅ Desarrollo local (`npm run dev`)
  - ✅ Preview de producción (`npm run preview`)
  - ✅ GitHub Pages (https://gp00.github.io/PuzzleCastillaLeon/)
- **Estado**: Todas las imágenes cargan correctamente en producción

### v3.1.0 (Diciembre 2025) - Deployment Ready
- **Infraestructura**: Configuración de GitHub Pages automatizada
- **CI/CD**: Scripts `predeploy` y `deploy` añadidos para validación y publicación
- **Documentación**: Actualización de guías de instalación y despliegue

### v3.0.0 (Diciembre 2025)
- **Cambio de Feedback**: Se han eliminado los círculos verdes genéricos. Ahora el mapa se completa con imágenes HD transparentes por provincia
- **Normalización de Activos**: Lógica de tratamiento de tildes para archivos de imagen
- **Pantalla Final**: Implementación de salida a página en blanco tras completar el puzle
- **Optimización de Capas**: Ajuste de `z-index` para que las zonas de drop siempre detecten el cursor por encima de las provincias ya colocadas
- **Corrección de Bugs**: Eliminado error inesperado al desmontar la aplicación durante la transición final

---

## 🚀 Despliegue en GitHub Pages

La aplicación está configurada para desplegarse automáticamente en **GitHub Pages** mediante el paquete `gh-pages`.

### 🌐 URL de Producción
**[https://gp00.github.io/PuzzleCastillaLeon/](https://gp00.github.io/PuzzleCastillaLeon/)**

### 📦 Configuración de Vite

El archivo `vite.config.ts` incluye la configuración necesaria para GitHub Pages:

```typescript
export default defineConfig({
  base: '/PuzzleCastillaLeon/',  // Base path para GitHub Pages
  plugins: [react()],
  // ...
})
```

**Importante**: El `base` path debe coincidir con el nombre del repositorio para que las rutas funcionen correctamente en GitHub Pages.

### 🔄 Comandos de Despliegue

#### Despliegue Completo (Recomendado)
```bash
npm run deploy
```

Este comando ejecuta automáticamente:
1. **`npm run predeploy`**: Ejecuta `npm run build` para generar la carpeta `dist/`
2. **`npm run deploy`**: Ejecuta `gh-pages -d dist` para subir el contenido a la rama `gh-pages`

#### Verificación Local Antes de Desplegar
```bash
# 1. Compilar para producción
npm run build

# 2. Previsualizar el build localmente
npm run preview
# Abre: http://localhost:4173/PuzzleCastillaLeon/

# 3. Si todo funciona correctamente, desplegar
npm run deploy
```

### ⚙️ Configuración de GitHub Pages

1. **Repositorio**: [https://github.com/gp00/PuzzleCastillaLeon](https://github.com/gp00/PuzzleCastillaLeon)
2. **Rama de despliegue**: `gh-pages` (generada automáticamente por `gh-pages`)
3. **Configuración en GitHub**:
   - Ve a: Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `root`

### 📝 Scripts en package.json

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### ✅ Verificación Post-Despliegue

Después de ejecutar `npm run deploy`, espera 1-2 minutos y verifica:

1. **Accede a la URL**: [https://gp00.github.io/PuzzleCastillaLeon/](https://gp00.github.io/PuzzleCastillaLeon/)
2. **Verifica que**:
   - ✅ El mapa base se muestra correctamente
   - ✅ Las 9 piezas de provincias tienen sus imágenes
   - ✅ No hay errores 404 en la consola del navegador (F12 → Console)
   - ✅ El drag & drop funciona correctamente
   - ✅ Los overlays aparecen al colocar piezas

### 🔍 Troubleshooting

Si las imágenes no cargan después del despliegue:
1. Verifica que las rutas en el código usen paths **relativos** (`./images/...`) no absolutos (`/images/...`)
2. Revisa la consola del navegador para errores 404
3. Confirma que el `base` en `vite.config.ts` coincide con el nombre del repositorio
4. Ejecuta `npm run preview` localmente para simular el entorno de producción

---
*Este documento es la referencia técnica definitiva para el desarrollo y mantenimiento del Puzzle Castilla y León.*
