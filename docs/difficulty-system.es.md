# Sistema de dificultad

⬅️ [Volver al README](../README.es.md)

🌐 [English](difficulty-system.md) · Español

Cada tecnología (lenguajes, herramientas y frameworks) tiene **dos dificultades independientes**:

- **Iniciación** («Getting started» en inglés): lo difícil que resulta empezar a aprenderla desde cero o con los requisitos previos indicados.
- **Dominio** («Mastery»): lo difícil que resulta conocerla a fondo y usarla con solvencia en escenarios complejos.

No hay un único nivel que intente representar las dos cosas.

Toda la lógica vive en [`src/data/difficulty.ts`](../src/data/difficulty.ts), que es la única fuente de verdad. Los datos solo guardan las puntuaciones de los criterios, y el score y el nivel se calculan siempre con esa función. Ningún componente debe repetir la fórmula ni los umbrales.

## 1. Niveles

Cada dimensión tiene **cuatro niveles**. Comparten colores y casi todos los nombres, pero dominio empieza un nombre más arriba: nadie domina algo a nivel principiante.

| Nivel interno  | Español      | Inglés       | Dimensión  | Significado                                                                               |
| -------------- | ------------ | ------------ | ---------- | ----------------------------------------------------------------------------------------- |
| `beginner`     | Principiante | Beginner     | Iniciación | Requiere poca experiencia previa; es adecuada para un primer contacto.                    |
| `basic`        | Básico       | Basic        | Las dos    | Requiere algunas nociones previas. Cubre las funciones habituales y las tareas sencillas. |
| `intermediate` | Intermedio   | Intermediate | Las dos    | Exige una base sólida y comprender varios conceptos relacionados.                         |
| `advanced`     | Avanzado     | Advanced     | Las dos    | Presupone conocimientos amplios y requiere resolver escenarios complejos.                 |
| `expert`       | Experto      | Expert       | Dominio    | Dominio excepcional, incluidos sus mecanismos internos, límites y optimización.           |

«Fundamental» no es un nivel, sino una marca aparte (ver el apartado 4).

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

### 2.1. Qué significa cada nota

Reglas para puntuar:

1. **Iniciación** mide lo necesario para un primer proyecto pequeño y útil. **Dominio**, lo necesario para resolver los problemas difíciles.
2. Se juzga **solo la tecnología**, no su campo: dominar CSS no incluye saber diseñar, ni dominar Docker incluye Kubernetes.
3. El **5 se reserva**: hace falta un hecho concreto de la fila. Si dudas entre dos notas, la menor.
4. En iniciación, **arquitectura y ecosistema no pasan de 3**: un primer proyecto no los exige.

| Criterio                  | 1                            | 2                                     | 3                                     | 4                                                    | 5                                                                     |
| ------------------------- | ---------------------------- | ------------------------------------- | ------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------- |
| Conocimientos previos     | Ninguno                      | La terminal o una tecnología sencilla | Un lenguaje o tecnología base         | Varias bases de áreas distintas                      | Además, una disciplina aparte (matemáticas, sistemas)                 |
| Complejidad conceptual    | Se entiende al verlo         | Cercano a lo ya conocido              | Un modelo mental propio               | Varios modelos que interactúan y sorprenden          | Teoría difícil por sí sola (concurrencia, consistencia, geometría 3D) |
| Sintaxis y API            | Unas decenas de elementos    | Pequeña y regular                     | Amplia, con convenciones; se consulta | Muy amplia, con rarezas o varias formas              | Reglas difíciles por sí mismas                                        |
| Depuración y herramientas | El error se ve               | Mensajes claros                       | Hace falta un inspector o depurador   | Fallos silenciosos o indirectos                      | Fallos que no se reproducen a voluntad                                |
| Arquitectura y práctica   | El proyecto se organiza solo | Convenciones sencillas                | Patrones conocidos que elegir         | Decisiones que afectan a rendimiento y mantenimiento | Un mal diseño pone en riesgo los datos o obliga a rehacer             |
| Ecosistema                | Casi nada alrededor          | Pocas herramientas opcionales         | Un conjunto habitual asentado         | Varias opciones que compiten                         | Enorme y cambiante                                                    |

## 3. Umbrales

Los cortes son los mismos en las dos dimensiones; cambian los nombres. Cada límite superior pertenece a su nivel: 2,60 es Principiante en iniciación y 2,61 ya es Básico.

| Score       | Iniciación   | Dominio    |
| ----------- | ------------ | ---------- |
| 1,00 – 2,60 | Principiante | Básico     |
| 2,61 – 3,40 | Básico       | Intermedio |
| 3,41 – 4,20 | Intermedio   | Avanzado   |
| 4,21 – 5,00 | Avanzado     | Experto    |

Los tramos se definen una sola vez, en `INITIATION_THRESHOLDS` y `MASTERY_THRESHOLDS`, y la leyenda de la web los lee de ahí.

## 4. La marca Fundamental

`Fundamental` representa **importancia curricular, no una puntuación**:

