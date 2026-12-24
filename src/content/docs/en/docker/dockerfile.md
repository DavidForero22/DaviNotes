---
title: "Dockerfile: build your own images"
---

# Dockerfile

A Dockerfile is the list of steps to build an image with your application. Learn its instructions, how to use the cache and how to get small, safe images.

---

## 1. A sample application

Create a folder, run `npm init -y` and `npm install express`, and add this `server.js`:

```js

    const express = require("express");
    const app = express();

    app.get("/", (req, res) => {
        res.json({ message: "Hello from a container" });
    });

    app.listen(3000, () => console.log("Listening on port 3000"));


```

---

## 2. The Dockerfile

In the same folder, create a file called `Dockerfile`, with no extension:

```dockerfile

    FROM node:26-alpine
    WORKDIR /app

    COPY package*.json ./
    RUN npm ci --omit=dev

    COPY . .

    USER node
    EXPOSE 3000
    CMD ["node", "server.js"]


```

| Instruction | What it does |
|---|---|
| `FROM` | The image you start from |
| `WORKDIR` | Working folder inside the image |
| `COPY` | Copies files from your folder into the image |
| `RUN` | Runs a command **at build time** |
| `USER` | User that runs what follows |
| `EXPOSE` | Documents the port; does not publish it |
| `CMD` | Command run **when the container starts** |

Also add a `.dockerignore` with what must not go into the image:

```plaintext

    node_modules
    .git
    .env


```

---

## 3. Build and run

```bash

    docker build -t my-api .
    docker run -d --name api -p 3000:3000 my-api
    curl http://localhost:3000


```

**Expected result** of the last command:

```json

    {"message":"Hello from a container"}


```

**Common mistake:** forgetting the final dot in `docker build`. It points to the folder whose files the Dockerfile can use (the *build context*).

---

## 4. Layers and cache

Each instruction creates a **layer**. When rebuilding, Docker reuses the layers that have not changed, up to the first one that has. That is why order matters:

```dockerfile

    # ❌ Any change in the code reinstalls the dependencies
    COPY . .
    RUN npm ci

    # ✅ Dependencies are only reinstalled if package.json changes
    COPY package*.json ./
    RUN npm ci
    COPY . .


```

---

## 5. Multi-stage builds

Building a website needs tools that are not needed afterwards. A **multi-stage** build uses one image to compile and another, much smaller one, to serve the result:

```dockerfile

    FROM node:26-alpine AS build
    WORKDIR /app
    COPY package*.json ./
    RUN npm ci
    COPY . .
    RUN npm run build

    FROM nginx:alpine
    COPY --from=build /app/dist /usr/share/nginx/html


```

The final image only contains Nginx and the `dist` folder: no Node.js, no source code, no `node_modules`.

---

## 6. Good practices and sharing

- Start from official, small images (`alpine`, `slim`) and pin their version.
- Do not run the application as `root`.
- One container, one job: the application and the database go separately.
- Rebuild from time to time with `--pull` to get security patches.

**Important:** never copy passwords or keys into the image, neither with `COPY` nor with `ENV`. Anyone who has the image can read them. Pass them in when the container starts.

To share the image on Docker Hub, replace `user` with yours:

```bash

    docker login
    docker tag my-api user/my-api:1.0
    docker push user/my-api:1.0


```

More in the <a href="https://docs.docker.com/build/building/best-practices/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Dockerfile best practices">official best practices</a>.
