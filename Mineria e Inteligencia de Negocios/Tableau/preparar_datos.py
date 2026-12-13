import csv
import json
from collections import Counter
from pathlib import Path

BASE = Path(__file__).resolve().parent
CSV_PATH = BASE / "netflix-titles (1).csv"
SALIDA = BASE / "datos.js"
TOP_DIRECTORES = 10
TOP_CLASIFICACIONES = 5
TIPO_PELICULA = "Movie"
TIPO_SERIE = "TV Show"


def cargar_titulos():
    with open(CSV_PATH, encoding="utf-8", newline="") as archivo:
        return list(csv.DictReader(archivo))


def separar(valor):
    return [parte.strip() for parte in valor.split(",") if parte.strip()]


def top_directores(titulos):
    conteo = Counter(d for t in titulos for d in separar(t["director"]))
    # desempate alfabetico para que el top 10 sea estable
    ordenados = sorted(conteo.items(), key=lambda par: (-par[1], par[0]))
    return [{"nombre": n, "titulos": c} for n, c in ordenados[:TOP_DIRECTORES]]


def peliculas_vs_series(titulos):
    conteo = Counter(t["type"] for t in titulos)
    return {"peliculas": conteo[TIPO_PELICULA], "series": conteo[TIPO_SERIE]}


def top_clasificaciones(titulos):
    total = Counter()
    por_tipo = {TIPO_PELICULA: Counter(), TIPO_SERIE: Counter()}
    for t in titulos:
        for clasificacion in separar(t["listed_in"]):
            total[clasificacion] += 1
            por_tipo[t["type"]][clasificacion] += 1
    return [
        {
            "nombre": nombre,
            "titulos": cantidad,
            "peliculas": por_tipo[TIPO_PELICULA][nombre],
            "series": por_tipo[TIPO_SERIE][nombre],
        }
        for nombre, cantidad in total.most_common(TOP_CLASIFICACIONES)
    ]


def guardar(datos):
    contenido = json.dumps(datos, ensure_ascii=False, indent=4)
    SALIDA.write_text(f"const DATOS = {contenido};\n", encoding="utf-8")
    print("Datos guardados en", SALIDA.name)


def main():
    titulos = cargar_titulos()
    print("Titulos cargados:", len(titulos))
    guardar({
        "directores": top_directores(titulos),
        "tipos": peliculas_vs_series(titulos),
        "clasificaciones": top_clasificaciones(titulos),
    })


if __name__ == "__main__":
    main()
