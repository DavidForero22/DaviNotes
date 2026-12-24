---
title: "Funciones y objetos a fondo en JavaScript"
---

# Funciones y objetos a fondo

Ya sabes escribir funciones y crear objetos. Aquí verás qué pasa por debajo: por qué una función recuerda variables, de dónde sale `this` y cómo comparten métodos los objetos. Son las tres cosas que más errores raros provocan.

---

## 1. Las funciones son valores

En JavaScript una función se guarda, se pasa y se devuelve como cualquier otro dato. Una función que recibe o devuelve otra se llama **función de orden superior**.

```js live

    const shout = (text) => text.toUpperCase() + "!";
    const whisper = (text) => text.toLowerCase() + "...";

    // Recibe una función y la usa
    function speak(format) {
        return format("Hola");
    }

    console.log(speak(shout));
    console.log(speak(whisper));

    // Devuelve una función nueva
    const multiplyBy = (factor) => (number) => number * factor;
    const triple = multiplyBy(3);
    console.log(triple(5));


```

**Error habitual:** llamar a la función cuando solo querías pasarla. Con paréntesis se ejecuta en ese momento y lo que viaja es su resultado.

```js

    // ❌ INCORRECTO: save se ejecuta ya, sin esperar al clic
    button.addEventListener("click", save());

    // ✅ CORRECTO: se pasa la función
    button.addEventListener("click", save);


```

---

## 2. Closures

Una función recuerda las variables del sitio donde se **creó**, aunque ese sitio ya haya terminado de ejecutarse. A esa función, junto con lo que recuerda, se le llama **closure** (o clausura).

```js live

    function createCounter() {
        let count = 0; // solo la función de dentro puede tocarla

        return () => {
            count += 1;
            return count;
        };
    }

    const visits = createCounter();
    const clicks = createCounter();

    console.log(visits());
    console.log(visits());
    console.log(clicks()); // cada contador tiene su propia variable


```

### 2.1. Para qué sirven

Sirven para guardar datos que nadie más pueda cambiar. Un caso muy común es **esperar a que el usuario deje de escribir** antes de hacer algo (en inglés, *debounce*): el closure recuerda el temporizador pendiente.

```html live

    <label for="search">Busca algo</label>
    <input id="search" type="text">
    <p id="status">Escribe y espera un momento.</p>

    <script>
        function debounce(action, delay) {
            let timer; // se recuerda entre una tecla y la siguiente

            return (value) => {
                clearTimeout(timer);
                timer = setTimeout(() => action(value), delay);
            };
        }

        const status = document.querySelector("#status");
        const search = debounce((text) => {
            status.textContent = `Buscando «${text}»`;
        }, 600);

        document.querySelector("#search")
            .addEventListener("input", (event) => {
                search(event.target.value);
            });
    </script>


```

### 2.2. El caso de los bucles

Un closure recuerda la **variable**, no el valor que tenía. Con `var` hay una sola variable para todo el bucle; con `let`, una nueva en cada vuelta.

```js live

    const withVar = [];
    for (var i = 0; i < 3; i++) withVar.push(() => i);

    const withLet = [];
    for (let j = 0; j < 3; j++) withLet.push(() => j);

    console.log(withVar.map((read) => read()));
    console.log(withLet.map((read) => read()));


```

**Consejo:** usa siempre `const` y `let`. `var` queda para leer código antiguo.

---

## 3. El valor de this

`this` no depende de dónde se escribe la función, sino de **cómo se llama**. En `user.greet()`, `this` es lo que hay antes del punto.

| Cómo se llama | `this` es |
|---|---|
| `object.method()` | El objeto de antes del punto |
| `method()` suelta, en un módulo o clase | `undefined` |
| `new Thing()` | El objeto nuevo |
| `fn.call(value)` o `fn.apply(value)` | El valor que le pasas |
| Una función flecha | El `this` de donde se escribió |

### 3.1. Cuando se pierde

Si sacas un método de su objeto, al llamarlo ya no hay nada antes del punto:

```js live

    const user = {
        name: "Ana",
        greet() {
            return `Hola, soy ${this.name}`;
        },
    };

    console.log(user.greet());

    const greet = user.greet; // solo la función, sin el objeto

    try {
        greet();
    } catch (error) {
        console.log(error.name);
    }


```

Pasa a menudo al entregar un método a `setTimeout` o a un evento. Se arregla con `bind`, que crea una copia con `this` fijado, o envolviendo la llamada en una flecha:

