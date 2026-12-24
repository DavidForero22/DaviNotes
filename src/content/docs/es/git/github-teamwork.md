---
title: "GitHub en equipo: pull requests, revisiones e issues"
---

# GitHub en equipo

Git guarda el historial. GitHub añade lo que un equipo necesita alrededor: proponer cambios, revisarlos, apuntar tareas y proteger el código que ya funciona. Casi todo lo que verás existe también en GitLab y Bitbucket, a veces con otro nombre.

---

## 1. De la rama al pull request

Un **pull request** (PR) es una propuesta: pides que los cambios de tu rama entren en otra, normalmente `main`. Allí el equipo los ve, los comenta y los aprueba antes de fusionarlos.

```bash

    git switch main
    git pull                          # parte de lo último
    git switch -c feature/buscador    # tu rama de trabajo

    # ...editas los archivos...
    git add buscador.js
    git commit -m "Añadir buscador de apuntes"
    git push -u origin feature/buscador


```

`-u` une tu rama con la del remoto, así que las siguientes veces basta con `git push`. Después del primer envío, GitHub muestra un botón **Compare & pull request** para abrirlo.

**GUI:** publica la rama con **Publish branch** y abre el PR desde la web, o desde el botón que ofrecen muchos clientes.

---

## 2. Un buen pull request

- Trata **un solo tema**. Un PR pequeño se revisa en minutos; uno enorme se aprueba sin leer.
- El título dice qué cambia, y la descripción, **por qué** y cómo probarlo.
- Si aún no está listo, ábrelo como **borrador** (*draft*).

Una plantilla sencilla para la descripción:

```markdown

    ## Qué cambia
    Añade un buscador en la lista de apuntes.

    ## Cómo probarlo
    Escribe "css" y comprueba que solo salen las lecciones de CSS.

    Closes #12


```

---

## 3. Revisiones

Otra persona lee los cambios línea a línea, puede comentar cualquiera de ellas y termina con una de estas tres respuestas:

| Respuesta | Significa |
|---|---|
| **Comment** | Opinión o preguntas, sin decidir |
| **Approve** | Los cambios se pueden fusionar |
| **Request changes** | Hay que corregir algo antes |

Para corregir no hace falta abrir otro PR: haz más commits en la misma rama y súbelos, y el PR se actualiza solo.

**Consejo:** al revisar, comenta el código y no a la persona, explica el motivo y distingue lo imprescindible de las preferencias.

---

## 4. Fusionar y limpiar

GitHub ofrece tres formas de fusionar, según lo que permita el repositorio:

| Método | Resultado en `main` |
|---|---|
| **Create a merge commit** | Todos tus commits y uno de unión |
| **Squash and merge** | Un único commit con todo el PR |
| **Rebase and merge** | Tus commits en línea recta, sin unión |

Después se borra la rama (GitHub muestra el botón **Delete branch**) y actualizas tu copia:

```bash

    git switch main
    git pull
    git branch -d feature/buscador


```

**Nota:** tras un **squash** o un **rebase**, los commits de `main` son nuevos y Git no reconoce en ellos los de tu rama. Por eso `git branch -d` puede avisar, o negarse con el mensaje `not fully merged`. Si has comprobado que el PR entró, bórrala con `git branch -D`.

---

## 5. Forks: colaborar en proyectos ajenos

Si no tienes permiso para escribir en un repositorio, haces un **fork**: una copia en tu cuenta. Trabajas en ella y propones los cambios al original con un pull request.

1. Pulsa **Fork** en la página del proyecto.
2. Clona **tu** copia.
3. Añade el original como un segundo remoto, llamado `upstream`.

```bash

    git clone https://github.com/tu-usuario/proyecto.git
    cd proyecto
    git remote add upstream https://github.com/autor/proyecto.git
    git remote -v    # muestra origin (tuyo) y upstream (el original)


```

El original sigue avanzando. Antes de empezar algo nuevo, ponte al día:

```bash

    git switch main
    git fetch upstream
    git merge upstream/main
    git push origin main


```

En la web, el botón **Sync fork** hace lo mismo con tu copia de GitHub.

**Importante:** muchos proyectos explican cómo colaborar en un archivo `CONTRIBUTING.md`. Léelo antes de escribir código.

---

## 6. Issues

Un **issue** es una ficha para un error, una idea o una tarea. Cada uno tiene un número, se puede asignar a alguien y clasificar con etiquetas.

Si en la descripción del PR escribes `Closes #12`, `Fixes #12` o `Resolves #12`, el issue se cierra solo al fusionarlo. Solo ocurre si el PR apunta a la rama principal del repositorio.

Un buen informe de error cuenta qué hiciste, qué esperabas y qué pasó, con la versión y el mensaje de error completo.

---

## 7. Proteger la rama principal

En **Settings** puedes poner reglas a `main`, como **reglas de protección de rama** o como *rulesets*:

- Exigir un pull request, sin permitir subidas directas.
- Exigir una o varias aprobaciones.
- Exigir que las pruebas automáticas pasen.
- Impedir `git push --force` y el borrado de la rama.

Lo que puedes activar en un repositorio privado depende de tu plan de GitHub.

Para profundizar, consulta la documentación de GitHub sobre <a href="https://docs.github.com/es/pull-requests" class="doc-link" target="_blank" rel="noopener noreferrer" title="Pull requests en la documentación de GitHub">pull requests</a> e <a href="https://docs.github.com/es/issues" class="doc-link" target="_blank" rel="noopener noreferrer" title="Issues en la documentación de GitHub">issues</a>.
