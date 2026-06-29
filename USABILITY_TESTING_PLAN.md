# Planificación de Pruebas de Uso y Validación de Componentes
## Sitio Web: Desde el Oeste - Agencia Multimedia

Este documento establece la estrategia y los guiones de prueba para validar la usabilidad, accesibilidad y correcto funcionamiento de los componentes React desarrollados para el sitio de "Desde el Oeste".

---

## 1. Objetivos del Test
1. **Accesibilidad (WCAG 2.1 Nivel AA):** Garantizar que todos los elementos interactivos cumplan con los contrastes adecuados y cuenten con el etiquetado ARIA pertinente.
2. **Navegabilidad por Teclado:** Validar que un usuario pueda realizar todo el recorrido interactivo utilizando exclusivamente el teclado (`Tab`, `Shift + Tab`, `Enter`, `Space` y `Escape`).
3. **Responsividad (Mobile-First / Desktop-First):** Verificar que la composición asimétrica del Hero y la rejilla de Servicios se adapten de forma óptima a pantallas móviles, tablets y monitores de alta resolución.
4. **Validación Funcional de Hooks & State:** Garantizar que los efectos de glitch y la transición al abrir el visualizador de servicios funcionen sin retrasos ni pérdidas de datos.

---

## 2. Plan de Pruebas de Componentes (Unitarias e Integración)

Se recomienda implementar estas pruebas con **Jest** y **React Testing Library** (RTL).

### A. Componente: `Header`
- **Caso de Prueba 1: Renderizado básico**
  - *Acción:* Renderizar `<Header />`.
  - *Resultado esperado:* Debe mostrar el logo SVG de "Desde el Oeste" y los enlaces a "INICIO", "SERVICIOS" y "CONTACTO".
- **Caso de Prueba 2: Activación del scroll**
  - *Acción:* Simular scroll de ventana `window.scrollY = 100`.
  - *Resultado esperado:* El header debe adquirir la clase `.headerScrolled` que activa el fondo translúcido y reduce su tamaño de 80px a 64px.
- **Caso de Prueba 3: Interacción con el botón PLAY del encabezado**
  - *Acción:* Hacer clic en el botón "PLAY" superior.
  - *Resultado esperado:* Debe dispararse la función callback `onPlayClick` recibida como prop.

### B. Componente: `Hero` (Split-Screen)
- **Caso de Prueba 1: Adaptación de Pantalla Dividida**
  - *Acción:* Renderizar el componente en resoluciones mayores a 768px y menores a 768px.
  - *Resultado esperado:* En desktop, el contenedor principal debe tener `display: flex` con dos columnas. En móviles, debe colapsar a una columna (`flex-direction: column`).
- **Caso de Prueba 2: Interacción con el botón central PLAY**
  - *Acción:* Hacer clic en el botón principal flotante.
  - *Resultado esperado:* Debe disparar la función `onPlayClick` y provocar la transición en la aplicación.

### C. Componente: `MultimediaModal` (Foco y Accesibilidad)
- **Caso de Prueba 1: Bloqueo de Scroll de Fondo**
  - *Acción:* Abrir el modal (`isOpen = true`).
  - *Resultado esperado:* El estilo de `document.body.style.overflow` debe ser `'hidden'`. Al cerrarse, debe retornar a `'unset'`.
- **Caso de Prueba 2: Trampa de Foco (Focus Trap)**
  - *Acción:* Presionar la tecla `Tab` repetidamente dentro del modal abierto.
  - *Resultado esperado:* El foco no debe salir de los botones interactivos dentro del modal (pestañas y botón de cerrar). Si el foco está en el último elemento (ej. última pestaña), el siguiente `Tab` debe redirigir el foco al botón de cerrar.
- **Caso de Prueba 3: Tecla Escape**
  - *Acción:* Presionar la tecla `Escape` con el modal abierto.
  - *Resultado esperado:* Debe invocarse la función `onClose` para cerrar la vista actual.

---

## 3. Pruebas de Usabilidad Manuales (Guion de Usuario)

Para realizar en entornos de Staging/Producción (Vercel) con usuarios de prueba:

### Escenario A: Navegación Sin Ratón (Accesibilidad)
1. **Instrucciones para el usuario:** "Navega por la página utilizando únicamente tu teclado".
2. **Acciones:**
   - Usar `Tab` para enfocar los enlaces del menú superior.
   - Detenerse en el enlace "SERVICIOS" y presionar `Enter`. (Debe desplazarse suavemente a la sección).
   - Seguir tabulando hasta enfocar el botón flotante "PLAY" en el centro de la pantalla. Presionar `Enter`.
   - Verificar si el foco se desplaza automáticamente al botón cerrar "×" del modal.
   - Seleccionar otra pestaña dentro del modal (ej: "Fotografía Análoga") usando `Tab` y `Enter`.
   - Presionar `Escape` para cerrar el modal.
3. **Criterio de Aceptación:** El usuario no se queda atrapado en ningún bucle de foco y puede identificar perfectamente qué elemento está enfocado en todo momento (borde de foco visible y de alto contraste).

### Escenario B: Interacción Contextual en la Rejilla de Servicios
1. **Instrucciones para el usuario:** "Busca la sección de servicios y explora la especialidad de Fotografía Análoga".
2. **Acciones:**
   - Desplazarse hasta las tarjetas de servicios.
   - Encontrar la tarjeta central de "Fotografía Análoga".
   - Hacer clic en el botón "EXPLORAR →" de esta tarjeta.
3. **Criterio de Aceptación:** El modal debe abrirse directamente en la pestaña "Fotografía Análoga", mostrando la rejilla de fotos de la agencia en lugar de la pestaña por defecto (Video).

### Escenario C: Verificación Visual y de Rendimiento
1. **Instrucciones para el usuario/tester:** "Verifica el comportamiento responsive y de animaciones".
2. **Acciones:**
   - Redimensionar el navegador para simular resoluciones Mobile, Tablet y Desktop.
   - Verificar que no ocurran solapamientos de textos (el título Serif "DESDE EL OESTE" y el pixel "EL SWITCH" no deben superponerse).
   - Inspeccionar la presencia de la textura de grano de película analógica sobre el cielo azul en el lado derecho.
   - Observar que las formas orgánicas de la izquierda realicen su metamorfosis fluida sin tirones (framerate estable a 60fps).
3. **Criterio de Aceptación:** Los textos escalan proporcionalmente (usando `clamp()` o media queries). La superposición de grano cubre exactamente el 100% de la sección derecha sin causar barras de scroll horizontal.

---

## 4. Herramientas de Auditoría Recomendadas para Producción
- **Google Lighthouse:** Ejecutar auditorías semanales para asegurar una puntuación mínima de **95/100** en Accesibilidad y Mejores Prácticas.
- **Axe-core (Chrome Extension):** Para escaneo automático en tiempo real de violaciones de roles ARIA y contrastes.
- **Lector de Pantalla NVDA (Windows) / VoiceOver (macOS):** Ejecutar al menos una sesión de navegación completa con la pantalla apagada utilizando el lector de pantalla de voz para confirmar que todos los modales y tarjetas se describen correctamente.