```js live

    const timer = {
        label: "Té",
        finish() {
            console.log(`${this.label}: tiempo`);
        },
    };

    setTimeout(timer.finish.bind(timer), 100);
    setTimeout(() => timer.finish(), 200);


```

### 3.2. Las funciones flecha

Una flecha no tiene `this` propio: usa el de la función que la rodea. Eso es útil dentro de un método, y un problema si la flecha **es** el método.

```js

    // ✅ CORRECTO: la flecha usa el this de show
    const list = {
        owner: "Ana",
        items: ["pan", "leche"],
        show() {
            this.items.forEach((item) => {
                console.log(`${this.owner}: ${item}`);
            });
        },
    };

    // ❌ INCORRECTO: la flecha no recibe el objeto como this
    const user = {
        name: "Ana",
        greet: () => `Soy ${this.name}`,
    };


```

---

## 4. Prototipos

Cada objeto tiene un enlace oculto a otro, su **prototipo**. Si pides una propiedad que no tiene, JavaScript la busca en el prototipo, luego en el prototipo de este, y así hasta el final: la **cadena de prototipos**.

```js live

    const animal = {
        eats: true,
        describe() {
            return `${this.name} come`;
        },
    };

    const rabbit = Object.create(animal); // animal es su prototipo
    rabbit.name = "Copito";

    console.log(rabbit.describe());             // el método es heredado
    console.log(rabbit.eats);
    console.log(Object.hasOwn(rabbit, "eats")); // no es suya
    console.log(Object.getPrototypeOf(rabbit) === animal);


```

Las clases usan este mismo mecanismo. Los métodos viven una sola vez, en el prototipo, y todos los objetos los comparten:

```js live

    class User {
        constructor(name) {
            this.name = name; // propio de cada objeto
        }

        greet() {             // compartido en User.prototype
            return `Hola, ${this.name}`;
        }
    }

    const ana = new User("Ana");
    const luis = new User("Luis");

    console.log(ana.greet === luis.greet);
    console.log(Object.getPrototypeOf(ana) === User.prototype);
    console.log(Object.keys(ana));


```

**Importante:** no añadas métodos a `Array.prototype` ni a `Object.prototype`. Los heredaría todo el programa, incluidas las librerías.

---

## 5. Clases a fondo

Además de `extends`, las clases permiten ocultar datos, calcular propiedades y definir métodos que son de la clase y no de cada objeto.

```js live

    class Account {
        #balance = 0; // privado: solo se usa dentro de la clase

        constructor(owner) {
            this.owner = owner;
        }

        deposit(amount) {
            if (amount <= 0) {
                throw new Error("La cantidad debe ser positiva");
            }
            this.#balance += amount;
        }

        get balance() {           // se lee como una propiedad
            return this.#balance;
        }

        static compare(a, b) {    // se llama desde la clase
            return a.balance - b.balance;
        }
    }

    class SavingsAccount extends Account {
        constructor(owner, rate) {
            super(owner);         // obligatorio antes de usar this
            this.rate = rate;
        }

        addInterest() {
            this.deposit(this.balance * this.rate);
        }
    }

    const savings = new SavingsAccount("Ana", 0.02);
    savings.deposit(1000);
    savings.addInterest();

    console.log(savings.balance);
    console.log(savings instanceof Account);
    const accounts = [savings, new Account("Luis")];
    accounts.sort(Account.compare); // de menor a mayor saldo
    console.log(accounts.map((account) => account.owner));


```

`super.method()` llama a la versión de la clase madre, para ampliarla en lugar de sustituirla.

---

## 6. Qué usar en cada caso

| Necesitas | Buena opción |
|---|---|
| Recordar un dato entre llamadas | Un closure |
| Muchos objetos con los mismos métodos | Una clase |
| Ocultar el estado de un objeto | Un campo `#privado` |
| Combinar capacidades sueltas | Funciones que reciben objetos |

La herencia solo encaja cuando el hijo **es un** caso del padre: una cuenta de ahorro es una cuenta. Para «un coche tiene un motor», guarda el motor en una propiedad. A eso se le llama **composición** y suele dar menos problemas.

Para profundizar, MDN explica los <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Closures" class="doc-link" target="_blank" rel="noopener noreferrer" title="Closures en MDN">closures</a>, el operador <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/this" class="doc-link" target="_blank" rel="noopener noreferrer" title="this en MDN">this</a> y la <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain" class="doc-link" target="_blank" rel="noopener noreferrer" title="Cadena de prototipos en MDN">cadena de prototipos</a>.
