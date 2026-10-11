import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

pd.set_option("display.max_columns", None)
pd.set_option("display.width", 250)
pd.set_option("display.max_colwidth", 30)

print("Paso 1 - Cargar el archivo")
df = pd.read_csv("netflix_titles.csv")
print("Filas:", df.shape[0], "Columnas:", df.shape[1])

print("\nPaso 2 - Primeros 10 registros")
print(df.head(10))

print("\nPaso 3 - Ultimos 15 registros")
print(df.tail(15))

print("\nPaso 4 - Estadisticos basicos")
print(df.describe(include="all"))

print("\nPaso 5 - Completar datos vacios con ceros")
print("Vacios antes:")
print(df.isna().sum())
df = df.astype(object).fillna(0)
print("Vacios despues:")
print(df.isna().sum())

print("\nPaso 6 - Grafico de barras peliculas vs series")
df["release_year"] = df["release_year"].astype(int)
rango = df[(df["release_year"] >= 2010) & (df["release_year"] <= 2021)]
conteo = rango.groupby(["release_year", "type"]).size().unstack(fill_value=0)
conteo = conteo.reindex(range(2010, 2022), fill_value=0)
conteo = conteo.rename(columns={"Movie": "Peliculas", "TV Show": "Series"})
print(conteo)

ax = conteo[["Peliculas", "Series"]].plot(kind="bar", figsize=(12, 6), color=["#1f77b4", "#d62728"], width=0.8)
ax.set_title("Peliculas vs Series por anio de estreno (2010 - 2021)")
ax.set_xlabel("Anio de estreno")
ax.set_ylabel("Cantidad de titulos")
ax.legend(title="Tipo")
ax.grid(axis="y", alpha=0.3)
plt.xticks(rotation=0)
plt.tight_layout()
plt.savefig("grafico_peliculas_vs_series.png", dpi=150)
print("Grafico guardado como grafico_peliculas_vs_series.png")
