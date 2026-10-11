from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd

BASE = Path(__file__).resolve().parent
RUTA_CSV = BASE / "datos" / "avocado.csv"
RUTA_GRAFICO = BASE / "salida" / "grafico_scatter.png"
REGIONES = ["California", "NewYork", "Chicago"]
COLORES = ["#1b7837", "#c51b7d", "#2166ac"]


def cargar_datos():
    return pd.read_csv(RUTA_CSV, index_col=0)


def mostrar_dimensiones(df):
    filas, columnas = df.shape
    print("1. Dimensiones del conjunto de datos")
    print(f"El conjunto tiene {filas} filas y {columnas} columnas")
    print()


def mostrar_primeros(df, cantidad=100):
    print(f"2. Primeros {cantidad} registros")
    print(df.head(cantidad).to_string())
    print()


def mostrar_ultimos(df, cantidad=20):
    print(f"3. Ultimos {cantidad} registros")
    print(df.tail(cantidad).to_string())
    print()


def mostrar_estadisticas_precio(df):
    precio = df["AveragePrice"]
    print("4. Precio del aguacate")
    print(f"Precio minimo: {precio.min():.2f}")
    print(f"Precio maximo: {precio.max():.2f}")
    print(f"Precio promedio: {precio.mean():.2f}")
    print()


def generar_scatter(df):
    print("5. Grafico scatter de year contra AveragePrice")
    fig, ax = plt.subplots(figsize=(10, 6))
    for region, color in zip(REGIONES, COLORES):
        subconjunto = df[df["region"] == region]
        ax.scatter(
            subconjunto["year"],
            subconjunto["AveragePrice"],
            label=region,
            color=color,
            alpha=0.5,
            s=30,
        )
    ax.set_title("Precio promedio del aguacate por anio en tres regiones")
    ax.set_xlabel("year")
    ax.set_ylabel("AveragePrice")
    ax.set_xticks(sorted(df["year"].unique()))
    ax.grid(True, alpha=0.3)
    ax.legend(title="Region")
    fig.tight_layout()
    RUTA_GRAFICO.parent.mkdir(exist_ok=True)
    fig.savefig(RUTA_GRAFICO, dpi=150)
    print(f"Grafico guardado en {RUTA_GRAFICO}")
    plt.show()


def main():
    df = cargar_datos()
    mostrar_dimensiones(df)
    mostrar_primeros(df)
    mostrar_ultimos(df)
    mostrar_estadisticas_precio(df)
    generar_scatter(df)


if __name__ == "__main__":
    main()