- Solo se asigna con `isFundamental: true` en los datos, y solo cuando la tecnología es esencial para el itinerario formativo. Nunca porque sea sencilla.
- No cambia ningún score ni ningún nivel: la tecnología muestra sus niveles como las demás.
- En la interfaz es una **estrella azul a la derecha del nombre**, en el listado de tecnologías, y al final del título en su ficha ([`FundamentalStar.astro`](../src/components/difficulty/FundamentalStar.astro)). La leyenda explica qué significa.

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

1. Puntúa los seis criterios de **iniciación** pensando en alguien que empieza con los requisitos previos indicados, con la [rúbrica](#21-qué-significa-cada-nota).
2. Puntúa los seis criterios de **dominio** con la misma rúbrica y comparando con las tecnologías ya valoradas.
3. Añade `isFundamental: true` solo si es esencial en el itinerario. Nunca por ser fácil.
4. Añade la tecnología, con el score y el nivel que esperas, a la tabla `expected` de [`tests/data-difficulty.test.ts`](../tests/data-difficulty.test.ts).
5. Ejecuta `npm test` y `npm run build`.

No hace falta tocar componentes ni traducciones: los niveles y sus textos ya existen.

## 7. Valoraciones actuales

Los criterios aparecen en orden: prerequisites, conceptualComplexity, syntaxApi, debuggingTools, architecturePractice y ecosystem.

| Tecnología   | Criterios de iniciación | Iniciación        | Criterios de dominio | Dominio         |
| ------------ | ----------------------- | ----------------- | -------------------- | --------------- |
| Java         | 2 3 3 3 3 3             | 2,85 Básico       | 3 5 4 5 4 5          | 4,35 Experto    |
| Python       | 1 2 2 2 2 2             | 1,85 Principiante | 2 4 3 3 4 4          | 3,45 Avanzado   |
| PHP          | 2 2 3 2 2 3             | 2,25 Principiante | 2 3 3 3 4 3          | 3,10 Intermedio |
| Astro        | 3 2 2 2 3 3             | 2,55 Principiante | 3 3 3 3 3 3          | 3,00 Intermedio |
| React        | 3 3 3 3 3 3             | 3,00 Básico       | 3 4 3 4 4 5          | 3,90 Avanzado   |
| ★ HTML       | 1 1 1 2 2 1             | 1,40 Principiante | 1 3 2 2 2 2          | 2,05 Básico     |
| Docker       | 3 3 2 3 3 3             | 2,90 Básico       | 3 4 3 4 4 3          | 3,60 Avanzado   |
| ★ Git        | 1 3 3 3 3 1             | 2,40 Principiante | 2 3 3 3 3 2          | 2,70 Intermedio |
| Node.js      | 3 3 2 3 3 3             | 2,90 Básico       | 3 4 3 4 4 5          | 3,90 Avanzado   |
| MySQL        | 2 3 3 3 3 3             | 2,85 Básico       | 3 5 3 5 5 3          | 4,20 Avanzado   |
| MongoDB      | 2 4 2 3 3 3             | 2,95 Básico       | 3 5 3 5 5 3          | 4,20 Avanzado   |
| ★ JavaScript | 2 3 2 2 3 3             | 2,60 Principiante | 2 4 4 3 4 5          | 3,70 Avanzado   |
| ★ CSS        | 2 3 2 3 2 2             | 2,35 Principiante | 2 4 4 3 4 3          | 3,40 Intermedio |
| Three.js     | 4 4 3 4 3 3             | 3,50 Intermedio   | 5 5 4 4 4 4          | 4,35 Experto    |
| Laravel      | 4 4 3 4 3 3             | 3,50 Intermedio   | 4 4 4 4 4 4          | 4,00 Avanzado   |
| Tailwind CSS | 3 2 3 2 2 2             | 2,25 Principiante | 3 3 4 3 3 3          | 3,10 Intermedio |
| Bootstrap    | 2 2 3 2 2 2             | 2,10 Principiante | 3 2 4 3 3 3          | 2,90 Intermedio |

La estrella (★) marca las tecnologías Fundamentales. Son valoraciones revisadas con la rúbrica del apartado 2.1.

## 8. Dónde se muestra

- **Listado de tecnologías y filas de frameworks:** los dos niveles, cada uno junto al nombre de su dimensión ([`DifficultySummary.astro`](../src/components/difficulty/DifficultySummary.astro)).
- **Estrella de Fundamental:** en la fila del listado y en el título de la ficha.
- **Ficha de cada tecnología:** los dos niveles con su score sobre 5 ([`InfoBox.astro`](../src/components/languages/InfoBox.astro)).
- **Leyendas** de la página de tecnologías y de la ayuda: qué significa cada nivel de cada dimensión ([`DifficultyLegend.astro`](../src/components/difficulty/DifficultyLegend.astro)).
- **Badge** de un nivel ([`DifficultyBadge.astro`](../src/components/difficulty/DifficultyBadge.astro)): el nivel siempre aparece como texto y el color solo lo refuerza.

Los textos están en `src/i18n/ui.ts`, con las claves `difficulty.*` e `info.*`, en inglés y español. Por ahora no hay filtros ni ordenaciones por dificultad.
