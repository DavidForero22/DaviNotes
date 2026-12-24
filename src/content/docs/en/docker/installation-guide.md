---
title: "Docker installation guide"
---

# Installation guide

Docker packages an application with everything it needs into a **container**, which works the same on your computer, on someone else's and on a server. That is why it is so common in companies.

---

## 1. What to install

| Product | What it is | For whom |
|---|---|---|
| Docker Desktop | A graphical app that includes the engine and Compose | Windows, macOS and Linux |
| Docker Engine | Just the engine, from the terminal | Linux and servers |

**Important:** Docker Desktop is free for personal use, education, non-commercial open source projects and small businesses (fewer than 250 employees **and** less than 10 million dollars of annual revenue). Everyone else needs a paid subscription. Docker Engine is open source. Check the <a href="https://docs.docker.com/subscription/desktop-license/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Docker Desktop license">current terms</a>.

---

## 2. Windows

Docker Desktop uses **WSL 2**, the Windows Subsystem for Linux. Open PowerShell as administrator, install it and restart:

```powershell

    wsl --install
    wsl --update


```

Then download the installer from the <a href="https://docs.docker.com/desktop/setup/install/windows-install/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Install Docker Desktop on Windows">Windows installation guide</a>, which also lists the requirements for your Windows version. When it finishes, open Docker Desktop and wait until it says the engine is running.

---

## 3. macOS and Linux

On macOS, pick the installer for your processor, Apple Silicon or Intel, in the <a href="https://docs.docker.com/desktop/setup/install/mac-install/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Install Docker Desktop on Mac">Mac guide</a>.

On Linux, install Docker Engine following the steps for your distribution in the <a href="https://docs.docker.com/engine/install/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Install Docker Engine">official documentation</a>. To avoid typing `sudo` in every command, add your user to the `docker` group and log in again:

```bash

    sudo usermod -aG docker $USER


```

**Important:** belonging to the `docker` group is equivalent to having administrator (*root*) permissions. Only do it for trusted users.

---

## 4. Check the installation

```bash

    docker --version
    docker compose version
    docker run hello-world


```

**Expected result:** the last command downloads a test image and shows, among other lines:

```plaintext

    Hello from Docker!
    This message shows that your installation appears to be working correctly.


```

**Common mistake:** the message `Cannot connect to the Docker daemon` (or similar) means the engine is not running. Open Docker Desktop, or on Linux run `sudo systemctl start docker`.
