---
title: "Imágenes y contenedores en Docker"
---

# Imágenes y contenedores

Las dos piezas básicas de Docker: cómo arrancar un contenedor a partir de una imagen, abrir sus puertos, ver qué hace y eliminarlo.

---

## 1. Imagen y contenedor

| | Qué es | Comparación |
|---|---|---|
| **Imagen** | Una plantilla de solo lectura con la aplicación y sus dependencias | La receta |
| **Contenedor** | Una imagen en ejecución, aislada del resto | El plato cocinado |
| **Registro** | Donde se guardan y comparten imágenes, como Docker Hub | La biblioteca de recetas |

De una misma imagen puedes crear muchos contenedores. A diferencia de una máquina virtual, un contenedor no arranca un sistema operativo completo: comparte el núcleo de Linux, así que pesa poco y arranca en segundos.

---

## 2. Tu primer contenedor

Arranca un servidor web Nginx:

```bash

    docker run -d --name web -p 8080:80 nginx:alpine


```

| Opción | Qué hace |
|---|---|
| `-d` | Lo deja en segundo plano |
| `--name web` | Le da un nombre para referirte a él |
| `-p 8080:80` | Lleva el puerto 8080 de tu ordenador al 80 del contenedor |
| `nginx:alpine` | La imagen y su etiqueta; si no la tienes, se descarga |

**Resultado esperado:** abre `http://localhost:8080` y verás la página *Welcome to nginx!*.

**Error habitual:** `port is already allocated` indica que otro programa usa el puerto 8080. Cambia el primer número, por ejemplo `-p 8081:80`.

---

## 3. Gestionar contenedores

```bash

    docker ps                  # Contenedores en marcha
    docker ps -a               # Todos, también los detenidos
    docker logs web            # Lo que ha escrito la aplicación
    docker logs -f web         # Seguir los mensajes en directo (Ctrl+C para salir)
    docker stop web            # Detener
    docker start web           # Volver a arrancar
    docker rm -f web           # Eliminar, aunque esté en marcha


```

**Resultado esperado** de `docker ps` (los identificadores cambian en cada equipo):

```plaintext

    CONTAINER ID   IMAGE          COMMAND                  CREATED         STATUS         PORTS                  NAMES
    3f2a9c1b7d4e   nginx:alpine   "/docker-entrypoint.…"   2 minutes ago   Up 2 minutes   0.0.0.0:8080->80/tcp   web


```

**Recuerda:** un contenedor vive mientras lo haga su proceso principal. Si se detiene nada más arrancar, `docker logs` te dirá por qué.

---

## 4. Entrar en un contenedor

`exec` ejecuta un comando dentro de un contenedor en marcha. Con `-it` abres una terminal interactiva:

```bash

    docker exec -it web sh
    ls /usr/share/nginx/html
    exit


```

**Nota:** lo que cambies a mano dentro de un contenedor se pierde al eliminarlo. Los cambios permanentes van en la imagen.

---

## 5. Imágenes y etiquetas

```bash

    docker pull nginx:alpine   # Descargar sin arrancar
    docker images              # Imágenes guardadas
    docker rmi nginx:alpine    # Borrar una imagen


```

La parte tras los dos puntos es la **etiqueta**, normalmente la versión. Si no la escribes se usa `latest`, que cambia con el tiempo.

**Consejo:** en proyectos reales fija la versión (por ejemplo `postgres:19-alpine`) para que todo el equipo use lo mismo. Prefiere las imágenes oficiales de <a href="https://hub.docker.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Docker Hub">Docker Hub</a>.

Más en la <a href="https://docs.docker.com/get-started/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Primeros pasos con Docker">guía oficial para empezar</a>.
