# Sistema de dificultad

⬅️ [Volver al README](../README.es.md)

🌐 [English](difficulty-system.md) · Español

Cada tecnología (lenguajes, herramientas y frameworks) tiene **dos dificultades independientes**:

- **Iniciación** («Getting started» en inglés): lo difícil que resulta empezar a aprenderla desde cero o con los requisitos previos indicados.
- **Dominio** («Mastery»): lo difícil que resulta conocerla a fondo y usarla con solvencia en escenarios complejos.

No hay un único nivel que intente representar las dos cosas.

Toda la lógica vive en [`src/data/difficulty.ts`](../src/data/difficulty.ts), que es la única fuente de verdad. Los datos solo guardan las puntuaciones de los criterios, y el score y el nivel se calculan siempre con esa función. Ningún componente debe repetir la fórmula ni los umbrales.

## 1. Niveles

### 1.1. Iniciación

| Nivel interno  | Español      | Inglés       | Significado                                                                    |
| -------------- | ------------ | ------------ | ------------------------------------------------------------------------------ |
| `fundamental`  | Fundamental  | Fundamental  | Tecnología esencial dentro del itinerario formativo. No significa que sea fácil. |
| `beginner`     | Principiante | Beginner     | Adecuada para un primer contacto; requiere poca experiencia previa.            |
| `basic`        | Básico       | Basic        | Requiere algunas nociones previas o tiene una curva de entrada moderada.       |
| `intermediate` | Intermedio   | Intermediate | Exige una base sólida y comprender varios conceptos relacionados.              |
| `advanced`     | Avanzado     | Advanced     | La entrada es exigente y presupone conocimientos previos amplios.              |

### 1.2. Dominio

| Nivel interno  | Español    | Inglés       | Significado                                                                                     |
| -------------- | ---------- | ------------ | ----------------------------------------------------------------------------------------------- |
| `basic`        | Básico     | Basic        | Usar las funciones habituales y resolver tareas sencillas.                                      |
| `intermediate` | Intermedio | Intermediate | Desarrollar soluciones completas y resolver problemas habituales con autonomía.                 |
| `advanced`     | Avanzado   | Advanced     | Conocimiento profundo, resolver escenarios complejos y tomar decisiones técnicas fundamentadas. |
| `expert`       | Experto    | Expert       | Dominio excepcional, incluidos sus mecanismos internos, límites, optimización y producción.     |

«Nivel profesional» no equivale automáticamente a `expert`.

## 2. Criterios y fórmula

Las dos dimensiones y todas las categorías usan los mismos seis criterios con los mismos pesos. Lo que cambia es cómo se interpreta cada criterio según el tipo de tecnología, pero no hay pesos distintos por categoría.

| Criterio (en el código) | Peso | Qué evalúa                                                                  |
| ----------------------- | ---: | --------------------------------------------------------------------------- |
| `prerequisites`         | 15 % | Conocimientos previos necesarios para empezar o profundizar.                |
| `conceptualComplexity`  | 20 % | Dificultad de los conceptos y modelos mentales que hay que comprender.      |
| `syntaxApi`             | 10 % | Complejidad de la sintaxis, las APIs, las convenciones y las formas de uso. |
| `debuggingTools`        | 15 % | Dificultad de depurar y de manejar las herramientas propias del entorno.    |
| `architecturePractice`  | 25 % | Complejidad de aplicarla en proyectos reales y diseñar soluciones.          |
| `ecosystem`             | 15 % | Amplitud y complejidad del ecosistema, herramientas e integraciones.        |

Cada criterio es un **entero de 1 a 5**: 1 muy baja, 2 baja, 3 moderada, 4 alta y 5 muy alta.

```
score = Σ(puntuación del criterio × peso) / 100
```

La suma se hace con enteros, así que el resultado es exacto. Se redondea a dos decimales y siempre es múltiplo de 0,05.

## 3. Umbrales

Cada límite superior pertenece a su nivel: 2,60 es Principiante y 2,61 ya es Básico.

| Iniciación  | Nivel por puntuación |
| ----------- | -------------------- |
| 1,00 – 1,80 | Principiante \*      |
| 1,81 – 2,60 | Principiante         |
| 2,61 – 3,40 | Básico               |
| 3,41 – 4,20 | Intermedio           |
| 4,21 – 5,00 | Avanzado             |

\* La franja de 1,00 a 1,80 corresponde a las tecnologías Fundamentales, pero **la puntuación nunca asigna Fundamental por sí sola**. Si una tecnología cae en esa franja y no está marcada como esencial, se muestra como Principiante.

| Dominio     | Nivel      |
| ----------- | ---------- |
| 1,00 – 1,80 | Básico     |
| 1,81 – 2,60 | Intermedio |
| 2,61 – 3,60 | Avanzado   |
| 3,61 – 5,00 | Experto    |

El dominio tiene un nivel menos, así que sus franjas no son iguales que las de iniciación. Es intencionado.

## 4. La regla Fundamental

`Fundamental` representa **importancia curricular, no una puntuación**:

- Solo se asigna con `isFundamental: true` en los datos, y solo cuando la tecnología es esencial para el itinerario formativo. Nunca porque sea sencilla.
- Su score de iniciación se calcula igual que el de las demás y se conserva. En la ficha de la tecnología aparece junto al badge, por ejemplo «Por puntuación: Principiante · 2,40 / 5».
- No afecta al dominio.
- En la interfaz lleva un icono de estrella y un doble contorno, para no confundirlo con el nivel más bajo.

Ahora mismo solo **HTML**, **CSS**, **Git** y **JavaScript** son Fundamentales.

