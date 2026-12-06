# Elementos que hacen que la web parezca genérica

Lista de problemas detectados en la auditoría de diseño, para resolverlos poco a poco.

**Punto de partida:** se mantiene el diseño actual y su juego de colores oscuro y morado. La idea es iterar sobre lo que ya existe, no sustituirlo.

## Prioridad: sobrecarga en la navegación

La portada ofrece diez opciones iguales, el menú lateral once y hay que recordar el orden de las lecciones. Es lo más importante a corregir.

### Decidido

- **Portada:** pasa a ser una página de bienvenida que explica qué es el sitio, cómo se organiza la información y cómo orientarse. Tiene buscador para comprobar si un lenguaje o herramienta está registrado. El listado completo va al final, parecido al actual.
- **Índice de cada lenguaje o herramienta:** sin menú lateral, solo con el header.
- **Guías:** menú lateral solo del lenguaje actual, con sus lecciones en orden y el índice de la página que se está leyendo.
- **Header:** el buscador en la primera línea y las migas debajo, con un texto más pequeño. Desaparece el botón "Volver".

### Propuesto, por confirmar

- Retirar la ventana de ayuda "?" también del resto de páginas (su contenido ya está en la portada).

### Orden de implementación propuesto

1. **Hecho.** Header nuevo y quitar el menú lateral de los índices (incluye arreglar el desbordamiento horizontal). 
2. **Hecho.** Menú lateral de las guías: lecciones del lenguaje actual e índice de la página, generado a partir de los títulos. Se quitaron los índices escritos a mano en las guías.
3. **Hecho.** Buscador unificado en el header: lenguajes y herramientas, lecciones y texto. Falta llevarlo a la portada (paso 4).
4. **Hecho, textos pendientes de revisión.** Portada de bienvenida.

## Otros problemas

### 1. Texto con degradado

- **Dónde:** "Notes" en el logotipo (portada y menú lateral) y el "0" del 404.
- **Por qué parece genérico:** es un efecto decorativo muy repetido en webs generadas con IA.
- **Solución (hecho):** "Davi" va en blanco y "Notes" en morado liso (`.brand-mark` en [global.css](../src/styles/global.css)).

### 2. Página 404 con terminal falsa

- **Dónde:** [404.astro](../src/pages/404.astro) y [NotFound.astro](../src/components/pages/NotFound.astro).
- **Por qué parece genérico:** acumula varios clichés a la vez (ventana con tres puntos, resplandor en el número, degradado y botón en forma de píldora). Además no se parece al resto del sitio.
- **Solución (hecho):** header del sitio, el icono del cuaderno, un mensaje, el buscador y un enlace al inicio.

### 3. Tarjetas para todo

- **Dónde:** portada, conceptos clave, frameworks y navegación entre lecciones.
- **Por qué parece genérico:** todo tiene la misma caja redondeada, así que nada destaca. Los conceptos son una secuencia, pero se muestran como un catálogo.
- **Solución (hecho):**
  - Portada (hecho): filas con icono, descripción y nivel ([LanguageRow.astro](../src/components/languages/LanguageRow.astro)).
  - Conceptos clave (hecho): ruta numerada con la guía de instalación como paso 0; ya no hay botón de instalación al final.
  - Siguiente y anterior lección (hecho): enlaces de texto bajo una línea fina.
  - Frameworks (hecho): fuera de la ruta principal, cada uno es una fila con su descripción y su nivel; al abrirla (solo una a la vez) muestra sus lecciones como una ruta más pequeña.

### 4. Portada predecible

- **Dónde:** [HomePage.astro](../src/components/pages/HomePage.astro).
- **Por qué parece genérico:** titular centrado y subtítulo corto. La cuadrícula de tarjetas ya está al final y los niveles y por dónde empezar ya se ven; queda por decidir el aspecto de la cabecera.
- **Solución (hecho):** la portada es una pregunta, «¿Qué quieres aprender?», con un titular enorme que sube palabra a palabra y un buscador grande que sugiere nombres. Debajo, tres frases sobre cómo funcionan los apuntes y un enlace a la página nueva «Todos los lenguajes y herramientas» ([TechnologiesPage.astro](../src/components/pages/TechnologiesPage.astro)), donde está el listado con filtro por categoría.

### 5. Rejilla de puntos de fondo

- **Dónde:** portada (`.background-grid` en [global.css](../src/styles/global.css)).
- **Por qué parece genérico:** adorno de plantilla que no aporta nada al contenido.
- **Solución (hecho):** quitada de la portada y de la 404.

### 6. Animaciones sin función

