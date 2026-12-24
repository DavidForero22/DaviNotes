---
title: "Fundamentos de JavaScript"
---

# Fundamentos

JavaScript es el lenguaje de programación de la web: HTML pone el contenido, CSS el aspecto y JavaScript el comportamiento. Con él una página puede reaccionar a lo que haces, calcular, pedir datos y cambiar sin recargarse.

Los ejemplos con «Resultado» se ejecutan en esta misma página. La forma más útil de ver qué pasa es `console.log`, que escribe en la consola.

---

## 1. Variables

Una **variable** es una caja con nombre donde guardas un valor. Se declaran con dos palabras:

- `const`: el nombre siempre apunta al mismo valor.
- `let`: el valor puede cambiar.

```js live

    const name = "Ana";
    let points = 10;

    points = points + 5;
    console.log(name, points);


```

**Consejo:** usa `const` por defecto y cambia a `let` solo cuando necesites reasignar. Verás `var` en código antiguo; en código nuevo no hace falta.

**Error habitual:** reasignar una constante. El programa se detiene con un `TypeError`.

```js

    // ❌ INCORRECTO (TypeError: Assignment to constant variable)
    const total = 10;
    total = 20;

    // ✅ CORRECTO: si va a cambiar, se declara con let
    let score = 10;
    score = 20;


```

---

## 2. Tipos de datos

Cada valor tiene un **tipo**, que decide qué puedes hacer con él.

| Tipo | Qué guarda | Ejemplo |
| :--- | :--- | :--- |
| `string` | Texto | `"hola"` |
| `number` | Números, con o sin decimales | `42`, `3.5` |
| `boolean` | Verdadero o falso | `true`, `false` |
| `undefined` | Todavía no tiene valor | `let x;` |
| `null` | Vacío a propósito | `null` |
| `object` | Grupos de datos | `{ age: 20 }`, `[1, 2]` |

El operador `typeof` dice el tipo de un valor:

```js live

    let city;

    console.log(typeof "hola");
    console.log(typeof 3.5);
    console.log(typeof true);
    console.log(city);


```

**Nota:** por un error antiguo del lenguaje, `typeof null` devuelve `"object"`. Para saber si un valor es `null`, compáralo con `=== null`.

### 2.1. Plantillas de texto

Con comillas invertidas puedes meter valores dentro de un texto usando `${}`:

```js live

    const product = "Cuaderno";
    const price = 2.5;

    console.log(`${product}: ${price} euros`);
    console.log(`Tres cuestan ${price * 3} euros`);


```

---

## 3. Operadores

Los operadores aritméticos son `+`, `-`, `*`, `/`, `%` (resto de una división) y `**` (potencia). Para comparar se usan `===`, `!==`, `>`, `<`, `>=` y `<=`. Para combinar condiciones, `&&` (y), `||` (o) y `!` (no).

```js live

    console.log(7 % 2);          // resto
    console.log(2 ** 3);         // potencia
    console.log(5 > 3 && 2 > 4);
    console.log(5 > 3 || 2 > 4);


```

**Error habitual:** comparar con `==`. Convierte los tipos antes de comparar y da resultados inesperados. Usa `===`, que exige el mismo tipo y el mismo valor.

```js

    // ❌ INCORRECTO: los dos dan true
    console.log(0 == "");
    console.log("1" == 1);

    // ✅ CORRECTO: los dos dan false
    console.log(0 === "");
    console.log("1" === 1);


```

El operador `??` da un valor de reserva solo cuando lo de la izquierda es `null` o `undefined`:

```js live

    const savedVolume = 0;

    console.log(savedVolume ?? 50); // 0 es un valor válido
    console.log(savedVolume || 50); // || descarta también el 0


```

---

## 4. Condicionales

`if` ejecuta un bloque solo si la condición se cumple. Con `else if` y `else` cubres el resto de casos.

```js live

    const grade = 7;

    if (grade >= 9) {
        console.log("Sobresaliente");
    } else if (grade >= 5) {
        console.log("Aprobado");
    } else {
        console.log("Suspenso");
    }

    // Operador ternario: condición ? siVerdadero : siFalso
    console.log(grade >= 5 ? "Pasa" : "Repite");


```

---

## 5. Bucles

Un **bucle** repite un bloque. `for` se usa cuando sabes cuántas veces, `while` mientras se cumpla una condición y `for...of` para recorrer una lista.

```js live

    for (let i = 1; i <= 3; i++) {
        console.log("Vuelta " + i);
    }

    for (const fruit of ["pera", "kiwi"]) {
        console.log(fruit);
    }

    let fuel = 3;
    while (fuel > 0) {
        fuel--;
    }
    console.log("Combustible:", fuel);


```

**Importante:** comprueba que la condición de un `while` llegue a ser falsa. Si no, el bucle no termina nunca y la pestaña se queda bloqueada.

---

## 6. Funciones

Una **función** es un bloque de código con nombre que puedes usar muchas veces. Recibe datos (parámetros) y puede devolver un resultado con `return`.

```js live

    function add(a, b) {
        return a + b;
    }

    // Función flecha: la forma corta
    const double = (number) => number * 2;

    // Parámetro con valor por defecto
    const greet = (name = "visitante") => `Hola, ${name}`;

    console.log(add(2, 3));
    console.log(double(8));
    console.log(greet());


```

**Error habitual:** olvidar el `return`. La función hace el cálculo, pero devuelve `undefined`.

```js

    // ❌ INCORRECTO: no devuelve nada
    function area(side) {
        side * side;
    }

    // ✅ CORRECTO: devuelve el resultado
    function square(side) {
        return side * side;
    }


```

---

## 7. Alcance de las variables

El **alcance** es la zona del código donde existe una variable. Con `const` y `let`, es el bloque `{}` donde se declara.

```js live

    const outside = "visible en todo el programa";

    if (true) {
        const inside = "solo existe aquí dentro";
        console.log(outside);
        console.log(inside);
    }

    console.log(typeof inside); // fuera del bloque ya no existe


```

En la siguiente lección agruparás datos con arrays y objetos. Como referencia, la mejor es <a href="https://developer.mozilla.org/es/docs/Web/JavaScript" class="doc-link" target="_blank" rel="noopener noreferrer" title="Documentación de JavaScript en MDN">MDN Web Docs</a>.