## 5. Cómo se guarda en los datos

`LanguageItem` (en [`languages.ts`](../src/data/languages.ts)) y `Framework` (en [`frameworks.ts`](../src/data/frameworks.ts)) tienen un campo `difficulty` de tipo `DifficultyRating`:

```typescript
difficulty: {
    initiation: { prerequisites: 1, conceptualComplexity: 3, syntaxApi: 3, debuggingTools: 3, architecturePractice: 3, ecosystem: 1 },
    mastery: { prerequisites: 2, conceptualComplexity: 4, syntaxApi: 3, debuggingTools: 4, architecturePractice: 4, ecosystem: 4 },
    isFundamental: true, // Solo en tecnologías esenciales; si no lo es, se omite
},
```

El score y el nivel **no se guardan**. Se obtienen con `resolveDifficulty(rating, name)`, que además valida los datos y lanza un error si algo no cuadra. Como los componentes la llaman al renderizar, `npm run build` falla con un dato inválido.

La validación comprueba:

- Que estén las dos dimensiones.
- Que estén los seis criterios, sin criterios desconocidos, y que cada uno sea un entero de 1 a 5.
- Que los pesos sean enteros positivos y sumen 100.
- Que el score quede entre 1 y 5.
- Que `isFundamental`, si aparece, sea booleano.

## 6. Valorar una tecnología nueva

1. Puntúa los seis criterios de **iniciación** pensando en alguien que empieza con los requisitos previos indicados.
2. Puntúa los seis criterios de **dominio** pensando en usarla con solvencia en proyectos reales complejos.
3. Añade `isFundamental: true` solo si es esencial en el itinerario. Nunca por ser fácil.
4. Añade la tecnología, con el score y el nivel que esperas, a la tabla `expected` de [`tests/data-difficulty.test.ts`](../tests/data-difficulty.test.ts).
5. Ejecuta `npm test` y `npm run build`.

No hace falta tocar componentes ni traducciones: los niveles y sus textos ya existen.

## 7. Valoraciones actuales

Los criterios aparecen en orden: prerequisites, conceptualComplexity, syntaxApi, debuggingTools, architecturePractice y ecosystem.

| Tecnología | Criterios de iniciación | Iniciación               | Criterios de dominio | Dominio           |
| ---------- | ----------------------- | ------------------------ | -------------------- | ----------------- |
| Java       | 2 3 3 3 3 3             | 2,85 Básico              | 3 5 4 4 5 4          | 4,30 Experto      |
| Python     | 1 2 2 2 2 2             | 1,85 Principiante        | 2 4 3 3 4 3          | 3,30 Avanzado     |
| PHP        | 2 2 3 2 2 3             | 2,25 Principiante        | 2 4 3 4 4 3          | 3,45 Avanzado     |
| Astro      | 3 2 2 2 3 3             | 2,55 Principiante        | 3 4 3 3 4 4          | 3,60 Avanzado     |
| React      | 3 3 3 3 4 4             | 3,40 Básico              | 3 5 4 4 5 5          | 4,45 Experto      |
| HTML       | 1 1 1 2 2 1             | 1,40 **Fundamental**     | 1 3 2 3 3 3          | 2,60 Intermedio   |
| Docker     | 3 3 2 3 3 3             | 2,90 Básico              | 3 4 3 4 4 4          | 3,75 Experto      |
| Git        | 1 3 3 3 3 1             | 2,40 **Fundamental**     | 2 4 3 4 4 4          | 3,60 Avanzado     |
| Node.js    | 3 3 2 3 4 4             | 3,30 Básico              | 3 5 4 4 5 5          | 4,45 Experto      |
| MySQL      | 2 3 3 3 4 3             | 3,10 Básico              | 3 5 4 4 5 4          | 4,30 Experto      |
| MongoDB    | 2 4 2 3 3 4             | 3,10 Básico              | 3 4 4 4 5 4          | 4,10 Experto      |
| JavaScript | 2 3 2 2 3 3             | 2,60 **Fundamental**     | 2 5 3 3 4 5          | 3,80 Experto      |
| CSS        | 2 3 2 3 2 2             | 2,35 **Fundamental**     | 2 4 3 4 4 4          | 3,60 Avanzado     |
| Three.js   | 4 4 3 4 3 3             | 3,50 Intermedio          | 4 5 4 5 5 4          | 4,60 Experto      |
| Laravel    | 4 4 3 4 4 5             | 4,05 Intermedio          | 4 5 4 4 5 5          | 4,60 Experto      |

Los scores calculados coinciden con las estimaciones iniciales del análisis previo, sin discrepancias.

## 8. Dónde se muestra

- **Listado de tecnologías y filas de frameworks:** los dos niveles, cada uno junto al nombre de su dimensión ([`DifficultySummary.astro`](../src/components/difficulty/DifficultySummary.astro)).
- **Ficha de cada tecnología:** los dos niveles con su score sobre 5 ([`InfoBox.astro`](../src/components/languages/InfoBox.astro)).
- **Leyendas** de la página de tecnologías y de la ayuda: qué significa cada nivel de cada dimensión ([`DifficultyLegend.astro`](../src/components/difficulty/DifficultyLegend.astro)).
- **Badge** de un nivel ([`DifficultyBadge.astro`](../src/components/difficulty/DifficultyBadge.astro)): el nivel siempre aparece como texto y el color solo lo refuerza.

Los textos están en `src/i18n/ui.ts`, con las claves `difficulty.*` e `info.*`, en inglés y español. Por ahora no hay filtros ni ordenaciones por dificultad.
