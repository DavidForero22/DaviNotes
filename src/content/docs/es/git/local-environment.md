---
title: "Fundamentos de Git y entorno local"
---

# Fundamentos y Entorno Local

Antes de colaborar con nadie más, vale la pena entender la mentalidad de Git y dominar el flujo básico de trabajo por completo en tu propia máquina. Esta sección cubre el modelo mental detrás de Git y los comandos diarios que usarás constantemente, ya sea desde la terminal o desde un cliente gráfico.

---

## 1. Conceptos Fundamentales

### ¿Qué es un sistema de control de versiones distribuido?

Un **sistema de control de versiones (VCS)** guarda un historial de cada cambio realizado en un conjunto de archivos, para que puedas revisar quién cambió qué, comparar versiones y volver atrás si algo se rompe. Git es un VCS **distribuido**: cada desarrollador tiene una copia completa del historial del proyecto en su propio ordenador, no solo los archivos.

| | VCS Centralizado | VCS Distribuido (Git) |
| :--- | :--- | :--- |
| **¿Dónde está el historial?** | Solo en un servidor central. | Una copia completa en la máquina de cada desarrollador. |
| **Trabajo sin conexión** | Limitado: la mayoría de acciones necesitan el servidor. | Puedes hacer commits, crear ramas y revisar el historial sin conexión. |
| **Punto único de fallo** | Sí, si el servidor cae. | No, cualquier copia puede restaurar el proyecto. |

### Los 3 estados de Git

Cada archivo de un proyecto Git pasa por tres áreas. Entender este flujo es la clave para entender casi cualquier comando de Git:

| Estado | Descripción |
| :--- | :--- |
| **Working Directory** (Directorio de trabajo) | Los archivos reales en el disco, donde editas el código. Los cambios de aquí todavía no están guardados en el historial. |
| **Staging Area (Index)** (Área de preparación) | Una "sala de espera" para los cambios que has marcado con `git add`, listos para incluirse en el próximo commit. |
| **Repository (HEAD)** (Repositorio) | El historial permanente: al ejecutar `git commit`, los cambios preparados quedan guardados aquí como una nueva instantánea. |

```bash

    Directorio de Trabajo  --( git add )-->  Staging Area  --( git commit )-->  Repositorio


```

---

## 2. Configuración Inicial

Git firma cada commit con un nombre de autor y un correo, así que necesita saber quién eres antes de empezar a trabajar. Esta configuración se hace una sola vez por máquina (o por proyecto, si usas una identidad distinta para un repositorio en concreto):

```bash

    git config --global user.name "Tu Nombre"
    git config --global user.email "tucorreo@ejemplo.com"


```

`--global` aplica la configuración a todos los repositorios de tu máquina. Ejecutar los mismos comandos sin `--global` dentro de un proyecto concreto la sobrescribe solo para ese proyecto.

**GUI:** los clientes gráficos exponen la misma configuración en un menú general de **Ajustes** o **Preferencias**, normalmente bajo una sección "Git" o "Perfil", donde rellenas tu nombre y correo una sola vez.

**Error habitual:** hacer un commit antes de configurar tu identidad, o configurar un correo de trabajo de forma global y usarlo sin querer en proyectos personales. Consulta la configuración actual en cualquier momento con `git config --list`.

---

## 3. Creación e Inicialización de Proyectos

Hay dos formas de tener un proyecto Git en tu máquina: empezar uno nuevo, o copiar uno que ya existe.

```bash

    # Convertir la carpeta actual en un nuevo repositorio Git
    git init

    # Copiar un repositorio existente (con todo su historial) desde una URL
    git clone <url>


```

`git init` crea una carpeta oculta `.git` en el directorio actual: esa carpeta *es* el repositorio; borrarla elimina todo el historial de Git sin tocar tus archivos. `git clone` hace esto automáticamente y además descarga todos los commits del repositorio remoto.

**GUI:** los clientes muestran esto como un botón **"New Repository"** (equivalente a `git init`) y un botón **"Clone"** que pide una URL (equivalente a `git clone`).

---

## 4. El Ciclo de Vida del Trabajo Diario

Este es el bucle que repetirás constantemente: comprobar qué ha cambiado, elegir qué incluir y guardar una instantánea.

```bash

    git status           # Ver qué archivos han cambiado, preparados o no
    git add <archivo>    # Mover un cambio al Staging Area
    git commit -m "Mensaje que describe el cambio"
    git log --oneline    # Recorrer el historial del proyecto, una línea por commit


```

**GUI:** el panel de archivos lista los archivos modificados con una casilla (o acción de arrastrar) para prepararlos, un cuadro de texto debajo para el mensaje del commit y un botón **"Commit"**, además de una vista de árbol/historial equivalente a `git log`.

**Error habitual:** ejecutar `git commit` sin haber preparado nada antes (`git commit -m "..."` solo dará error o no confirmará nada nuevo si no hay cambios en el Staging Area), y escribir mensajes de commit vagos como `"fix"` o `"update"` que no dan ninguna información útil en el futuro.

---

## 5. Ignorar archivos con .gitignore

No todo lo que hay en la carpeta debe ir al historial: las dependencias descargadas, los archivos que genera el propio programa y, sobre todo, las contraseñas. El archivo **.gitignore**, en la raíz del proyecto, lista lo que Git debe dejar fuera:

```bash

    # Dependencias y archivos generados
    node_modules/
    dist/

    # Secretos y datos locales
    .env
    .env.*
    !.env.example

    # Registros y archivos del sistema
    *.log
    .DS_Store


```

| Patrón | Qué ignora |
| :--- | :--- |
| `dist/` | Las carpetas llamadas `dist` y todo su contenido |
| `*.log` | Todos los archivos que terminan en `.log` |
| `/notas.txt` | Solo ese archivo de la raíz |
| `!.env.example` | Es una excepción: este sí se guarda |

El `.gitignore` se sube con el proyecto, para que todo el equipo ignore lo mismo.

`.gitignore` no afecta a los archivos que Git **ya sigue**. Para dejar de seguir uno sin borrarlo de tu disco:

```bash

    git rm --cached .env
    git commit -m "Dejar de seguir el archivo .env"


```

**GUI:** muchos clientes permiten hacer clic derecho sobre un archivo nuevo y elegir **"Ignore"**, que lo añade a `.gitignore`.

**Error habitual:** subir una contraseña o una clave y borrarla en el commit siguiente. Sigue estando en el historial: dala por robada, anúlala y crea otra.
