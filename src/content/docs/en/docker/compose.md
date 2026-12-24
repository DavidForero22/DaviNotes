---
title: "Volumes, networks and Docker Compose"
---

# Data, networks and Compose

How to keep the data of a container, connect several of them and start a whole application with a single Docker Compose command.

---

## 1. Volumes: keeping your data

When you remove a container, everything it wrote inside disappears. To keep it, you mount external storage:

| Type | Syntax | What for |
|---|---|---|
| Volume | `-v data:/path` | Data managed by Docker, such as a database |
| Bind mount | `-v ./src:/app/src` | Seeing your code changes inside the container while developing |

```bash

    docker run -d --name db -e POSTGRES_PASSWORD=secret -v data:/var/lib/postgresql postgres:19-alpine
    docker volume ls


```

**Common mistake:** mounting the wrong path. Since PostgreSQL 18 the official image uses `/var/lib/postgresql`; in 17 and earlier it was `/var/lib/postgresql/data`. Always check the page of the image.

---

## 2. Networks: containers that talk to each other

In a network you create, each container finds the others **by their name**:

```bash

    docker network create net
    docker network connect net db
    docker run --rm --network net postgres:19-alpine pg_isready -h db


```

**Expected result** (it may take a few seconds after the database starts):

```plaintext

    db:5432 - accepting connections


```

**Note:** containers on the same network do not need `-p`. Publish ports only for what is used from outside.

---

## 3. Docker Compose

Typing all those commands by hand gets tiring. **Compose** describes them in a file, `compose.yaml`, kept next to the project:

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
          - data:/var/lib/postgresql
        healthcheck:
          test: ["CMD", "pg_isready", "-U", "postgres"]
          interval: 5s
          retries: 5

    volumes:
      data:


```

The password goes in a `.env` file, in the same folder, which is **not** pushed to Git:

```plaintext

    DB_PASSWORD=change-this-password


```

- `services` are the containers; each one can use an image (`image`) or build it (`build`).
- Compose creates the network by itself, and the API reaches the database by the name `db`.
- `depends_on` with `service_healthy` waits until the database is ready, not just started.

**Note:** in old examples you will see `version:` at the top and the `docker-compose` command with a hyphen. Today `version` is obsolete and the command is `docker compose`.

---

## 4. Compose commands

```bash

    docker compose up -d --build   # Build and start everything
    docker compose ps              # Status of the services
    docker compose logs -f api     # Messages of one service
    docker compose exec db psql -U postgres
    docker compose down            # Stop and remove containers and network


```

**Important:** `docker compose down -v` also deletes the volumes, that is, **the database data**. There is no way back.

---

## 5. Freeing space and next steps

```bash

    docker system df       # How much space Docker takes
    docker system prune    # Delete stopped containers and unused leftovers (asks first)


```

When an application is spread across several servers an **orchestrator** is used, the most common one being Kubernetes. Before that, practice Compose with the <a href="https://docs.docker.com/compose/gettingstarted/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Docker Compose getting started">official guide</a>.
