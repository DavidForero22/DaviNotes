---
title: "Contenedores en producción con Docker"
---

# Contenedores en producción

En tu ordenador basta con que el contenedor arranque. En un servidor tiene que volver a levantarse solo, no comerse toda la máquina, no llenar el disco y dar las menos facilidades posibles a un atacante. Seguimos con la API de las lecciones anteriores.

---

## 1. Que arranque solo

La **política de reinicio** dice qué hacer cuando el contenedor se detiene o se reinicia el servidor:

| Política | Reinicia el contenedor |
|---|---|
| `no` | Nunca (es la opción por defecto) |
| `on-failure` | Si el programa termina con error |
| `always` | Siempre que se detiene |
| `unless-stopped` | Como `always`, salvo que lo hayas parado tú |

```bash

    docker run -d --restart unless-stopped -p 3000:3000 mi-api


```

Si lo detienes con `docker stop`, ninguna política lo levanta en ese momento. La diferencia es que `always` lo recupera cuando se reinicia Docker, y `unless-stopped` no.

---

## 2. Saber si de verdad funciona

Un proceso puede seguir vivo y no responder. Un **healthcheck** ejecuta un comando cada cierto tiempo y marca el contenedor como `healthy` o `unhealthy`:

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

Con `node` no hace falta instalar `curl` en la imagen.

**Importante:** la política de reinicio solo actúa cuando el programa **termina**. Un contenedor `unhealthy` sigue en marcha hasta que tú o un orquestador hagáis algo.

---

## 3. Límites de memoria y procesador

Sin límites, un solo contenedor con una fuga de memoria puede tumbar el servidor entero.

```bash

    docker run -d --memory 256m --cpus 0.5 -p 3000:3000 mi-api
    docker stats    # consumo de cada contenedor en directo


```

En Compose:

```yaml

    services:
      api:
        mem_limit: 256m
        cpus: 0.5


```

Si supera la memoria, el sistema mata el proceso y el contenedor suele terminar con el código `137`. Con `docker inspect <nombre>` verás `"OOMKilled": true`.

---

## 4. Registros que no llenen el disco

La aplicación debe escribir sus mensajes en la salida normal (`console.log`), y Docker los recoge. Con la configuración de fábrica se guardan **sin límite**. El controlador `local` los comprime y rota:

```yaml

    services:
      api:
        logging:
          driver: local
          options:
            max-size: "10m"    # tamaño de cada archivo
            max-file: "3"      # archivos que se conservan


```

```bash

    docker compose logs --since 1h --tail 100 api


```

---

## 5. Menos permisos

El Dockerfile ya usa `USER node` para no ejecutar la aplicación como administrador. Puedes cerrar más puertas:

```yaml

    services:
      api:
        read_only: true            # no puede escribir en sus archivos
        tmpfs:
          - /tmp                   # salvo aquí, y en memoria
        cap_drop:
          - ALL                    # sin permisos especiales del sistema
        security_opt:
          - no-new-privileges:true # no puede conseguir más


```

- Fija la versión de la imagen base (`node:26-alpine`, no `node:latest`) y reconstruye a menudo para recibir los parches.
- Publica solo los puertos necesarios. La base de datos no necesita `ports`.
- Con un servidor web delante, publica en local: `"127.0.0.1:3000:3000"`.

**Importante:** no montes `/var/run/docker.sock` en un contenedor. Quien controle ese archivo controla el servidor entero.

---

## 6. Contraseñas con secrets

Las variables de entorno acaban fácilmente en un registro o en `docker inspect`. Con los **secrets** de Compose, la clave llega como un archivo en `/run/secrets/`:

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

Añade `secrets/` al `.gitignore` y al `.dockerignore`. Muchas imágenes oficiales admiten variables terminadas en `_FILE`; en tu código, lee el archivo.

---

## 7. Cerrar sin cortar a nadie

`docker stop` avisa con la señal `SIGTERM` y, si el programa no termina en unos 10 segundos, lo mata. Atiende el aviso para acabar las peticiones en curso:

```js

    const server = app.listen(3000);

    process.on("SIGTERM", () => {
        server.close(() => process.exit(0));
    });


```

El `CMD` debe escribirse como lista, `["node", "server.js"]`, para que la señal llegue al programa.

---

## 8. Lista antes de desplegar

1. Política de reinicio y healthcheck.
2. Límites de memoria y procesador.
3. Registros con rotación.
4. Usuario sin privilegios y puertos justos.
5. Contraseñas fuera de la imagen y de Git.
6. Copias de seguridad de los volúmenes, y probar que se restauran.

Para profundizar, la documentación de Docker explica las <a href="https://docs.docker.com/engine/containers/start-containers-automatically/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Políticas de reinicio (en inglés)">políticas de reinicio</a>, los <a href="https://docs.docker.com/engine/containers/resource_constraints/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Límites de recursos (en inglés)">límites de recursos</a> y la <a href="https://docs.docker.com/engine/security/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Seguridad en Docker (en inglés)">seguridad</a>.
