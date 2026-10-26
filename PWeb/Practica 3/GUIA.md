# Guion de exposicion - Practica 3 Mi Rincon Personal ahora interactivo

Duracion estimada: 6 a 8 minutos
Formato: grabacion de pantalla con voz, editor de codigo a un lado y navegador al otro

## 1. Introduccion (0:00 - 0:40)

Pantalla: la pagina abierta en el navegador

Texto sugerido:
- Hola, soy Sebastian Ferreras, estudiante de Desarrollo de Software en ITLA
- En este video explico la Practica 3, donde tome mi pagina Mi Rincon Personal de la Practica 2 y le agregue interactividad con JavaScript puro
- No use frameworks ni librerias, solo JavaScript
- Voy a mostrar las tres funcionalidades: modo oscuro y claro, contador de me gusta y boton de leer mas

## 2. Estructura del proyecto (0:40 - 1:30)

Pantalla: carpeta del proyecto con los tres archivos

Texto sugerido:
- El proyecto tiene tres archivos: index.html, styles.css y script.js
- index.html y styles.css vienen de la Practica 2 y los mantuve
- script.js es el archivo nuevo y esta enlazado al final del body con la etiqueta script y el atributo src
- Lo pongo al final para que el HTML ya exista cuando el script lo busque

## 3. Cambios en el HTML (1:30 - 2:30)

Pantalla: index.html, resaltar los elementos nuevos

Texto sugerido:
- Agregue un boton con id btn-modo en el encabezado
- Al parrafo Sobre mi le puse el id texto-sobre-mi y la clase recortado
- Agregue un boton con id btn-leer-mas junto al boton de contactar
- Agregue un boton de me gusta con id btn-like y un span con id contador-like que muestra el numero
- El body empieza con la clase modo-oscuro porque la Practica 2 ya era oscura y asi se ve igual que antes

## 4. Cambios en el CSS (2:30 - 3:30)

Pantalla: styles.css

Texto sugerido:
- Todos los colores estan en variables dentro de root, con los valores del tema claro
- Cuando el body tiene la clase modo-oscuro, esas mismas variables se redefinen con los colores oscuros de la Practica 2
- Gracias a esto, cambiar de modo es solo agregar o quitar una clase, no hay que tocar cada elemento
- La clase recortado usa line-clamp de 3 lineas con overflow hidden para mostrar el parrafo cortado
- Agregue transiciones para que el cambio de color sea suave

## 5. El JavaScript paso a paso (3:30 - 6:00)

Pantalla: script.js

### Seleccion de elementos y variable
- Uso getElementById para guardar los botones y textos en constantes
- Declaro una variable let llamada totalLikes iniciada en cero para guardar el conteo

### Funcionalidad 1: modo oscuro y claro
- La funcion alternarModo usa classList.toggle para agregar o quitar modo-oscuro en el body
- Luego llama a actualizarTextoModo
- Esa funcion tiene un if else: si el body tiene la clase modo-oscuro el boton dice Modo claro, y si no, dice Modo oscuro

### Funcionalidad 2: contador de me gusta
- La funcion sumarLike incrementa la variable totalLikes
- Despues actualiza el textContent del span con el numero y el texto me gusta
- El valor vive en la variable y se refleja en el DOM en cada click

### Funcionalidad 3: leer mas y leer menos
- La funcion alternarTexto hace toggle de la clase recortado en el parrafo
- Un if else revisa si el parrafo quedo recortado: si es asi el boton dice Leer mas, si no, dice Leer menos

### Eventos
- Con addEventListener conecto cada boton con su funcion usando el evento click
- Al final llamo a actualizarTextoModo una vez para que el boton arranque con el texto correcto

## 6. Demostracion en vivo (6:00 - 7:15)

Pantalla: navegador

Pasos:
- Click en Modo claro y mostrar como cambia toda la pagina y el texto del boton
- Click otra vez para volver al modo oscuro
- Presionar el boton de me gusta varias veces y mostrar como sube el contador
- Click en Leer mas para ver el texto completo y que el boton diga Leer menos
- Click en Leer menos para volver a recortarlo
- Abrir la consola del navegador con F12 y mostrar que no hay errores

## 7. Requisitos cumplidos (7:15 - 7:45)

- Funciones declaradas con function
- addEventListener con el evento click
- Estructuras condicionales if else
- Seleccion y modificacion real del DOM: texto y clases
- Sin errores en consola
- Sin frameworks ni librerias

## 8. Cierre (7:45 - 8:00)

Texto sugerido:
- Asi queda mi Mi Rincon Personal con interactividad real
- Gracias por ver el video, nos vemos en la proxima practica
