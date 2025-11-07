<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Proyecto: Quién es más probable que... - Juego para Parejas

Esta es una aplicación React creada con Vite para un juego de preguntas "Quién es más probable que..." diseñado específicamente para parejas.

## Tecnologías utilizadas:
- React 18
- Vite
- CSS vanilla
- localStorage para persistencia

## Estructura del proyecto:
- src/App.jsx: Componente principal
- src/preguntas.json: Datos de preguntas del juego
- src/components/: Componentes reutilizables
- src/styles/: Estilos CSS

## Estado del proyecto:
- [x] Proyecto inicializado
- [x] Archivo preguntas.json creado
- [x] Componente principal App.jsx implementado
- [x] Pantalla de inicio
- [x] Lógica de preguntas
- [x] Navegación entre preguntas
- [x] Cálculo de puntaje
- [x] Integración localStorage
- [x] Verificación juego completado
- [x] Estilos CSS
- [x] Botón borrar progreso
- [x] Pruebas completas

## Funcionalidades implementadas:
- Pantalla de inicio con bienvenida para parejas y detección de resultados previos
- Sistema de preguntas con opciones "Él", "Ella", "Ambos" usando radio buttons
- **Navegación bidireccional**: Botones "Anterior" y "Siguiente" durante el juego
- **Visor de preguntas**: Apartado especial para visualizar todas las preguntas con respuestas correctas y análisis de errores
- Barra de progreso visual durante el juego
- Cálculo automático de puntaje y porcentaje de aciertos
- Persistencia de datos con localStorage
- Pantalla de resultados con retroalimentación personalizada para parejas
- Botón para borrar progreso y reiniciar
- Diseño responsive y moderno
- 10 preguntas temáticas para parejas incluidas