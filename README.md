# Lista de Tareas en React

Proyecto desarrollado con React y Vite para practicar la creacion de componentes, el uso de estados y la configuracion de un entorno de desarrollo moderno con JavaScript.

La aplicacion permite agregar tareas, asignarles un horario, marcarlas como completadas, editarlas y eliminarlas.

## Objetivo del Proyecto

El objetivo de este proyecto es desarrollar conocimientos basicos en React, incluyendo:

- Configuracion del entorno de programacion.
- Creacion de un proyecto con Vite.
- Programacion de componentes en React.
- Manejo de estados con `useState`.
- Renderizado de listas.
- Eventos de formulario.
- Documentacion del proyecto para subirlo a GitHub.

## Tecnologias Utilizadas

- React
- Vite
- JavaScript
- HTML
- CSS
- Node.js
- npm
- Visual Studio Code

## Funcionalidades

- Agregar nuevas tareas.
- Asignar un horario a cada tarea.
- Editar el texto y horario de una tarea.
- Marcar tareas como completadas.
- Eliminar tareas.
- Mostrar un mensaje cuando no hay tareas registradas.
- Interfaz con un diseno sencillo y responsivo.

## Requisitos Previos

Antes de ejecutar el proyecto es necesario tener instalado:

- Node.js en version LTS.
- npm, que se instala junto con Node.js.
- Visual Studio Code o cualquier editor de codigo.

Para verificar que Node.js y npm estan instalados correctamente, se pueden ejecutar estos comandos en la terminal:

```bash
node -v
npm -v
```

Si ambos comandos muestran una version, la instalacion fue correcta.

## Instalacion del Entorno

1. Entrar al sitio oficial de Node.js.
2. Descargar la version LTS.
3. Ejecutar el instalador descargado.
4. Aceptar los terminos de instalacion.
5. Mantener la configuracion por defecto.
6. Dar clic en `Install`.
7. Al finalizar, abrir una terminal y verificar la instalacion con:

```bash
node -v
npm -v
```

## Extensiones Recomendadas para Visual Studio Code

Para trabajar con React de forma mas comoda se recomiendan estas extensiones:

- ES7+ React/Redux/React-Native snippets.
- Prettier.
- React Developer Tools.

## Creacion del Proyecto

Para crear un proyecto de React con Vite se puede utilizar el siguiente comando:

```bash
npm create vite@latest mi-proyecto-react
```

Durante la configuracion:

1. Aceptar la instalacion de paquetes escribiendo `y`.
2. Seleccionar `React` como framework.
3. Seleccionar `JavaScript` como variante.
4. Elegir `No` si pregunta por `rolldown-vite` experimental.
5. Aceptar la instalacion de dependencias si se solicita.

Despues se entra a la carpeta del proyecto:

```bash
cd mi-proyecto-react
```

Y se instala lo necesario:

```bash
npm install
```

## Ejecucion del Proyecto

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

Vite mostrara una URL local similar a:

```bash
http://localhost:5173
```

Al abrir esa URL en el navegador se podra ver la aplicacion.

## Estructura del Proyecto

La estructura principal del proyecto es:

```text
lista-tareas-react/
+-- node_modules/
+-- public/
+-- src/
|   +-- App.jsx
|   +-- TodoApp.jsx
|   +-- main.jsx
|   +-- App.css
|   +-- index.css
+-- package.json
+-- README.md
+-- vite.config.js
```

## Archivos Principales

### `main.jsx`

Es el punto de entrada de la aplicacion. Este archivo renderiza el componente principal `App` dentro del elemento `root` del HTML.

### `App.jsx`

Es el componente principal de la aplicacion. Importa el componente `TodoApp` y lo muestra en pantalla.

```jsx
import TodoApp from "./TodoApp";
import "./App.css";

function App() {
  return (
    <div>
      <TodoApp />
    </div>
  );
}

export default App;
```

### `TodoApp.jsx`

Contiene la logica principal de la lista de tareas. En este componente se manejan los estados, el formulario y las acciones de agregar, editar, completar y eliminar tareas.

## Explicacion del Codigo

### Importacion de `useState`

```jsx
import { useState } from "react";
```

`useState` es un hook de React que permite crear variables de estado dentro de un componente funcional.

### Estados

El componente utiliza varios estados:

- `tareas`: arreglo donde se guardan todas las tareas.
- `texto`: valor escrito en el input de la tarea.
- `horario`: hora seleccionada para la tarea.
- `editando`: guarda el indice de la tarea que se esta editando.

Cada tarea se guarda como un objeto con esta estructura:

```js
{
  texto: "Comprar pan",
  horario: "15:00",
  completada: false
}
```

### Agregar Tareas

Cuando el usuario escribe una tarea y presiona el boton `Agregar`, se valida que el texto no este vacio. Despues se agrega una nueva tarea al arreglo `tareas`.

### Editar Tareas

Cada tarea tiene un boton `Editar`. Al presionarlo, el texto y horario de esa tarea se colocan nuevamente en el formulario. Luego el usuario puede modificar los datos y guardarlos.

### Marcar como Completada

Cada tarea tiene un checkbox. Al marcarlo, cambia el valor de `completada`. Si la tarea esta completada, el texto se muestra tachado.

### Eliminar Tareas

El boton `Eliminar` quita la tarea seleccionada del arreglo usando `filter()`.

### Renderizado

La lista de tareas se muestra usando `.map()`, que recorre el arreglo `tareas` y crea un elemento visual para cada tarea.

## Comandos Disponibles

Ejecutar el proyecto en desarrollo:

```bash
npm run dev
```

Generar una version de produccion:

```bash
npm run build
```

Revisar errores de estilo o codigo con ESLint:

```bash
npm run lint
```

Previsualizar la version generada:

```bash
npm run preview
```

## Resultado Final

El resultado final es una aplicacion sencilla de lista de tareas en React. Con ella puedo agregar actividades, ponerles horario, editarlas, marcarlas como completadas y eliminarlas.

Aunque es un proyecto pequeno, me sirvio para entender mejor como se estructura una aplicacion en React y como se manejan los datos dentro de un componente usando estados.

## Conclusiones

Este proyecto fue importante para mi porque me ayudo a dar mis primeros pasos trabajando con React. Al principio mi meta principal era lograr que la lista de tareas funcionara, pero durante el proceso tambien aprendi a configurar el entorno, crear componentes, manejar estados y documentar mejor un proyecto para subirlo a GitHub.

Siento que al final no solo hice una aplicacion funcional, sino tambien una documentacion que me puede servir para repasar y que tambien puede ayudar a otras personas que esten empezando con React. Este proyecto forma parte de mi aprendizaje y de mi portafolio personal.

El proyecto fue creado por mi, Javier Mendoza Mondragon. Considero que el resultado fue el esperado, pero tambien se que puede seguir mejorando con nuevas funciones como almacenamiento local, filtros, fechas, prioridades o categorias.
