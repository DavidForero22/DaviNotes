---
title: "Publicar imágenes de Docker"
---

# Publicar imágenes

Para desplegar en un servidor no se copia la carpeta del proyecto: se publica la imagen en un **registro** y el servidor la descarga. Aquí verás cómo nombrarla, subirla, prepararla para distintos procesadores y automatizarlo todo.

---

## 1. El nombre de una imagen

El nombre completo dice dónde está la imagen:

```plaintext

    ghcr.io / ana / mi-api : 1.2.0
    registro  usuario  imagen  etiqueta


```

Si no escribes el registro se usa Docker Hub (`docker.io`), y si no escribes la etiqueta, `latest`. Los nombres van en minúsculas.

| Registro | Dirección | Para qué suele usarse |
|---|---|---|
| Docker Hub | `docker.io` | Imágenes públicas, es el predeterminado |
| GitHub Container Registry | `ghcr.io` | Junto al código que está en GitHub |

---

## 2. Subirla a Docker Hub

No uses tu contraseña en la terminal. Crea un **token de acceso** en los ajustes de tu cuenta: se puede revocar sin cambiar la contraseña.

```bash

    docker login -u usuario               # pega el token cuando lo pida
    docker build -t usuario/mi-api:1.2.0 .
    docker push usuario/mi-api:1.2.0


```

**Nota:** Docker Hub limita las descargas. Sin iniciar sesión son 100 cada 6 horas por dirección IP; con una cuenta personal, 200.

---

## 3. Subirla a GitHub

Desde tu ordenador necesitas un token clásico de GitHub con el permiso `write:packages`. Con `--password-stdin` no queda escrito en el comando:

```bash

    echo $CR_PAT | docker login ghcr.io -u usuario --password-stdin
    docker build -t ghcr.io/usuario/mi-api:1.2.0 .
    docker push ghcr.io/usuario/mi-api:1.2.0


```

`CR_PAT` es una variable de entorno donde has guardado el token.

- La primera vez, el paquete es **privado**. Se cambia en sus ajustes.
- Para enlazarlo con su repositorio, añade esta línea al `Dockerfile`:

```dockerfile

    LABEL org.opencontainers.image.source=https://github.com/usuario/mi-api


```

---

## 4. Elegir las etiquetas

Una etiqueta se puede volver a subir apuntando a otra imagen. Lo habitual es publicar varias para la misma:

| Etiqueta | Quién la usa |
|---|---|
| `1.2.0` | Quien necesita exactamente esa versión |
| `1.2` | Quien quiere las correcciones automáticas |
| `latest` | Quien está probando |

```bash

    docker tag usuario/mi-api:1.2.0 usuario/mi-api:1.2
    docker push usuario/mi-api:1.2


```

**Error habitual:** desplegar con `latest`. Nadie sabe qué versión está en marcha y volver a la anterior es difícil. En el servidor, fija una versión.

---

## 5. Varias arquitecturas

La mayoría de servidores usan procesadores `amd64`; los Mac recientes y muchos servidores baratos usan `arm64`. Con **buildx** se publica una sola etiqueta que sirve para los dos:

```bash

    docker buildx build --platform linux/amd64,linux/arm64 \
        -t usuario/mi-api:1.2.0 --push .


```

La arquitectura que no es la de tu máquina se emula, así que tarda bastante más. Si tu Docker Engine es anterior al 29, o lo has actualizado desde una versión anterior, puede que antes tengas que crear un constructor con `docker buildx create --use`.

---

## 6. Publicar con GitHub Actions

Con lo que viste en <a href="/es/technologies/git/github-actions" class="doc-link" title="Automatización con GitHub Actions">Automatización con GitHub Actions</a>, subir una etiqueta de Git puede publicar la imagen. Guárdalo como `.github/workflows/imagen.yml`:

```yaml

    name: Publicar imagen

    on:
      push:
        tags: ["v*"]

    permissions:
      contents: read
      packages: write      # necesario para subir a ghcr.io

    jobs:
      publish:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v7
          - uses: docker/setup-qemu-action@v4      # emula arm64
          - uses: docker/setup-buildx-action@v4
          - uses: docker/login-action@v4
            with:
              registry: ghcr.io
              username: ${{ github.actor }}
              password: ${{ secrets.GITHUB_TOKEN }}
          - uses: docker/metadata-action@v6
            id: meta
            with:
              images: ghcr.io/${{ github.repository }}
              tags: |
                type=semver,pattern={{version}}
                type=semver,pattern={{major}}.{{minor}}
          - uses: docker/build-push-action@v7
            with:
              context: .
              platforms: linux/amd64,linux/arm64
              push: true
              tags: ${{ steps.meta.outputs.tags }}
              labels: ${{ steps.meta.outputs.labels }}


```

Al subir la etiqueta `v1.2.0` se publican `1.2.0`, `1.2` y `latest`. No hace falta ningún token propio: `GITHUB_TOKEN` solo dura lo que la ejecución.

**Importante:** estas acciones reciben permiso para publicar en tu nombre. Para máxima seguridad, fíjalas al identificador de un commit en lugar de a `@v4`.

---

## 7. Usarla en el servidor

En el servidor, `compose.yaml` ya no construye la imagen: la descarga.

```yaml

    services:
      api:
        image: ghcr.io/usuario/mi-api:1.2.0
        restart: unless-stopped
        ports:
          - "3000:3000"


```

```bash

    docker compose pull     # descarga la versión indicada
    docker compose up -d    # sustituye el contenedor


```

Si la imagen es privada, el servidor tiene que hacer antes `docker login` con un token que solo permita leer.

Para profundizar, la documentación explica las <a href="https://docs.docker.com/build/building/multi-platform/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Imágenes para varias plataformas (en inglés)">imágenes para varias plataformas</a> y el <a href="https://docs.github.com/es/packages/working-with-a-github-packages-registry/working-with-the-container-registry" class="doc-link" target="_blank" rel="noopener noreferrer" title="Registro de contenedores de GitHub">registro de contenedores de GitHub</a>.
