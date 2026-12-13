import random
import re
import unicodedata

from respuestas import (
    PALABRAS_AGRADECIMIENTO,
    PALABRAS_SALUDO,
    PREGUNTAS,
    RESPUESTAS_AGRADECIMIENTO,
    RESPUESTAS_DESCONOCIDAS,
    RESPUESTAS_SALUDO,
)

PALABRAS_SALIDA = ["salir", "adios", "chao"]
PALABRAS_VACIAS = {
    "el", "la", "los", "las", "un", "una", "de", "del", "al", "en", "a", "y", "o",
    "que", "es", "me", "mi", "se", "por", "para", "con", "te", "lo", "itla", "hay",
}
UMBRAL_COINCIDENCIA = 0.5


def normalizar(texto):
    sin_tildes = unicodedata.normalize("NFD", texto.lower())
    sin_tildes = "".join(c for c in sin_tildes if unicodedata.category(c) != "Mn")
    return re.findall(r"[a-z0-9]+", sin_tildes)


def palabras_clave(palabras):
    return {p for p in palabras if p not in PALABRAS_VACIAS}


def calcular_coincidencia(palabras_usuario, variante):
    palabras_variante = palabras_clave(normalizar(variante))
    total = len(palabras_usuario) + len(palabras_variante)
    if not total:
        return 0
    return 2 * len(palabras_usuario & palabras_variante) / total


def buscar_respuesta(palabras_usuario):
    mejor_puntaje = 0
    mejor_respuesta = None
    for pregunta in PREGUNTAS:
        for variante in pregunta["variantes"]:
            puntaje = calcular_coincidencia(palabras_usuario, variante)
            if puntaje > mejor_puntaje:
                mejor_puntaje = puntaje
                mejor_respuesta = pregunta["respuesta"]
    return mejor_respuesta if mejor_puntaje >= UMBRAL_COINCIDENCIA else None


def obtener_respuesta(mensaje):
    palabras = normalizar(mensaje)
    clave = palabras_clave(palabras)

    respuesta = buscar_respuesta(clave)
    if respuesta:
        return respuesta
    if any(p in PALABRAS_SALUDO for p in palabras):
        return random.choice(RESPUESTAS_SALUDO)
    if any(p in PALABRAS_AGRADECIMIENTO for p in palabras):
        return random.choice(RESPUESTAS_AGRADECIMIENTO)
    return random.choice(RESPUESTAS_DESCONOCIDAS)


def es_salida(mensaje):
    return any(p in PALABRAS_SALIDA for p in normalizar(mensaje))


def main():
    print("Bot: Preguntame sobre el ITLA (escribe 'salir' para terminar)")
    while True:
        mensaje = input("You: ")
        if es_salida(mensaje):
            print("Bot: Hasta luego")
            break
        print("Bot: " + obtener_respuesta(mensaje))


if __name__ == "__main__":
    main()
