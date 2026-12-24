---
title: "Arrays y objetos en JavaScript"
---

# Arrays y objetos

Casi nunca trabajas con un solo dato. Los arrays guardan listas ordenadas y los objetos agrupan datos con nombre. Entre los dos puedes representar casi cualquier cosa: un carrito de la compra, una lista de usuarios o la respuesta de un servidor.

---

## 1. Arrays

Un **array** es una lista ordenada. Cada elemento tiene una posición, y la primera es la `0`.

```js live

    const colors = ["rojo", "verde"];

    colors.push("azul");            // añade al final
    console.log(colors);
    console.log(colors[0]);         // primer elemento
    console.log(colors.at(-1));     // último elemento
    console.log(colors.length);     // cuántos hay

    colors.pop();                   // quita el último
    console.log(colors.includes("azul"));


```

---

## 2. Métodos para recorrer y transformar

Estos métodos reciben una función y la aplican a cada elemento. No modifican el array original.

| Método | Devuelve |
| :--- | :--- |
| `map` | Un array nuevo con cada elemento transformado |
| `filter` | Solo los elementos que cumplen una condición |
| `find` | El primer elemento que la cumple |
| `reduce` | Un único valor a partir de todos |

```js live

    const prices = [12, 5, 30, 8];

    console.log(prices.map((price) => price * 2));
    console.log(prices.filter((price) => price > 10));
    console.log(prices.find((price) => price < 10));
    console.log(prices.reduce((total, price) => total + price, 0));


```

**Error habitual:** ordenar números con `sort()` sin más. Los compara como texto, así que `100` va antes que `25`. Pásale una función de comparación.

```js

    const scores = [100, 25, 9];

    // ❌ INCORRECTO: resultado [100, 25, 9]
    scores.sort();

    // ✅ CORRECTO: resultado [9, 25, 100]
    scores.sort((a, b) => a - b);


```

**Nota:** `sort` sí modifica el array. Si quieres conservar el original, usa `toSorted`.

---

## 3. Objetos

Un **objeto** agrupa datos relacionados. Cada dato es una **propiedad** con nombre y valor. Cuando el valor es una función, se llama **método**.

```js live

    const user = {
        name: "Ana",
        age: 28,
        greet() {
            return `Soy ${this.name}`; // this es el propio objeto
        },
    };

    user.age = 29;
    user.city = "Sevilla";

    console.log(user.name);
    console.log(user["age"]);
    console.log(user.greet());
    console.log(Object.keys(user));


```

---

## 4. Desestructuración y propagación

La **desestructuración** saca valores de un objeto o array en variables sueltas. La **propagación** (`...`) copia su contenido dentro de otro.

```js live

    const product = { title: "Teclado", price: 40, stock: 3 };
    const { title, price } = product;
    console.log(title, price);

    const [first, second] = ["oro", "plata"];
    console.log(first, second);

    const sale = { ...product, price: 30 };
    console.log(sale);
    console.log(product.price); // el original no cambia


```

---

## 5. Copiar no es asignar

Una variable con un objeto guarda una **referencia** (la dirección del objeto), no el objeto entero.

```js live

    const original = { theme: "oscuro" };

    const sameObject = original;
    const copy = { ...original };

    original.theme = "claro";

    console.log(sameObject.theme); // cambia: es el mismo objeto
    console.log(copy.theme);       // no cambia: es una copia


```

**Recuerda:** `...` copia solo el primer nivel. Si hay objetos dentro de objetos, usa `structuredClone`.

---

## 6. Clases

Una **clase** es un molde para crear objetos con las mismas propiedades y métodos. `extends` crea una clase a partir de otra.

```js live

    class Animal {
        constructor(name) {
            this.name = name;
        }

        speak() {
            return `${this.name} hace un ruido`;
        }
    }

    class Dog extends Animal {
        speak() {
            return `${this.name} ladra`;
        }
    }

    console.log(new Animal("Criatura").speak());
    console.log(new Dog("Toby").speak());


```

---

## 7. Módulos

Un **módulo** es un archivo que comparte parte de su código. `export` publica y `import` recoge.

```js

    // math.js
    export const TAX = 0.21;

    export default function addTax(price) {
        return price * (1 + TAX);
    }


```

```js

    // main.js
    import addTax, { TAX } from "./math.js";

    console.log(TAX, addTax(100));


```

En el navegador, el archivo principal se carga con `<script type="module" src="main.js"></script>`.

**Importante:** los módulos no funcionan abriendo el archivo con doble clic. Necesitas un servidor local, por ejemplo con `npx serve .`.

---

## 8. JSON

**JSON** es un formato de texto para guardar y enviar datos. Se parece a un objeto de JavaScript, pero es una cadena de texto.

```js live

    const settings = { sound: true, level: 3 };

    const text = JSON.stringify(settings); // objeto a texto
    console.log(text);

    const data = JSON.parse(text);         // texto a objeto
    console.log(data.level + 1);


```
