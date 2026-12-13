SITIO_WEB = "itla.edu.do"

PALABRAS_SALUDO = ["hola", "klk", "saludos", "buenas", "buenos"]

# Cada entrada agrupa las formas de preguntar lo mismo y su respuesta
PREGUNTAS = [
    {
        "variantes": [
            "que es el itla",
            "que es el instituto tecnologico de las americas",
            "me puedes hablar del itla",
            "quienes son el itla",
            "de que trata el itla",
        ],
        "respuesta": "El ITLA (Instituto Tecnologico de las Americas) es una institucion de educacion superior "
                     "dominicana especializada en tecnologia.",
    },
    {
        "variantes": [
            "donde queda el itla",
            "donde esta ubicado el itla",
            "cual es la direccion del itla",
            "como llego al itla",
            "ubicacion del itla",
        ],
        "respuesta": "El ITLA esta en el Km 27 de la Autopista Las Americas, La Caleta, Boca Chica, Santo Domingo.",
    },
    {
        "variantes": [
            "que carreras ofrece el itla",
            "que carreras tiene el itla",
            "que puedo estudiar en el itla",
            "cuales son las carreras del itla",
            "que programas academicos hay",
        ],
        "respuesta": "El ITLA ofrece carreras tecnologicas como Desarrollo de Software, Redes de Informacion, "
                     "Multimedia, Mecatronica, Seguridad Informatica, Ciencia de Datos e Inteligencia Artificial.",
    },
    {
        "variantes": [
            "como me inscribo en el itla",
            "como puedo ingresar al itla",
            "cual es el proceso de admision",
            "como aplicar al itla",
            "quiero entrar al itla que hago",
        ],
        "respuesta": "Debes completar la solicitud de admision en el portal del ITLA, entregar tus documentos "
                     "y realizar el proceso de ingreso que indique la institucion.",
    },
    {
        "variantes": [
            "que requisitos piden para entrar al itla",
            "que documentos necesito para inscribirme",
            "cuales son los requisitos de admision",
            "que papeles hay que llevar al itla",
            "requisitos para ser estudiante del itla",
        ],
        "respuesta": "Por lo general se pide el bachillerato terminado, documento de identidad, acta de nacimiento "
                     "y fotos. Confirma la lista actual en el sitio web.",
    },
    {
        "variantes": [
            "cuanto cuesta estudiar en el itla",
            "cual es el costo de la inscripcion",
            "cuanto se paga por cuatrimestre",
            "que precio tiene la matricula del itla",
            "tiene costo el itla",
        ],
        "respuesta": "Los costos cambian segun la carrera y el periodo, y existen becas. "
                     "Consulta el monto vigente con admisiones.",
    },
    {
        "variantes": [
            "cuanto dura una carrera en el itla",
            "cuantos cuatrimestres tiene una carrera",
            "en cuanto tiempo me graduo del itla",
            "cuanto tiempo toma graduarse",
            "duracion de las carreras",
        ],
        "respuesta": "Las carreras de tecnologo se cursan por cuatrimestres y duran alrededor de dos anios "
                     "y medio, segun el plan de estudios.",
    },
    {
        "variantes": [
            "el itla da becas",
            "hay becas en el itla",
            "como consigo una beca en el itla",
            "existen ayudas economicas para estudiar",
            "puedo estudiar con beca",
        ],
        "respuesta": "Si, el ITLA cuenta con programas de becas y apoyo economico. "
                     "Los requisitos se consultan con la oficina de admisiones.",
    },
    {
        "variantes": [
            "que titulo da el itla",
            "que titulo obtengo al graduarme",
            "el itla da titulo de ingeniero",
            "que grado academico otorga el itla",
            "con que titulo salgo del itla",
            "que titulo me dan",
        ],
        "respuesta": "Al terminar una carrera obtienes el titulo de Tecnologo en el area que estudiaste.",
    },
    {
        "variantes": [
            "cual es la pagina web del itla",
            "como contacto al itla",
            "donde encuentro mas informacion del itla",
            "tienen pagina web",
            "como me comunico con el itla",
        ],
        "respuesta": f"Puedes encontrar mas informacion y datos de contacto en {SITIO_WEB}.",
    },
    {
        "variantes": [
            "que horario tiene el itla",
            "en que horarios dan clases",
            "hay clases en la noche",
            "cual es el horario de las clases",
            "a que hora abre el itla",
        ],
        "respuesta": "El ITLA ofrece distintos turnos de clases. El horario de cada materia se publica "
                     "al momento de la inscripcion.",
    },
]

RESPUESTAS_SALUDO = ["Hola, soy el asistente del ITLA. En que te puedo ayudar?"]

RESPUESTAS_AGRADECIMIENTO = ["Siempre a la orden"]

PALABRAS_AGRADECIMIENTO = ["gracias", "thanks", "agradezco"]

RESPUESTAS_DESCONOCIDAS = [
    "No estoy seguro de lo que preguntas, puedes decirlo de otra forma?",
    "Solo puedo responder preguntas sobre el ITLA, como carreras, ubicacion o admision",
    f"No tengo esa informacion, revisa {SITIO_WEB}",
]
