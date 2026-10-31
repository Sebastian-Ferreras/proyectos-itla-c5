# Guia de exposicion - Practica 4: Lista de la compra

Duracion estimada: 6 a 8 minutos
Formato: video de YouTube con pantalla compartida (navegador y editor de codigo)

---

## 1. Introduccion (0:00 - 0:40)

**En pantalla:** la aplicacion abierta en el navegador

**Guion:**
Hola, mi nombre es Sebastian y en este video voy a explicar la Practica 4, una lista de la compra para el supermercado hecha con HTML, CSS y JavaScript puro, sin frameworks ni librerias
La aplicacion permite agregar productos, marcarlos como comprados, eliminarlos y ordenarlos alfabeticamente
Primero la voy a mostrar funcionando y luego voy a explicar el codigo de cada archivo

---

## 2. Demostracion de la aplicacion (0:40 - 2:30)

**En pantalla:** navegador con la aplicacion

**Guion:**
Empiezo agregando un producto, por ejemplo Leche, escribo en el campo y presiono el boton Agregar
El producto aparece en la lista y el campo se limpia solo
Ahora agrego Pan usando la tecla Enter, y tambien funciona
Si intento agregar un producto vacio, o escribo solo espacios, no se agrega nada
Para marcar un producto como comprado puedo usar el checkbox o hacer click sobre el nombre
Se ve tachado y en gris, y si lo vuelvo a presionar se desmarca
Cada producto tiene un boton Eliminar que lo quita de la lista
Por ultimo, el boton Ordenar A-Z ordena la lista alfabeticamente, y al presionarlo otra vez alterna a Z-A
El contador de arriba muestra cuantos productos hay y cuando la lista esta vacia aparece un mensaje

---

## 3. Estructura de archivos (2:30 - 3:15)

**En pantalla:** carpeta del proyecto en el editor

**Guion:**
El proyecto tiene tres archivos: index.html, styles.css y script.js
El index.html tiene la estructura, el styles.css los estilos y el script.js la logica
El script se enlaza al final del body con la etiqueta script src script.js, para que el HTML ya este cargado cuando el codigo se ejecute

---

## 4. Explicacion del HTML (3:15 - 4:00)

**En pantalla:** index.html

**Guion:**
Tenemos un formulario con un campo de texto y un boton de tipo submit
Usar un formulario permite que Enter y el boton funcionen con un solo evento
Debajo hay una barra con el contador y el boton de ordenar
Luego una lista vacia con id lista, donde JavaScript dibuja los productos, y un parrafo para el mensaje de lista vacia

---

## 5. Explicacion del CSS (4:00 - 4:45)

**En pantalla:** styles.css

**Guion:**
Los estilos usan una tarjeta blanca centrada sobre un fondo suave, con una paleta verde
Cada producto es una fila con checkbox, nombre y boton eliminar
La clase completado aplica text-decoration line-through y color gris, y esa es la diferencia visual que pide la practica
La clase oculto sirve para esconder el mensaje de lista vacia cuando hay productos

---

## 6. Explicacion del JavaScript (4:45 - 7:15)

**En pantalla:** script.js

**Guion:**
Los productos se guardan en un arreglo de objetos llamado productos
Cada objeto tiene un id, un nombre y un booleano completado
La funcion central es renderLista, que limpia la lista y recorre el arreglo con forEach para dibujar cada producto en el DOM
Cada vez que el arreglo cambia, se vuelve a llamar a renderLista

Para agregar, el evento submit del formulario toma el texto y le aplica trim
Con un if verifico que no este vacio, y si lo esta no hace nada
Si es valido, la funcion agregarProducto usa push para guardarlo, y despues limpio el campo

Para marcar como completado, la funcion alternarCompletado recorre el arreglo con forEach y cambia el valor de completado del producto con ese id
El checkbox y el nombre llaman a esta funcion con addEventListener

Para eliminar, la funcion eliminarProducto usa filter para crear un arreglo nuevo sin el producto que tiene ese id

Para ordenar, uso el metodo sort con localeCompare, que compara texto respetando el idioma espanol
Una variable llamada ascendente guarda el sentido actual, y cada vez que se presiona el boton se invierte, asi alterna entre A-Z y Z-A
Ademas el texto del boton cambia para indicar el siguiente orden

---

## 7. Cierre (7:15 - 7:45)

**En pantalla:** aplicacion funcionando

**Guion:**
Con esto se cumplen todos los requisitos: arreglo de objetos, funcion que redibuja la lista, funciones declaradas con function, condicionales if else, metodos de arreglos como push, filter, sort y forEach, y eventos con addEventListener
La pagina no muestra errores en la consola
Gracias por ver el video, y si te sirvio, dejame tu comentario

---

## Checklist antes de grabar

- Abrir la consola del navegador para mostrar que no hay errores
- Tener el editor con los tres archivos listos
- Probar los casos: vacio, solo espacios, Enter, completar, eliminar y ordenar dos veces
- Subir el video y copiar el enlace en la entrega
