---
title: "Dockerfile: crear tus propias imágenes"
---

# Dockerfile

Un Dockerfile es la lista de pasos para construir una imagen con tu aplicación. Aprende sus instrucciones, cómo aprovechar la caché y cómo dejar imágenes pequeñas y seguras.

---

## 1. Una aplicación de ejemplo

Crea una carpeta, ejecuta `npm init -y` y `npm install express`, y añade este `server.js`:

```js

    const express = require("express");
    const app = express();

    app.get("/", (req, res) => {
        res.json({ message: "Hola desde un contenedor" });
    });

    app.listen(3000, () => console.log("Escuchando en el puerto 3000"));


```

---

## 2. El Dockerfile

En la misma carpeta, crea un archivo llamado `Dockerfile`, sin extensión:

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

| Instrucción | Qué hace |
|---|---|
| `FROM` | Imagen de la que partes |
| `WORKDIR` | Carpeta de trabajo dentro de la imagen |
| `COPY` | Copia archivos de tu carpeta a la imagen |
| `RUN` | Ejecuta un comando **al construir** |
| `USER` | Usuario con el que se ejecuta lo siguiente |
| `EXPOSE` | Documenta el puerto; no lo publica |
| `CMD` | Comando **al arrancar** el contenedor |

Añade también un `.dockerignore` con lo que no debe entrar en la imagen:

```plaintext

    node_modules
    .git
    .env


```

---

## 3. Construir y arrancar

```bash

    docker build -t mi-api .
    docker run -d --name api -p 3000:3000 mi-api
    curl http://localhost:3000


```

**Resultado esperado** del último comando:

```json

    {"message":"Hola desde un contenedor"}


```

**Error habitual:** olvidar el punto final de `docker build`. Indica la carpeta cuyos archivos puede usar el Dockerfile (el *contexto*).

---

## 4. Capas y caché

Cada instrucción genera una **capa**. Al reconstruir, Docker reutiliza las capas que no han cambiado, hasta la primera que sí. Por eso el orden importa:

```dockerfile

    # ❌ Cualquier cambio en el código vuelve a instalar las dependencias
    COPY . .
    RUN npm ci

    # ✅ Las dependencias solo se reinstalan si cambia package.json
    COPY package*.json ./
    RUN npm ci
    COPY . .


```

---

## 5. Builds multietapa

Para compilar una web se necesitan herramientas que luego sobran. Una build **multietapa** usa una imagen para compilar y otra, mucho más pequeña, para publicar el resultado:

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

La imagen final solo contiene Nginx y la carpeta `dist`: ni Node.js, ni el código fuente, ni `node_modules`.

---

## 6. Buenas prácticas y compartir

- Parte de imágenes oficiales y pequeñas (`alpine`, `slim`) y fija su versión.
- No ejecutes la aplicación como `root`.
- Un contenedor, una responsabilidad: la aplicación y la base de datos van por separado.
- Reconstruye de vez en cuando con `--pull` para recibir parches de seguridad.

**Importante:** nunca copies contraseñas ni claves en la imagen, ni con `COPY` ni con `ENV`. Cualquiera que tenga la imagen puede leerlas. Pásalas al arrancar el contenedor.

Para compartir la imagen en Docker Hub, cambia `usuario` por el tuyo:

```bash

    docker login
    docker tag mi-api usuario/mi-api:1.0
    docker push usuario/mi-api:1.0


```

Más en las <a href="https://docs.docker.com/build/building/best-practices/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Buenas prácticas para Dockerfile">buenas prácticas oficiales (en inglés)</a>.
