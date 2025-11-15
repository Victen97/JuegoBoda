# ¿Quién es más probable que...? - Juego para Parejas

Una aplicación web interactiva creada con React y Vite para que las parejas jueguen "¿Quién es más probable que...?" y descubran qué tan bien se conocen.

## 🎮 Características

- **Juego para parejas**: Preguntas diseñadas específicamente para parejas
- **Opciones simples**: Solo tres opciones por pregunta: "Él", "Ella", "Ambos"
- **Navegación completa**: Puedes avanzar y retroceder entre preguntas
- **Análisis inteligente**: Visor que muestra solo respuestas relevantes (correctas e incorrectas)
- **Progreso persistente**: Los resultados se guardan automáticamente en localStorage
- **Interfaz responsive**: Funciona perfectamente en móviles y escritorio
- **Diseño romántico**: Interfaz limpia y atractiva con emojis de pareja
- **Gestión de progreso**: Opción para borrar progreso y empezar de nuevo

## 🚀 Instalación y uso

1. **Clonar o descargar el proyecto**
   ```bash
   cd MasProbable
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   - La aplicación estará disponible en `http://localhost:5173`

## 🛠️ Tecnologías utilizadas

- **React 18**: Biblioteca principal para la interfaz de usuario
- **Vite**: Herramienta de construcción rápida y eficiente
- **CSS vanilla**: Estilos personalizados sin frameworks
- **localStorage**: Persistencia de datos local

## 📁 Estructura del proyecto

```
src/
├── App.jsx          # Componente principal con toda la lógica del juego
├── App.css          # Estilos principales de la aplicación
├── preguntas.json   # Base de datos de preguntas del juego
├── main.jsx         # Punto de entrada de React
└── index.css        # Estilos globales básicos
```

## 🎯 Cómo funciona

1. **Pantalla de inicio**: Muestra bienvenida, resultados previos y opción para ver análisis de respuestas
2. **Juego**: Presenta preguntas una por una con tres opciones: "Él", "Ella", "Ambos"
3. **Navegación**: Botones "Anterior" y "Siguiente" para navegar libremente
4. **Progreso**: Barra visual que muestra el avance actual
5. **Resultados**: Calcula y muestra el puntaje final con retroalimentación para parejas
6. **Análisis inteligente**: Muestra solo respuestas correctas (si acertaste) o correctas + incorrectas (si fallaste)
7. **Persistencia**: Guarda automáticamente los resultados para futuras visitas

## 🔧 Personalización

### Agregar nuevas preguntas

Edita el archivo `src/preguntas.json`:

```json
{
  "preguntas": [
    {
      "id": 1,
      "pregunta": "¿Quién es más probable que...?",
      "opciones": ["Él", "Ella", "Ambos"],
      "respuestaCorrecta": 0
    }
  ]
}
```

Las opciones siempre deben ser:
- 0: "Él"
- 1: "Ella" 
- 2: "Ambos"

### Modificar estilos

Los estilos principales están en `src/App.css`. Puedes personalizar:
- Colores del tema
- Fuentes y tipografía
- Animaciones y transiciones
- Diseño responsive

## 📱 Funcionalidades implementadas

- ✅ Pantalla de inicio con bienvenida para parejas
- ✅ Sistema de preguntas con opciones "Él", "Ella", "Ambos"
- ✅ **Navegación bidireccional**: Botones "Anterior" y "Siguiente" durante el juego
- ✅ **Análisis inteligente**: Muestra solo respuestas relevantes con indicadores visuales
- ✅ **Persistencia de respuestas**: Guarda y analiza las respuestas del usuario
- ✅ Cálculo automático de puntaje
- ✅ Integración con localStorage
- ✅ Verificación de juego completado
- ✅ Estilos responsive
- ✅ Botón para borrar progreso
- ✅ Retroalimentación visual del progreso
- ✅ 10 preguntas temáticas para parejas

## 🚀 Scripts disponibles

```bash
npm run dev      # Ejecutar en modo desarrollo
npm run build    # Crear build de producción
npm run preview  # Previsualizar build de producción
npm run lint     # Ejecutar linter de código
```

## 🎨 Capturas de pantalla

- **Pantalla de inicio**: Bienvenida, opción de continuar desde resultado anterior y botón para ver análisis
- **Durante el juego**: Pregunta actual con opciones y barra de progreso, navegación bidireccional
- **Resultados**: Puntaje final con retroalimentación personalizada
- **Análisis inteligente**: Lista de preguntas con respuestas correctas e incorrectas destacadas

## 📝 Próximas mejoras

- [ ] Modo multijugador
- [ ] Categorías de preguntas
- [ ] Historial de partidas
- [ ] Compartir resultados
- [ ] Temas personalizables
- [ ] Sonidos y efectos

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Puedes:
- Agregar nuevas preguntas
- Mejorar el diseño
- Añadir nuevas funcionalidades
- Reportar bugs
- Sugerir mejoras

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Siéntete libre de usarlo y modificarlo.

---

¡Diviértanse jugando y descubriendo qué tan bien se conocen como pareja! 💕