# Guia de montaje y capturas - Actividad Aguacate

## Contenido del proyecto

```
actividad_aguacate/
  main.py
  requirements.txt
  GUIA.md
  datos/avocado.csv
  salida/grafico_scatter.png
  salida/resultado_consola.txt
```

## 1 Requisitos

- Python 3.9 o superior, incluye pip
- Un editor opcional como Visual Studio Code

### Instalar Python en Windows

1. Descargar el instalador desde https://www.python.org/downloads/
2. Ejecutarlo y marcar la casilla Add python.exe to PATH antes de presionar Install Now
3. Abrir una terminal nueva y verificar la instalacion

```
python --version
pip --version
```

### Instalar Python en macOS o Linux

```
python3 --version
```

Si no aparece una version, instalar desde https://www.python.org/downloads/ o con el gestor de paquetes del sistema

En macOS o Linux use python3 y pip3 en lugar de python y pip en los comandos de la guia

## 2 Montaje del proyecto

1. Descomprimir actividad_aguacate.zip y abrir una terminal dentro de la carpeta actividad_aguacate
2. Crear el entorno virtual

```
python -m venv venv
```

3. Activar el entorno virtual

Windows

```
venv\Scripts\activate
```

Linux o macOS

```
source venv/bin/activate
```

4. Instalar las dependencias

```
pip install -r requirements.txt
```

5. Ejecutar el programa

```
python main.py
```

El programa imprime los resultados en la consola, guarda el grafico en salida/grafico_scatter.png y abre una ventana con el grafico

## 3 Capturas para el documento

Para que los 100 registros se vean completos conviene reducir el tamano de letra de la terminal o usar una ventana maximizada, y ejecutar cada captura desplazando la consola hasta la seccion indicada

| Captura | Punto del enunciado | Que debe verse |
|---------|---------------------|----------------|
| 1 | Punto 1 | La linea con las filas y columnas (18249 filas y 13 columnas) |
| 2 | Punto 2 | El encabezado y los primeros 100 registros, tomar varias capturas si no caben en una |
| 3 | Punto 3 | El encabezado y los ultimos 20 registros |
| 4 | Punto 4 | Precio minimo (0.44), maximo (3.25) y promedio (1.41) |
| 5 | Punto 5 | La ventana del grafico scatter con las tres regiones y su leyenda |
| 6 | Codigo | El archivo main.py abierto en el editor |

### Consejos

- Para ver la seccion que necesita, desplace la consola hasta el titulo numerado correspondiente, por ejemplo 3. Ultimos 20 registros
- Tambien puede redirigir la salida a un archivo para consultarla con calma

```
python main.py > salida/resultado_consola.txt
```

- Si cierra la ventana del grafico el programa termina, asi que tome la captura del grafico antes de cerrarla
- El mismo grafico queda guardado como imagen en salida/grafico_scatter.png por si prefiere insertarlo directamente en el documento

## 4 Regiones elegidas para el grafico

- California
- NewYork
- Chicago

Para usar otras regiones edite la lista REGIONES al inicio de main.py y use los nombres exactos que aparecen en la columna region del archivo, por ejemplo Boston, Seattle o Houston

## 5 Solucion de problemas

- Si aparece ModuleNotFoundError ejecute de nuevo pip install -r requirements.txt con el entorno virtual activado
- Si no se abre la ventana del grafico en un servidor sin pantalla, use la imagen guardada en salida/grafico_scatter.png
