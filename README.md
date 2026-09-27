# Cronograma de Aprendizaje: C# → Stack del Proyecto

Cronograma de referencia de **~10 semanas**, pensado para alguien con experiencia previa en programación y en C#/.NET a nivel de proyecto (no un principiante absoluto), acelerando fundamentos y profundizando en lo específicamente nuevo: Clean Architecture, PostgreSQL/Npgsql e integración de storage en la nube. Ajusta los rangos según tu ritmo real — son un punto de partida, no una obligación.

## Vista general

| Semana(s) | Enfoque | Módulo de la guía |
|---|---|---|
| 0 (1-2 días) | Diagnóstico de fundamentos | Módulo 0 |
| 1 | Fundamentos de C# (repaso acelerado) | Módulo 1 |
| 2 | C# intermedio-avanzado | Módulo 2 |
| 3-5 | ASP.NET Core Web API + Clean Architecture | Módulo 3 |
| 6-7 | PostgreSQL + EF Core (Npgsql) | Módulo 4 |
| 8 | Seguridad: JWT + BCrypt | Módulo 5 |
| 9 (parte) | Almacenamiento en la nube | Módulo 6 |
| 9-10 | Integración frontend + proyecto integrador | Módulo 7 + práctica |

---

## Semana 0 — Diagnóstico (1-2 días)

- Resolver el ejercicio diagnóstico del Módulo 0 sin ayuda externa.
- Definir, según el resultado, si el Módulo 1 se recorre en 3 días o en 1 semana completa.

## Semana 1 — Fundamentos de C#

- Días 1-2: tipos, control de flujo, colecciones.
- Días 3-4: OOP completo (herencia, polimorfismo, interfaces), manejo de excepciones.
- Día 5: genéricos y nullable reference types.
- Fin de semana: ejercicios 1-4 del Módulo 1 + iniciar módulo "Foundational C# with Microsoft" en freeCodeCamp en paralelo.

## Semana 2 — C# intermedio-avanzado

- Días 1-2: delegates, eventos, extension methods.
- Día 3: records y pattern matching avanzado.
- Días 4-5: async/await en profundidad (el tema donde más vale la pena invertir tiempo extra).
- Fin de semana: LINQ avanzado y `IQueryable` vs `IEnumerable`, ejercicios 1-4 del Módulo 2.

## Semanas 3-5 — ASP.NET Core + Clean Architecture

- Semana 3: anatomía de una Web API en .NET, middleware pipeline, DI nativa; comenzar la trayectoria de Microsoft Learn de ASP.NET Core.
- Semana 4: Clean Architecture — estudiar a fondo el repositorio de referencia (Jason Taylor o eShopOnWeb), migrar mentalmente GastosApp a esta estructura (ejercicio 1).
- Semana 5: Repository + Unit of Work, DTOs, validación, middleware de excepciones global; implementar el CRUD completo del ejercicio 2 y 3.

