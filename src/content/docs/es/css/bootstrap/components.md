---
title: "Componentes de Bootstrap"
---

# Componentes

Un **componente** es una pieza de interfaz ya montada. Cada uno pide una estructura de HTML concreta: cópiala entera y cambia el contenido.

---

## 1. Botones

La clase `btn` da la forma y una segunda clase, el color:

```html bootstrap

    <div class="d-flex flex-wrap gap-2">
        <button type="button" class="btn btn-primary">Principal</button>
        <button type="button" class="btn btn-secondary">Secundario</button>
        <button type="button" class="btn btn-outline-success">
            Contorno
        </button>
        <button type="button" class="btn btn-danger btn-sm">Pequeño</button>
        <button type="button" class="btn btn-warning" disabled>
            Desactivado
        </button>
    </div>


```

---

## 2. Avisos e insignias

```html bootstrap

    <div class="alert alert-info" role="alert">
        Los cambios se guardan solos.
    </div>
    <div class="alert alert-warning alert-dismissible fade show" role="alert">
        Este aviso se puede cerrar.
        <button type="button" class="btn-close" data-bs-dismiss="alert"
            aria-label="Cerrar"></button>
    </div>
    <p>Mensajes <span class="badge rounded-pill text-bg-primary">4</span></p>


```

---

## 3. Tarjetas

Una tarjeta agrupa información relacionada. Combinada con la rejilla forma listados que se adaptan solos:

```html bootstrap

    <div class="row row-cols-1 row-cols-sm-2 g-3">
        <div class="col">
            <div class="card h-100">
                <div class="card-header">Lección 1</div>
                <div class="card-body">
                    <h2 class="card-title h5">Selectores</h2>
                    <p class="card-text">A qué apunta cada regla.</p>
                </div>
            </div>
        </div>
        <div class="col">
            <div class="card h-100">
                <div class="card-header">Lección 2</div>
                <div class="card-body">
                    <h2 class="card-title h5">Maquetación</h2>
                    <p class="card-text">Flexbox y grid.</p>
                </div>
            </div>
        </div>
    </div>


```

---

## 4. Formularios

Usa `form-label` en la etiqueta y `form-control` o `form-select` en el campo:

```html bootstrap

    <form>
        <div class="mb-3">
            <label for="email" class="form-label">Correo</label>
            <input type="email" class="form-control" id="email" required>
            <div class="form-text">No lo compartiremos.</div>
        </div>
        <div class="mb-3">
            <label for="level" class="form-label">Nivel</label>
            <select class="form-select" id="level" name="level">
                <option>Principiante</option>
                <option>Intermedio</option>
            </select>
        </div>
        <div class="form-check mb-3">
            <input class="form-check-input" type="checkbox" id="news">
            <label class="form-check-label" for="news">Recibir avisos</label>
        </div>
        <button type="submit" class="btn btn-primary">Enviar</button>
    </form>


```

---

## 5. Barra de navegación

`navbar-expand-sm` muestra los enlaces en fila a partir de 576 px. Por debajo, los esconde detrás de un botón:

```html bootstrap

    <nav class="navbar navbar-expand-sm bg-body-tertiary rounded">
        <div class="container-fluid">
            <span class="navbar-brand">DaviNotes</span>
            <button class="navbar-toggler" type="button"
                data-bs-toggle="collapse" data-bs-target="#menu"
                aria-controls="menu" aria-expanded="false"
                aria-label="Abrir el menú">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="menu">
                <ul class="navbar-nav">
                    <li class="nav-item">
                        <a class="nav-link active" href="#">Inicio</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Apuntes</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>


```

---

## 6. Componentes con JavaScript

Algunos componentes se mueven. No hace falta que escribas JavaScript: basta con cargar el de Bootstrap y usar los atributos `data-bs-`.

### 6.1. Desplegar contenido

`data-bs-toggle="collapse"` dice qué hacer y `data-bs-target`, sobre qué elemento:

```html bootstrap

    <button type="button" class="btn btn-primary" data-bs-toggle="collapse"
        data-bs-target="#more" aria-expanded="false" aria-controls="more">
        Ver más
    </button>
    <div class="collapse" id="more">
        <div class="card card-body mt-2">Contenido que estaba oculto.</div>
    </div>


```

### 6.2. Menú desplegable

```html bootstrap

    <div style="min-height: 10rem">
        <div class="dropdown">
            <button type="button" class="btn btn-secondary dropdown-toggle"
                data-bs-toggle="dropdown" aria-expanded="false">
                Opciones
            </button>
            <ul class="dropdown-menu">
                <li><button type="button" class="dropdown-item">
                    Editar</button></li>
                <li><button type="button" class="dropdown-item">
                    Duplicar</button></li>
                <li><hr class="dropdown-divider"></li>
                <li><button type="button" class="dropdown-item text-danger">
                    Borrar</button></li>
            </ul>
        </div>
    </div>


```

### 6.3. Ventana modal

Una **modal** es una ventana que se abre encima de la página y pide atención:

```html bootstrap

    <div style="min-height: 18rem">
        <button type="button" class="btn btn-danger" data-bs-toggle="modal"
            data-bs-target="#confirm">Borrar apunte</button>

        <div class="modal fade" id="confirm" tabindex="-1"
            aria-labelledby="confirm-title" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 class="modal-title fs-5" id="confirm-title">
                            ¿Borrar?</h2>
                        <button type="button" class="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Cerrar"></button>
                    </div>
                    <div class="modal-body">No se puede deshacer.</div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary"
                            data-bs-dismiss="modal">Cancelar</button>
                    </div>
                </div>
            </div>
        </div>
    </div>


```

**Error habitual:** copiar atributos de un tutorial antiguo, como `data-toggle`. En Bootstrap 5 todos empiezan por `data-bs-`; sin ese prefijo el botón no hace nada y tampoco aparece ningún error.

```html

    <!-- ❌ INCORRECTO: atributo de Bootstrap 4 -->
    <button type="button" data-toggle="modal">Abrir</button>

    <!-- ✅ CORRECTO: atributo de Bootstrap 5 -->
    <button type="button" data-bs-toggle="modal">Abrir</button>


```

Hay más componentes en la <a href="https://getbootstrap.com/docs/5.3/components/accordion/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Componentes de Bootstrap (en inglés)">documentación de componentes</a>.
