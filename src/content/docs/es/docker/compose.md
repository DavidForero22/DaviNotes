---
title: "Volúmenes, redes y Docker Compose"
---

# Datos, redes y Compose

Cómo conservar los datos de un contenedor, conectar varios entre sí y levantar una aplicación completa con un solo comando de Docker Compose.

---

## 1. Volúmenes: que los datos no se pierdan

Al eliminar un contenedor desaparece todo lo que escribió dentro. Para conservarlo se monta almacenamiento externo:

| Tipo | Sintaxis | Para qué |
|---|---|---|
| Volumen | `-v datos:/ruta` | Datos que gestiona Docker, como una base de datos |
| Carpeta montada (*bind mount*) | `-v ./src:/app/src` | Ver en el contenedor los cambios de tu código al desarrollar |

```bash

    docker run -d --name db -e POSTGRES_PASSWORD=secreta -v datos:/var/lib/postgresql postgres:19-alpine
    docker volume ls


```

**Error habitual:** montar la ruta que no es. Desde PostgreSQL 18 la imagen oficial usa `/var/lib/postgresql`; en la 17 y anteriores era `/var/lib/postgresql/data`. Consulta siempre la página de la imagen.

---

## 2. Redes: contenedores que se hablan

En una red creada por ti, cada contenedor se encuentra con los demás **por su nombre**:

```bash

    docker network create red
    docker network connect red db
    docker run --rm --network red postgres:19-alpine pg_isready -h db


```

**Resultado esperado** (puede tardar unos segundos tras arrancar la base de datos):

```plaintext

    db:5432 - accepting connections


```

**Nota:** entre contenedores de la misma red no hace falta `-p`. Publica puertos solo para lo que se usa desde fuera.

---

## 3. Docker Compose

Escribir todos esos comandos a mano cansa. **Compose** los describe en un archivo, `compose.yaml`, que se guarda junto al proyecto:

```yaml

    services:
      api:
        build: .
        ports:
          - "3000:3000"
        depends_on:
          db:
            condition: service_healthy

      db:
        image: postgres:19-alpine
        environment:
          POSTGRES_PASSWORD: ${DB_PASSWORD}
        volumes:
          - datos:/var/lib/postgresql
        healthcheck:
          test: ["CMD", "pg_isready", "-U", "postgres"]
          interval: 5s
          retries: 5

    volumes:
      datos:


```

La contraseña se escribe en un archivo `.env`, en la misma carpeta, que **no** se sube a Git:

```plaintext

    DB_PASSWORD=cambia-esta-clave


```

- `services` son los contenedores; cada uno puede usar una imagen (`image`) o construirla (`build`).
- Compose crea la red solo, y la API llega a la base de datos con el nombre `db`.
- `depends_on` con `service_healthy` espera a que la base de datos esté lista, no solo arrancada.

**Nota:** en ejemplos antiguos verás `version:` al principio y el comando `docker-compose` con guion. Hoy `version` está obsoleto y el comando es `docker compose`.

---

## 4. Comandos de Compose

```bash

    docker compose up -d --build   # Construir y arrancar todo
    docker compose ps              # Estado de los servicios
    docker compose logs -f api     # Mensajes de un servicio
    docker compose exec db psql -U postgres
    docker compose down            # Detener y eliminar contenedores y red


```

**Importante:** `docker compose down -v` borra además los volúmenes, es decir, **los datos de la base de datos**. No hay vuelta atrás.

---

## 5. Liberar espacio y siguientes pasos

```bash

    docker system df       # Cuánto ocupa Docker
    docker system prune    # Borrar contenedores detenidos y restos sin usar (pide confirmación)


```

Cuando una aplicación se reparte entre varios servidores se usa un **orquestador**, el más extendido es Kubernetes. Antes, practica Compose con la <a href="https://docs.docker.com/compose/gettingstarted/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Primeros pasos con Docker Compose">guía oficial (en inglés)</a>.
