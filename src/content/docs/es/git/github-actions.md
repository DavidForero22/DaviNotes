---
title: "Automatización con GitHub Actions: pruebas, versiones y releases"
---

# Automatización con GitHub Actions

Pasar las pruebas, revisar el código o publicar una versión son tareas que siempre se hacen igual, y que se olvidan con facilidad. **GitHub Actions** las ejecuta por ti en los servidores de GitHub cada vez que ocurre algo en el repositorio.

---

## 1. Cómo funciona

Todo se describe en archivos YAML dentro de `.github/workflows/`, que se guardan con Git como cualquier otro.

| Pieza | Qué es |
|---|---|
| **Workflow** | La automatización completa: un archivo |
| **Evento** | Lo que la pone en marcha: un push, un pull request, una hora |
| **Job** | Un grupo de pasos que se ejecuta en una máquina |
| **Paso** (*step*) | Un comando (`run`) o una acción (`uses`) |
| **Acción** | Un paso ya programado y reutilizable |
| **Runner** | La máquina que ejecuta el job |

En YAML la estructura la marcan los espacios al principio de cada línea. No uses tabuladores.

---

## 2. Probar cada pull request

Este archivo pasa las pruebas de un proyecto de Node.js cuando alguien abre un pull request o sube cambios a `main`. Guárdalo como `.github/workflows/tests.yml`:

```yaml

    name: Pruebas

    on:
      push:
        branches: [main]
      pull_request:

    permissions:
      contents: read

    jobs:
      test:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v7       # descarga el repositorio
          - uses: actions/setup-node@v7     # instala Node.js
            with:
              node-version: 26
              cache: npm                    # reutiliza las descargas
          - run: npm ci
          - run: npm test


```

Necesita que el proyecto tenga `package-lock.json` y un script `test`, como se explica en <a href="/es/technologies/javascript/code-quality" class="doc-link" title="Código de calidad en JavaScript">Código de calidad</a>. Cada job empieza en una máquina limpia: por eso hay que descargar el código e instalar las dependencias.

---

## 3. Ver el resultado y exigirlo

Cada ejecución aparece en la pestaña **Actions** del repositorio, con la salida de todos los pasos. En el pull request verás una marca verde o roja.

Si un comando falla, el job se detiene y queda en rojo. Para impedir que se fusione un PR así, marca este job como comprobación obligatoria en las <a href="/es/technologies/git/github-teamwork" class="doc-link" title="GitHub en equipo">reglas de la rama principal</a>.

---

## 4. Varias versiones y otros eventos

Con una **matriz**, el mismo job se repite una vez por cada valor:

```yaml

    jobs:
      test:
        strategy:
          matrix:
            node: [24, 26]
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v7
          - uses: actions/setup-node@v7
            with:
              node-version: ${{ matrix.node }}
          - run: npm ci
          - run: npm test


```

También se puede lanzar un workflow a mano o a una hora fija:

```yaml

    on:
      workflow_dispatch:          # botón "Run workflow" en la web
      schedule:
        - cron: "0 6 * * 1"       # los lunes a las 6:00 (UTC)


```

---

## 5. Secretos y seguridad

Una clave nunca se escribe en el archivo. Se guarda en **Settings → Secrets and variables → Actions**, o con la terminal, y se pasa al paso que la necesita:

```bash

    gh secret set API_KEY    # pide el valor sin dejarlo en el historial


```

```yaml

    - run: npm run deploy
      env:
        API_KEY: ${{ secrets.API_KEY }}


```

Los pull requests que vienen de un fork no reciben tus secretos.

**Error habitual:** meter dentro de `run` un texto que escribe cualquiera, como el título de un PR. Ese texto puede acabar ejecutándose como un comando.

```yaml

    # ❌ INCORRECTO: el título se pega dentro del comando
    - run: echo "${{ github.event.pull_request.title }}"

    # ✅ CORRECTO: llega como una variable
    - run: echo "$TITLE"
      env:
        TITLE: ${{ github.event.pull_request.title }}


```

**Importante:** una acción es código de otra persona con acceso a tu repositorio. Usa las oficiales o de autores de confianza, da los permisos justos y, para máxima seguridad, fíjala al identificador completo de un commit en lugar de a `@v7`.

---

## 6. Versiones y releases

El **versionado semántico** usa tres números, `MAYOR.MENOR.PARCHE`:

| Cambias | Cuándo | Ejemplo |
|---|---|---|
| PARCHE | Arreglas un error | 1.4.2 → 1.4.3 |
| MENOR | Añades algo sin romper lo anterior | 1.4.2 → 1.5.0 |
| MAYOR | Rompes la compatibilidad | 1.4.2 → 2.0.0 |

Una **etiqueta** (*tag*) pone nombre a un commit concreto. Las etiquetas no se suben con un `git push` normal:

```bash

    git tag -a v1.0.0 -m "Primera versión"
    git push origin v1.0.0


```

Una **release** es una página de GitHub ligada a una etiqueta, con las novedades y los archivos para descargar. Se crea desde **Releases → Draft a new release**.

---

## 7. Publicar al subir una etiqueta

Juntando las dos cosas, subir una etiqueta puede probar el código y crear la release sin más trabajo:

```yaml

    name: Publicar versión

    on:
      push:
        tags: ["v*"]

    permissions:
      contents: write    # necesario para crear la release

    jobs:
      release:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v7
          - uses: actions/setup-node@v7
            with:
              node-version: 26
          - run: npm ci
          - run: npm test
          - run: gh release create "$GITHUB_REF_NAME" --generate-notes
            env:
              GH_TOKEN: ${{ github.token }}


```

`gh` ya viene instalado en las máquinas de GitHub, y `github.token` es una clave temporal que solo sirve durante esa ejecución.

**Nota:** en repositorios públicos, las máquinas estándar de GitHub son gratuitas. En los privados hay un cupo mensual que depende del plan.

Para profundizar, consulta la <a href="https://docs.github.com/es/actions" class="doc-link" target="_blank" rel="noopener noreferrer" title="GitHub Actions en la documentación de GitHub">documentación de GitHub Actions</a>.
