---
title: "Docker images and containers"
---

# Images and containers

The two basic pieces of Docker: how to start a container from an image, open its ports, see what it is doing and remove it.

---

## 1. Image and container

| | What it is | Comparison |
|---|---|---|
| **Image** | A read-only template with the application and its dependencies | The recipe |
| **Container** | A running image, isolated from the rest | The cooked dish |
| **Registry** | Where images are stored and shared, such as Docker Hub | The recipe library |

You can create many containers from the same image. Unlike a virtual machine, a container does not boot a whole operating system: it shares the Linux kernel, so it is light and starts in seconds.

---

## 2. Your first container

Start an Nginx web server:

```bash

    docker run -d --name web -p 8080:80 nginx:alpine


```

| Option | What it does |
|---|---|
| `-d` | Runs it in the background |
| `--name web` | Gives it a name to refer to it |
| `-p 8080:80` | Sends port 8080 of your computer to port 80 of the container |
| `nginx:alpine` | The image and its tag; if you do not have it, it is downloaded |

**Expected result:** open `http://localhost:8080` and you will see the *Welcome to nginx!* page.

**Common mistake:** `port is already allocated` means another program is using port 8080. Change the first number, for example `-p 8081:80`.

---

## 3. Managing containers

```bash

    docker ps                  # Running containers
    docker ps -a               # All of them, stopped ones too
    docker logs web            # What the application has written
    docker logs -f web         # Follow the messages live (Ctrl+C to quit)
    docker stop web            # Stop
    docker start web           # Start again
    docker rm -f web           # Remove, even if it is running


```

**Expected result** of `docker ps` (the identifiers differ on every computer):

```plaintext

    CONTAINER ID   IMAGE          COMMAND                  CREATED         STATUS         PORTS                  NAMES
    3f2a9c1b7d4e   nginx:alpine   "/docker-entrypoint.…"   2 minutes ago   Up 2 minutes   0.0.0.0:8080->80/tcp   web


```

**Remember:** a container lives as long as its main process does. If it stops right after starting, `docker logs` will tell you why.

---

## 4. Getting inside a container

`exec` runs a command inside a running container. With `-it` you open an interactive terminal:

```bash

    docker exec -it web sh
    ls /usr/share/nginx/html
    exit


```

**Note:** whatever you change by hand inside a container is lost when you remove it. Permanent changes belong in the image.

---

## 5. Images and tags

```bash

    docker pull nginx:alpine   # Download without starting
    docker images              # Stored images
    docker rmi nginx:alpine    # Delete an image


```

The part after the colon is the **tag**, usually the version. If you leave it out `latest` is used, which changes over time.

**Tip:** in real projects pin the version (for example `postgres:19-alpine`) so the whole team uses the same one. Prefer the official images from <a href="https://hub.docker.com/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Docker Hub">Docker Hub</a>.

More in the <a href="https://docs.docker.com/get-started/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Get started with Docker">official getting started guide</a>.
