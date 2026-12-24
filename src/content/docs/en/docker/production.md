---
title: "Containers in Production with Docker"
---

# Containers in production

On your computer it is enough for the container to start. On a server it has to get back up on its own, not eat the whole machine, not fill the disk and make things as hard as possible for an attacker. We carry on with the API from the previous lessons.

---

## 1. Starting on its own

The **restart policy** says what to do when the container stops or the server reboots:

| Policy | It restarts the container |
|---|---|
| `no` | Never (the default) |
| `on-failure` | If the program ends with an error |
| `always` | Whenever it stops |
| `unless-stopped` | Like `always`, unless you stopped it yourself |

```bash

    docker run -d --restart unless-stopped -p 3000:3000 my-api


```

If you stop it with `docker stop`, no policy brings it up right then. The difference is that `always` recovers it when Docker restarts, and `unless-stopped` does not.

---

## 2. Knowing that it really works

A process can stay alive and not answer. A **healthcheck** runs a command every so often and marks the container as `healthy` or `unhealthy`:

```yaml

    services:
      api:
        build: .
        healthcheck:
          test:
            - CMD
            - node
            - -e
            - "fetch('http://localhost:3000')
              .then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"
          interval: 30s
          timeout: 5s
          retries: 3
          start_period: 10s


```

With `node` there is no need to install `curl` in the image.

**Important:** the restart policy only acts when the program **ends**. An `unhealthy` container keeps running until you or an orchestrator do something.

---

## 3. Memory and processor limits

Without limits, a single container with a memory leak can bring the whole server down.

```bash

    docker run -d --memory 256m --cpus 0.5 -p 3000:3000 my-api
    docker stats    # live usage of each container


```

In Compose:

```yaml

    services:
      api:
        mem_limit: 256m
        cpus: 0.5


```

If it goes over the memory, the system kills the process and the container usually ends with code `137`. With `docker inspect <name>` you will see `"OOMKilled": true`.

---

## 4. Logs that do not fill the disk

The application should write its messages to the standard output (`console.log`), and Docker collects them. With the factory settings they are kept **with no limit**. The `local` driver compresses and rotates them:

```yaml

    services:
      api:
        logging:
          driver: local
          options:
            max-size: "10m"    # size of each file
            max-file: "3"      # files that are kept


```

```bash

    docker compose logs --since 1h --tail 100 api


```

---

## 5. Fewer permissions

The Dockerfile already uses `USER node` so the application does not run as administrator. You can close more doors:

```yaml

    services:
      api:
        read_only: true            # cannot write to its files
        tmpfs:
          - /tmp                   # except here, and in memory
        cap_drop:
          - ALL                    # no special system permissions
        security_opt:
          - no-new-privileges:true # cannot get more


```

- Pin the version of the base image (`node:26-alpine`, not `node:latest`) and rebuild often to get the patches.
- Publish only the ports you need. The database does not need `ports`.
- With a web server in front, publish locally: `"127.0.0.1:3000:3000"`.

**Important:** do not mount `/var/run/docker.sock` in a container. Whoever controls that file controls the whole server.

---

## 6. Passwords with secrets

Environment variables easily end up in a log or in `docker inspect`. With Compose **secrets**, the key arrives as a file in `/run/secrets/`:

```yaml

    services:
      db:
        image: postgres:19-alpine
        environment:
          POSTGRES_PASSWORD_FILE: /run/secrets/db_password
        secrets:
          - db_password

    secrets:
      db_password:
        file: ./secrets/db_password.txt


```

Add `secrets/` to `.gitignore` and `.dockerignore`. Many official images accept variables ending in `_FILE`; in your own code, read the file.

---

## 7. Closing without cutting anyone off

`docker stop` warns with the `SIGTERM` signal and, if the program does not end in about 10 seconds, kills it. Listen for the warning to finish the requests in progress:

```js

    const server = app.listen(3000);

    process.on("SIGTERM", () => {
        server.close(() => process.exit(0));
    });


```

`CMD` must be written as a list, `["node", "server.js"]`, so the signal reaches the program.

---

## 8. Checklist before deploying

1. Restart policy and healthcheck.
2. Memory and processor limits.
3. Logs with rotation.
4. An unprivileged user and only the needed ports.
5. Passwords out of the image and out of Git.
6. Backups of the volumes, and testing that they restore.

To go further, the Docker documentation explains <a href="https://docs.docker.com/engine/containers/start-containers-automatically/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Restart policies">restart policies</a>, <a href="https://docs.docker.com/engine/containers/resource_constraints/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Resource limits">resource limits</a> and <a href="https://docs.docker.com/engine/security/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Security in Docker">security</a>.
