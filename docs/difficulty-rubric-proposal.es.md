# Propuesta: rúbrica de dificultad

**Aplicada el 24/12/2026.** La referencia vigente es [el sistema de dificultad](difficulty-system.es.md); esto queda como registro del motivo de cada cambio. Las columnas «hoy» son las notas anteriores. Las notas se aplicaron tal cual; la tabla única de niveles se sustituyó después por una para cada dimensión, y Fundamental pasó a ser una estrella.

## 1. Reglas para puntuar

1. **Iniciación** mide lo necesario para un primer proyecto pequeño y útil. **Dominio**, lo necesario para resolver los problemas difíciles.
2. Se juzga **solo la tecnología**, no su campo: dominar CSS no incluye saber diseñar, ni dominar Docker incluye Kubernetes.
3. El **5 se reserva**: hace falta un hecho concreto de la fila. Si dudas entre dos notas, la menor.
4. En iniciación, **arquitectura y ecosistema no pasan de 3**: un primer proyecto no los exige.

## 2. Qué significa cada nota

| Criterio (peso) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Conocimientos previos (15 %) | Ninguno | La terminal o una tecnología sencilla | Un lenguaje o tecnología base | Varias bases de áreas distintas | Además, una disciplina aparte (matemáticas, sistemas) |
| Complejidad conceptual (20 %) | Se entiende al verlo | Cercano a lo ya conocido | Un modelo mental propio | Varios modelos que interactúan y sorprenden | Teoría difícil por sí sola (concurrencia, consistencia, geometría 3D) |
| Sintaxis y API (10 %) | Unas decenas de elementos | Pequeña y regular | Amplia, con convenciones; se consulta | Muy amplia, con rarezas o varias formas | Reglas difíciles por sí mismas |
| Depuración y herramientas (15 %) | El error se ve | Mensajes claros | Hace falta un inspector o depurador | Fallos silenciosos o indirectos | Fallos que no se reproducen a voluntad |
| Arquitectura y práctica (25 %) | El proyecto se organiza solo | Convenciones sencillas | Patrones conocidos que elegir | Decisiones que afectan a rendimiento y mantenimiento | Un mal diseño pone en riesgo los datos o obliga a rehacer |
| Ecosistema (15 %) | Casi nada alrededor | Pocas herramientas opcionales | Un conjunto habitual asentado | Varias opciones que compiten | Enorme y cambiante |

## 3. Niveles

Los mismos para las dos dimensiones, con tramos iguales. La columna de 0 a 10 es la conversión `(nota - 1) × 2,5`, por si prefieres mostrarla así.

| Nivel | Escala actual (1 a 5) | En 0 a 10 |
|---|---|---|
| Principiante | 1,00 – 1,80 | 0 – 2 |
| Básico | 1,81 – 2,60 | 2 – 4 |
| Intermedio | 2,61 – 3,40 | 4 – 6 |
| Avanzado | 3,41 – 4,20 | 6 – 8 |
| Experto | 4,21 – 5,00 | 8 – 10 |

## 4. Dominio

Las notas van en el orden: previos, conceptos, sintaxis, depuración, arquitectura, ecosistema.

