---
title: "Publishing Docker Images"
---

# Publishing images

To deploy to a server you do not copy the project folder: you publish the image to a **registry** and the server downloads it. Here you will see how to name it, push it, prepare it for different processors and automate it all.

---

## 1. The name of an image

The full name says where the image is:

```plaintext

    ghcr.io / ana / my-api : 1.2.0
    registry  user  image    tag


```

If you do not write the registry, Docker Hub (`docker.io`) is used, and if you do not write the tag, `latest`. Names are lowercase.

| Registry | Address | What it is usually for |
|---|---|---|
| Docker Hub | `docker.io` | Public images, it is the default |
| GitHub Container Registry | `ghcr.io` | Next to code that is on GitHub |

---

## 2. Pushing it to Docker Hub

Do not use your password in the terminal. Create an **access token** in your account settings: it can be revoked without changing the password.

```bash

    docker login -u username              # paste the token when asked
    docker build -t username/my-api:1.2.0 .
    docker push username/my-api:1.2.0


```

**Note:** Docker Hub limits downloads. Without signing in it is 100 every 6 hours per IP address; with a personal account, 200.

---

## 3. Pushing it to GitHub

From your computer you need a classic GitHub token with the `write:packages` permission. With `--password-stdin` it is not written in the command:

```bash

    echo $CR_PAT | docker login ghcr.io -u username --password-stdin
    docker build -t ghcr.io/username/my-api:1.2.0 .
    docker push ghcr.io/username/my-api:1.2.0


```

`CR_PAT` is an environment variable where you have stored the token.

- The first time, the package is **private**. You change it in its settings.
- To link it to its repository, add this line to the `Dockerfile`:

```dockerfile

    LABEL org.opencontainers.image.source=https://github.com/username/my-api


```

---

## 4. Choosing the tags

A tag can be pushed again pointing to another image. The usual thing is to publish several for the same one:

| Tag | Who uses it |
|---|---|
| `1.2.0` | Whoever needs exactly that version |
| `1.2` | Whoever wants fixes automatically |
| `latest` | Whoever is trying it out |

```bash

    docker tag username/my-api:1.2.0 username/my-api:1.2
    docker push username/my-api:1.2


```

**Common mistake:** deploying with `latest`. Nobody knows which version is running and going back to the previous one is hard. On the server, pin a version.

---

## 5. Several architectures

Most servers use `amd64` processors; recent Macs and many cheap servers use `arm64`. With **buildx** you publish a single tag that works for both:

```bash

    docker buildx build --platform linux/amd64,linux/arm64 \
        -t username/my-api:1.2.0 --push .


```

The architecture that is not your machine's is emulated, so it takes a good deal longer. If your Docker Engine is older than 29, or you upgraded it from an older version, you may first have to create a builder with `docker buildx create --use`.

---

## 6. Publishing with GitHub Actions

With what you saw in <a href="/technologies/git/github-actions" class="doc-link" title="Automation with GitHub Actions">Automation with GitHub Actions</a>, pushing a Git tag can publish the image. Save this as `.github/workflows/image.yml`:

```yaml

    name: Publish image

    on:
      push:
        tags: ["v*"]

    permissions:
      contents: read
      packages: write      # needed to push to ghcr.io

    jobs:
      publish:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v7
          - uses: docker/setup-qemu-action@v4      # emulates arm64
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

Pushing the tag `v1.2.0` publishes `1.2.0`, `1.2` and `latest`. You need no token of your own: `GITHUB_TOKEN` only lasts as long as the run.

**Important:** these actions get permission to publish in your name. For the most safety, pin them to the identifier of a commit instead of `@v4`.

---

## 7. Using it on the server

On the server, `compose.yaml` no longer builds the image: it downloads it.

```yaml

    services:
      api:
        image: ghcr.io/username/my-api:1.2.0
        restart: unless-stopped
        ports:
          - "3000:3000"


```

```bash

    docker compose pull     # downloads the stated version
    docker compose up -d    # replaces the container


```

If the image is private, the server has to run `docker login` first, with a token that can only read.

To go further, the documentation explains <a href="https://docs.docker.com/build/building/multi-platform/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Multi-platform images">multi-platform images</a> and the <a href="https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry" class="doc-link" target="_blank" rel="noopener noreferrer" title="GitHub container registry">GitHub container registry</a>.