- **Dónde:** ya no queda aparición escalonada ni elevación en tarjetas, lecciones o frameworks. Quedan: el logotipo del menú lateral y el botón de ayuda crecen al pasar el cursor ([SideBar.astro](../src/components/layout/SideBar.astro), [HelpModal.astro](../src/components/ui/HelpModal.astro)), el subrayado animado de los enlaces, el botón de subir y la ventana de ayuda.
- **Por qué parece genérico:** se mueven sin comunicar nada. La aparición escalonada, además, retrasa la lectura.
- **Solución (hecho):** se anima solo para responder, orientar o mostrar un cambio.
  - Logotipo: «Notes» se aclara; ya no crece.
  - Ayuda: la ventana nace del botón «?» y vuelve a él; el botón muestra «Ayuda» si te detienes.
  - Enlaces de las guías: subrayado fijo que engorda al pasar el cursor, y ↗ en los que salen del sitio.
  - Botón de subir: anillo que se llena con lo leído; sin desplazamientos ni turquesa.
  - Cambio de página: solo se funde el contenido.
  - Flecha de la portada: rebota dos veces y se queda quieta.

### 7. Cajas con franja lateral

- **Dónde:** elemento activo del menú lateral ([global.css](../src/styles/global.css)) y recomendación de la ventana de ayuda ([HelpModal.astro](../src/components/ui/HelpModal.astro)).
- **Por qué parece genérico:** una caja redondeada con una barra de color a un lado es un recurso muy típico.
- **Solución (hecho):** en el menú lateral las lecciones son una ruta numerada, como en el índice del lenguaje, y la activa es el número relleno. La recomendación de la ayuda es un apartado más, separado por una línea (y con el texto sobre Astro corregido).

### 8. Emojis como iconos

- **Dónde:** las marcas de correcto e incorrecto en los ejemplos de código de las guías.
- **Por qué parece genérico:** cambian según el sistema operativo y dan aspecto de plantilla.
- **Solución (hecho):** cada ejemplo incorrecto va sobre un fondo rojizo y cada correcto sobre uno verdoso, con un aspa o una marca dibujada en el margen ([code-examples.mjs](../src/utils/code-examples.mjs)). Las líneas largas se parten, así que en móvil no se corta nada.

### 9. Tipografía sin dirección

- **Dónde:** todo el sitio usa la fuente del sistema (`system-ui`). El código usa la monoespaciada por defecto, a 13 px.
- **Por qué parece genérico:** no hay una letra que identifique el proyecto.
- **Solución (hecho):** Recursive, servida desde la propia web ([fonts.css](../src/styles/fonts.css)). El texto va recto, los títulos y el logotipo en su versión suelta, como de cuaderno, y el código en la monoespaciada, a 14 px.

### 10. Poca identidad propia

- **Dónde:** en general.
- **Por qué parece genérico:** aparte del morado, nada distingue la web de otra documentación oscura. Lo más llamativo son los logos de otras tecnologías. Los textos tienen recursos propios (analogías, "Error habitual", ejemplos correctos e incorrectos) que el diseño no destaca.
- **Solución (hecho):** los apuntes tienen voz propia. Las negritas de las guías se ven como subrayadas con rotulador, y «Error habitual», «Nota», «Consejo» e «Importante» tienen su rótulo con un círculo en el margen ([notes.mjs](../src/utils/notes.mjs)). Los logotipos de las tecnologías se mantienen, porque se reconocen enseguida.

### 11. Inconsistencias de color y proporción

- **Dónde:** índices, guías y portada.
- **Por qué resta personalidad:** hay cuatro fondos oscuros casi iguales; el color de cada lenguaje aparece en su índice pero no en sus guías; las tarjetas de la portada cambian de ancho según cuántas tenga la categoría.
- **Solución (hecho):**
  - Un solo fondo gris para todas las páginas; el código va sobre uno más oscuro (`--dark-bg` y `--code-bg` en [global.css](../src/styles/global.css)).
  - Cada lenguaje conserva su color en el título de su índice, porque le da personalidad propia; el resto del sitio usa el morado.
  - Se mantienen los anchos y se ordenan los detalles: la portada empieza donde el logotipo, todos los separadores son iguales, el código tiene las esquinas redondeadas y la ficha de dificultad ya no es una caja.
  - Las tarjetas de distinto ancho desaparecieron con la portada nueva.

## Fallos funcionales (aparte de la estética)

No hacen que la web parezca genérica, pero conviene no perderlos de vista.

- [x] Índices y guías se desbordaban en horizontal (96 px en escritorio y 40 px en móvil).
- [x] En la portada móvil, el botón de ayuda y el selector de idioma tapaban el título.
- [x] En las guías, las líneas llegaban a unos 150-168 caracteres en una pantalla de 1440 px (ahora el texto se limita a 66ch).
- [x] En móvil, la cabecera fija medía entre 136 y 164 px (ahora 77 px: en móvil las migas van en una sola línea, sin «Inicio», con «Lenguajes» abreviado y la página actual recortada si no cabe).