| Tecnología | Notas hoy | Notas propuestas | Hoy | Propuesta | 0 a 10 | Motivo |
|---|---|---|---|---|---|---|
| HTML | 1 3 2 3 3 3 | 1 3 2 2 2 2 | 2,60 Intermedio | 2,05 **Básico** | 2,6 | API pequeña, errores fáciles de inspeccionar y diseñar un documento no compromete un sistema. |
| Git | 2 4 3 4 4 4 | 2 3 3 3 3 2 | 3,60 Avanzado | 2,70 **Intermedio** | 4,3 | Un modelo mental propio (el grafo de commits), sin teoría difícil aparte. Poco ecosistema alrededor. |
| Astro | 3 4 3 3 4 4 | 3 3 3 3 3 3 | 3,60 Avanzado | 3,00 **Intermedio** | 5,0 | Modelo propio y decisiones de renderizado acotadas. Ecosistema habitual, no enorme. |
| PHP | 2 4 3 4 4 3 | 2 3 3 3 4 3 | 3,45 Avanzado | 3,10 **Intermedio** | 5,3 | El modelo de petición y respuesta es directo; los fallos se siguen con un depurador. |
| CSS | 2 4 3 4 4 4 | 2 4 4 3 4 3 | 3,60 Avanzado | 3,40 **Intermedio** | 6,0 | Cascada, capas y modelos de maquetación interactúan; el diseño visual queda fuera. |
| Python | 2 4 3 3 4 3 | 2 4 3 3 4 4 | 3,30 Avanzado | 3,45 **Avanzado** | 6,1 | Empaquetado y frameworks con opciones que compiten: ecosistema 4. |
| Docker | 3 4 3 4 4 4 | 3 4 3 4 4 3 | 3,75 Experto | 3,60 **Avanzado** | 6,5 | Kubernetes queda fuera, así que el ecosistema baja a 3. |
| JavaScript | 2 5 3 3 4 5 | 2 4 4 3 4 5 | 3,80 Experto | 3,70 **Avanzado** | 6,8 | Ecosistema enorme y sintaxis con rarezas; sin teoría que sea difícil por sí sola. |
| React | 3 5 4 4 5 5 | 3 4 3 4 4 5 | 4,45 Experto | 3,90 **Avanzado** | 7,3 | Renderizado y hooks interactúan, pero no hay teoría de nivel 5. Elegir arquitectura pesa 4. |
| Node.js | 3 5 4 4 5 5 | 3 4 3 4 4 5 | 4,45 Experto | 3,90 **Avanzado** | 7,3 | El bucle de eventos sorprende; el riesgo de datos corresponde a la base de datos, no a Node. |
| Laravel | 4 5 4 4 5 5 | 4 4 4 4 4 4 | 4,60 Experto | 4,00 **Avanzado** | 7,5 | Ecosistema amplio pero muy unificado. Antes estaba empatado en la cima con Three.js. |
| MySQL | 3 5 4 4 5 4 | 3 5 3 5 5 3 | 4,30 Experto | 4,20 **Avanzado** | 8,0 | Transacciones y bloqueos no se reproducen a voluntad; un mal esquema compromete los datos. |
| MongoDB | 3 4 4 4 5 4 | 3 5 3 5 5 3 | 4,10 Experto | 4,20 **Avanzado** | 8,0 | Mismo criterio que MySQL: consistencia, réplicas y modelado. |
| Java | 3 5 4 4 5 4 | 3 5 4 5 4 5 | 4,30 Experto | 4,35 **Experto** | 8,4 | Concurrencia y memoria: teoría difícil y fallos que no se reproducen. |
| Three.js | 4 5 4 5 5 4 | 5 5 4 4 4 4 | 4,60 Experto | 4,35 **Experto** | 8,4 | Exige matemáticas y gráficos, una disciplina aparte, además de JavaScript. |

## 5. Iniciación

Solo cambian las notas de las tecnologías que incumplían la regla 4. **Los nombres sí cambian** en más casos, porque la tabla única llama Básico al tramo que hoy se llama Principiante. Fundamental se mantiene como marca aparte.

| Tecnología | Notas propuestas | Hoy | Propuesta |
|---|---|---|---|
| HTML (Fundamental) | 1 1 1 2 2 1 | 1,40 Principiante | 1,40 **Principiante** |
| Python | 1 2 2 2 2 2 | 1,85 Principiante | 1,85 **Básico** |
| PHP | 2 2 3 2 2 3 | 2,25 Principiante | 2,25 **Básico** |
| CSS (Fundamental) | 2 3 2 3 2 2 | 2,35 Principiante | 2,35 **Básico** |
| Git (Fundamental) | 1 3 3 3 3 1 | 2,40 Principiante | 2,40 **Básico** |
| Astro | 3 2 2 2 3 3 | 2,55 Principiante | 2,55 **Básico** |
| JavaScript (Fundamental) | 2 3 2 2 3 3 | 2,60 Principiante | 2,60 **Básico** |
| Java | 2 3 3 3 3 3 | 2,85 Básico | 2,85 **Intermedio** |
| MySQL | 2 3 3 3 3 3 (cambia) | 3,10 Básico | 2,85 **Intermedio** |
| Docker | 3 3 2 3 3 3 | 2,90 Básico | 2,90 **Intermedio** |
| Node.js | 3 3 2 3 3 3 (cambia) | 3,30 Básico | 2,90 **Intermedio** |
| MongoDB | 2 4 2 3 3 3 (cambia) | 3,10 Básico | 2,95 **Intermedio** |
| React | 3 3 3 3 3 3 (cambia) | 3,40 Básico | 3,00 **Intermedio** |
| Three.js | 4 4 3 4 3 3 | 3,50 Intermedio | 3,50 **Avanzado** |
| Laravel | 4 4 3 4 3 3 (cambia) | 4,05 Intermedio | 3,50 **Avanzado** |

## 6. Resultado

| Reparto de las 15 | Principiante | Básico | Intermedio | Avanzado | Experto |
|---|---|---|---|---|---|
| Dominio hoy | no existe | 0 | 1 | 5 | 9 |
| Dominio propuesto | 0 | 1 | 4 | 8 | 2 |
| Iniciación hoy | 7 | 6 | 2 | 0 | 0 |
| Iniciación propuesta | 1 | 6 | 6 | 2 | 0 |

## 7. Lo que conviene que revises

- **Avanzado pasa a ser el nivel lleno** en dominio. La cima queda despejada, pero la nota numérica sigue haciendo falta para distinguir.
- **Casos al límite**, donde un punto en un criterio cambia el nivel: MySQL y MongoDB (4,20), Java y Three.js (4,35) y Python (3,45).
- Son valoraciones mías, sin contrastar con otras personas. Varias de las notas actuales también las puse yo.
