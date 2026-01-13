# 🧠 Cuestionario Interactivo (Quiz Game)

¡Bienvenido a mi juego de preguntas y respuestas! Este es un proyecto de aplicación web interactiva desarrollada con tecnologías estándar para poner a prueba conocimientos generales.

El objetivo del proyecto fue crear una experiencia de usuario fluida, manejando la lógica del juego y la manipulación del DOM en tiempo real.

## 📋 Características

* **10 Preguntas Variadas:** Incluye temas de cultura general, ciencia, programación y videojuegos.
* **Feedback Inmediato:** Indicadores visuales (Verde/Rojo) instantáneos al seleccionar una respuesta.
* **Barra de Progreso:** Visualización dinámica del avance en el cuestionario.
* **Puntaje en Tiempo Real:** Contador de preguntas y puntaje actual.
* **Diseño Responsivo:** Adaptable a dispositivos móviles y escritorio (CSS Flexbox).
* **Totalmente en Español:** Interfaz y contenido traducidos y localizados.

## 🛠️ Tecnologías Utilizadas

* ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) **Estructura semántica.**
* ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) **Estilos, Flexbox y Media Queries.**
* ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) **Lógica de juego, Arrays y DOM Manipulation.**

## 📂 Estructura del Proyecto

El proyecto consta de tres archivos principales:

1.  `index.html`: La estructura y contenedores de la aplicación.
2.  `style.css`: Diseño visual, paleta de colores cálida y animaciones.
3.  `script.js`: Contiene el array de objetos con las preguntas y toda la lógica de control.

## 🚀 Cómo ejecutarlo

Este proyecto no requiere instalación de dependencias ni servidores complejos.

1.  Clona este repositorio o descarga los archivos.
2.  Abre el archivo `index.html` en tu navegador web favorito (Chrome, Firefox, Edge).
3.  ¡Disfruta el juego!

## 🧩 Fragmento de Código

El manejo de las preguntas se realiza mediante un array de objetos, lo que hace que el juego sea fácilmente escalable para agregar más preguntas en el futuro:

```javascript
const quizQuestions = [
  {
    question: "¿Quién pintó la Mona Lisa?",
    answers: [
      { text: "Vincent van Gogh", correct: false },
      { text: "Leonardo da Vinci", correct: true },
      // ... más opciones
    ],
  },
  // ... más preguntas
];