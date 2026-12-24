---
title: "Guía de instalación de Docker"
---

# Guía de instalación

Docker empaqueta una aplicación con todo lo que necesita en un **contenedor**, que funciona igual en tu ordenador, en el de otra persona y en un servidor. Por eso es tan habitual en las empresas.

---

## 1. Qué instalar

| Producto | Qué es | Para quién |
|---|---|---|
| Docker Desktop | Aplicación con interfaz gráfica que incluye el motor y Compose | Windows, macOS y Linux |
| Docker Engine | Solo el motor, desde la terminal | Linux y servidores |

**Importante:** Docker Desktop es gratis para uso personal, educación, proyectos de código abierto no comerciales y empresas pequeñas (menos de 250 personas **y** menos de 10 millones de dólares de ingresos al año). El resto necesita una suscripción de pago. Docker Engine es de código abierto. Comprueba las <a href="https://docs.docker.com/subscription/desktop-license/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Licencia de Docker Desktop">condiciones actuales</a>.

---

## 2. Windows

Docker Desktop usa **WSL 2**, el subsistema de Linux de Windows. Abre PowerShell como administrador, instálalo y reinicia:

```powershell

    wsl --install
    wsl --update


```

Después descarga el instalador desde la <a href="https://docs.docker.com/desktop/setup/install/windows-install/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Instalar Docker Desktop en Windows">guía de instalación en Windows</a>, donde también están los requisitos de tu versión de Windows. Al terminar, abre Docker Desktop y espera a que indique que el motor está en marcha.

---

## 3. macOS y Linux

En macOS, elige el instalador según tu procesador, Apple Silicon o Intel, en la <a href="https://docs.docker.com/desktop/setup/install/mac-install/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Instalar Docker Desktop en Mac">guía para Mac</a>.

En Linux, instala Docker Engine siguiendo los pasos de tu distribución en la <a href="https://docs.docker.com/engine/install/" class="doc-link" target="_blank" rel="noopener noreferrer" title="Instalar Docker Engine">documentación oficial</a>. Para no escribir `sudo` en cada comando, añade tu usuario al grupo `docker` y vuelve a iniciar sesión:

```bash

    sudo usermod -aG docker $USER


```

**Importante:** pertenecer al grupo `docker` equivale a tener permisos de administrador (*root*). Hazlo solo con usuarios de confianza.

---

## 4. Comprobar la instalación

```bash

    docker --version
    docker compose version
    docker run hello-world


```

**Resultado esperado:** el último comando descarga una imagen de prueba y muestra, entre otras líneas:

```plaintext

    Hello from Docker!
    This message shows that your installation appears to be working correctly.


```

**Error habitual:** el mensaje `Cannot connect to the Docker daemon` (o similar) significa que el motor no está en marcha. Abre Docker Desktop, o en Linux ejecuta `sudo systemctl start docker`.
