---
title: "Bootstrap Components"
---

# Components

A **component** is a ready-built piece of interface. Each one needs a particular HTML structure: copy all of it and change the content.

---

## 1. Buttons

The `btn` class gives the shape and a second class, the color:

```html bootstrap

    <div class="d-flex flex-wrap gap-2">
        <button type="button" class="btn btn-primary">Primary</button>
        <button type="button" class="btn btn-secondary">Secondary</button>
        <button type="button" class="btn btn-outline-success">
            Outline
        </button>
        <button type="button" class="btn btn-danger btn-sm">Small</button>
        <button type="button" class="btn btn-warning" disabled>
            Disabled
        </button>
    </div>


```

---

## 2. Alerts and badges

```html bootstrap

    <div class="alert alert-info" role="alert">
        Changes are saved on their own.
    </div>
    <div class="alert alert-warning alert-dismissible fade show" role="alert">
        This alert can be closed.
        <button type="button" class="btn-close" data-bs-dismiss="alert"
            aria-label="Close"></button>
    </div>
    <p>Messages <span class="badge rounded-pill text-bg-primary">4</span></p>


```

---

## 3. Cards

A card groups related information. Combined with the grid it makes lists that adapt on their own:

```html bootstrap

    <div class="row row-cols-1 row-cols-sm-2 g-3">
        <div class="col">
            <div class="card h-100">
                <div class="card-header">Lesson 1</div>
                <div class="card-body">
                    <h2 class="card-title h5">Selectors</h2>
                    <p class="card-text">What each rule points to.</p>
                </div>
            </div>
        </div>
        <div class="col">
            <div class="card h-100">
                <div class="card-header">Lesson 2</div>
                <div class="card-body">
                    <h2 class="card-title h5">Layout</h2>
                    <p class="card-text">Flexbox and grid.</p>
                </div>
            </div>
        </div>
    </div>


```

---

## 4. Forms

Use `form-label` on the label and `form-control` or `form-select` on the field:

```html bootstrap

    <form>
        <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input type="email" class="form-control" id="email" required>
            <div class="form-text">We will not share it.</div>
        </div>
        <div class="mb-3">
            <label for="level" class="form-label">Level</label>
            <select class="form-select" id="level" name="level">
                <option>Beginner</option>
                <option>Intermediate</option>
            </select>
        </div>
        <div class="form-check mb-3">
            <input class="form-check-input" type="checkbox" id="news">
            <label class="form-check-label" for="news">Send me news</label>
        </div>
        <button type="submit" class="btn btn-primary">Send</button>
    </form>


```

---

## 5. Navigation bar

`navbar-expand-sm` shows the links in a row from 576 px up. Below that, it hides them behind a button:

```html bootstrap

    <nav class="navbar navbar-expand-sm bg-body-tertiary rounded">
        <div class="container-fluid">
            <span class="navbar-brand">DaviNotes</span>
            <button class="navbar-toggler" type="button"
                data-bs-toggle="collapse" data-bs-target="#menu"
                aria-controls="menu" aria-expanded="false"
                aria-label="Open the menu">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="menu">
                <ul class="navbar-nav">
                    <li class="nav-item">
                        <a class="nav-link active" href="#">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Notes</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>


```

---

## 6. Components with JavaScript

Some components move. You do not need to write JavaScript: load Bootstrap's and use the `data-bs-` attributes.

### 6.1. Unfolding content

`data-bs-toggle="collapse"` says what to do and `data-bs-target`, on which element:

```html bootstrap

    <button type="button" class="btn btn-primary" data-bs-toggle="collapse"
        data-bs-target="#more" aria-expanded="false" aria-controls="more">
        Show more
    </button>
    <div class="collapse" id="more">
        <div class="card card-body mt-2">Content that was hidden.</div>
    </div>


```

### 6.2. Dropdown menu

```html bootstrap

    <div style="min-height: 10rem">
        <div class="dropdown">
            <button type="button" class="btn btn-secondary dropdown-toggle"
                data-bs-toggle="dropdown" aria-expanded="false">
                Options
            </button>
            <ul class="dropdown-menu">
                <li><button type="button" class="dropdown-item">
                    Edit</button></li>
                <li><button type="button" class="dropdown-item">
                    Duplicate</button></li>
                <li><hr class="dropdown-divider"></li>
                <li><button type="button" class="dropdown-item text-danger">
                    Delete</button></li>
            </ul>
        </div>
    </div>


```

### 6.3. Modal window

A **modal** is a window that opens over the page and asks for attention:

```html bootstrap

    <div style="min-height: 18rem">
        <button type="button" class="btn btn-danger" data-bs-toggle="modal"
            data-bs-target="#confirm">Delete note</button>

        <div class="modal fade" id="confirm" tabindex="-1"
            aria-labelledby="confirm-title" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 class="modal-title fs-5" id="confirm-title">
                            Delete?</h2>
                        <button type="button" class="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body">This cannot be undone.</div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary"
                            data-bs-dismiss="modal">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    </div>


```

**Common mistake:** copying attributes from an old tutorial, such as `data-toggle`. In Bootstrap 5 they all start with `data-bs-`; without that prefix the button does nothing and no error appears either.

```html

    <!-- ❌ WRONG: a Bootstrap 4 attribute -->
    <button type="button" data-toggle="modal">Open</button>

    <!-- ✅ CORRECT: a Bootstrap 5 attribute -->
    <button type="button" data-bs-toggle="modal">Open</button>


```

There are more components in the <a href="https://getbootstrap.com/docs/5.3/components/accordion/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Bootstrap components">components documentation</a>.
