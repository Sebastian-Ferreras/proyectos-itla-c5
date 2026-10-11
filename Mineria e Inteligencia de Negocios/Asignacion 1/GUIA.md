# Guia para montar el proyecto y tomar las capturas

## 1. Contenido del proyecto

- main.py: script con los 6 pasos de la actividad
- netflix_titles.csv: conjunto de datos
- requirements.txt: librerias necesarias (pandas y matplotlib)
- grafico_peliculas_vs_series.png: grafico generado por el script
- capturas: carpeta donde guardar las capturas para el documento

## 2. Requisitos

- Python 3.9 o superior
- Un editor como VS Code o PyCharm, o simplemente una terminal

Verificar la version de Python:

```
python --version
```

## 3. Montar el proyecto

1. Descomprimir el archivo zip en una carpeta, por ejemplo Documentos/actividad_netflix
2. Abrir la carpeta en VS Code (Archivo, Abrir carpeta) o abrir una terminal dentro de ella
3. Crear el entorno virtual:

```
python -m venv venv
```

4. Activar el entorno virtual:

Windows:

```
venv\Scripts\activate
```

Linux o Mac:

```
source venv/bin/activate
```

5. Instalar las librerias:

```
pip install -r requirements.txt
```

6. Ejecutar el script:

```
python main.py
```

Al terminar se crea el archivo grafico_peliculas_vs_series.png en la misma carpeta

## 4. Capturas para el documento

Para ver toda la salida sin que se corte, maximiza la terminal o usa el panel de terminal de VS Code en pantalla completa
Si la salida es muy larga, ejecuta cada paso por separado o desplazate hacia arriba para capturar cada seccion
Guarda cada captura en la carpeta capturas con el nombre sugerido

| Captura | Que debe verse | Nombre sugerido |
|---|---|---|
| 1 | Codigo de main.py con la carga del archivo y la linea Paso 1 en la salida, con filas y columnas | 01_carga.png |
| 2 | Salida del Paso 2 con los primeros 10 registros | 02_head_10.png |
| 3 | Salida del Paso 3 con los ultimos 15 registros | 03_tail_15.png |
| 4 | Salida del Paso 4 con los estadisticos basicos | 04_estadisticos.png |
| 5 | Salida del Paso 5 con los vacios antes y despues, donde todo queda en 0 | 05_vacios.png |
| 6 | Tabla de conteo por anio y el grafico de barras abierto | 06_grafico.png |

Atajos para capturar pantalla:

- Windows: tecla Windows + Shift + S
- Mac: Command + Shift + 4
- Linux: Impr Pant o la herramienta de capturas del sistema

## 5. Sugerencia de estructura del documento

1. Portada con nombre, matricula y asignatura
2. Introduccion breve sobre el conjunto de datos de Netflix
3. Una seccion por cada paso con su captura y una explicacion corta
4. Conclusiones sobre lo observado en el grafico

## 6. Observaciones utiles para el informe

- El conjunto tiene 6234 registros y 13 columnas, de los cuales 4265 son peliculas y 1969 son series
- Las columnas con datos vacios antes de la limpieza son director (1969), cast (570), country (476), date_added (11) y rating (10)
- El ultimo anio de estreno disponible en los datos es 2020, por eso 2021 aparece en cero en el grafico
- Las peliculas superan a las series en casi todos los anios, excepto en 2019 donde las series son 443 y las peliculas 400

## 6.1 Posibles problemas

- Si aparece el error ModuleNotFoundError, el entorno virtual no esta activado o falta ejecutar pip install
- Si aparece FileNotFoundError, ejecuta el script desde la carpeta donde esta netflix_titles.csv
- En algunos equipos el comando es python3 en lugar de python
