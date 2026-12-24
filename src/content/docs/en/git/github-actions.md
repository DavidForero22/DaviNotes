---
title: "Automation with GitHub Actions: tests, versions and releases"
---

# Automation with GitHub Actions

Running the tests, reviewing the code or publishing a version are tasks that are always done the same way, and are easy to forget. **GitHub Actions** runs them for you on GitHub's servers every time something happens in the repository.

---

## 1. How it works

Everything is described in YAML files inside `.github/workflows/`, saved with Git like any other file.

| Piece | What it is |
|---|---|
| **Workflow** | The whole automation: one file |
| **Event** | What starts it: a push, a pull request, a time |
| **Job** | A group of steps that runs on one machine |
| **Step** | A command (`run`) or an action (`uses`) |
| **Action** | A ready-made, reusable step |
| **Runner** | The machine that runs the job |

In YAML the structure is set by the spaces at the start of each line. Do not use tabs.

---

## 2. Testing every pull request

This file runs the tests of a Node.js project when somebody opens a pull request or pushes changes to `main`. Save it as `.github/workflows/tests.yml`:

```yaml

    name: Tests

    on:
      push:
        branches: [main]
      pull_request:

    permissions:
      contents: read

    jobs:
      test:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v7       # downloads the repository
          - uses: actions/setup-node@v7     # installs Node.js
            with:
              node-version: 26
              cache: npm                    # reuses the downloads
          - run: npm ci
          - run: npm test


```

It needs the project to have a `package-lock.json` and a `test` script, as explained in <a href="/technologies/javascript/code-quality" class="doc-link" title="Code Quality in JavaScript">Code quality</a>. Each job starts on a clean machine: that is why the code has to be downloaded and the dependencies installed.

---

## 3. Seeing the result and requiring it

Every run shows up in the **Actions** tab of the repository, with the output of all its steps. On the pull request you will see a green or red mark.

If a command fails, the job stops and turns red. To stop such a PR from being merged, mark this job as a required check in the <a href="/technologies/git/github-teamwork" class="doc-link" title="Teamwork on GitHub">rules of the main branch</a>.

---

## 4. Several versions and other events

With a **matrix**, the same job repeats once for each value:

```yaml

    jobs:
      test:
        strategy:
          matrix:
            node: [24, 26]
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v7
          - uses: actions/setup-node@v7
            with:
              node-version: ${{ matrix.node }}
          - run: npm ci
          - run: npm test


```

A workflow can also be launched by hand or at a fixed time:

```yaml

    on:
      workflow_dispatch:          # "Run workflow" button on the web
      schedule:
        - cron: "0 6 * * 1"       # Mondays at 6:00 (UTC)


```

---

## 5. Secrets and security

A key is never written in the file. It is saved in **Settings → Secrets and variables → Actions**, or from the terminal, and passed to the step that needs it:

```bash

    gh secret set API_KEY    # asks for the value, keeping it out of history


```

```yaml

    - run: npm run deploy
      env:
        API_KEY: ${{ secrets.API_KEY }}


```

Pull requests that come from a fork do not receive your secrets.

**Common mistake:** putting inside `run` a text anybody can write, such as the title of a PR. That text can end up running as a command.

```yaml

    # ❌ WRONG: the title is pasted inside the command
    - run: echo "${{ github.event.pull_request.title }}"

    # ✅ CORRECT: it arrives as a variable
    - run: echo "$TITLE"
      env:
        TITLE: ${{ github.event.pull_request.title }}


```

**Important:** an action is somebody else's code with access to your repository. Use the official ones or those from authors you trust, grant only the permissions needed and, for the most safety, pin it to the full identifier of a commit instead of `@v7`.

---

## 6. Versions and releases

**Semantic versioning** uses three numbers, `MAJOR.MINOR.PATCH`:

| You change | When | Example |
|---|---|---|
| PATCH | You fix a bug | 1.4.2 → 1.4.3 |
| MINOR | You add something without breaking the rest | 1.4.2 → 1.5.0 |
| MAJOR | You break compatibility | 1.4.2 → 2.0.0 |

A **tag** gives a name to a specific commit. Tags are not sent by a normal `git push`:

```bash

    git tag -a v1.0.0 -m "First version"
    git push origin v1.0.0


```

A **release** is a GitHub page tied to a tag, with the changes and the files to download. You create it from **Releases → Draft a new release**.

---

## 7. Publishing when you push a tag

Putting both together, pushing a tag can test the code and create the release with no more work:

```yaml

    name: Publish version

    on:
      push:
        tags: ["v*"]

    permissions:
      contents: write    # needed to create the release

    jobs:
      release:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v7
          - uses: actions/setup-node@v7
            with:
              node-version: 26
          - run: npm ci
          - run: npm test
          - run: gh release create "$GITHUB_REF_NAME" --generate-notes
            env:
              GH_TOKEN: ${{ github.token }}


```

`gh` comes installed on GitHub's machines, and `github.token` is a temporary key that only works during that run.

**Note:** in public repositories, GitHub's standard machines are free. Private ones have a monthly allowance that depends on your plan.

To go further, see the <a href="https://docs.github.com/en/actions" class="doc-link" target="_blank" rel="noopener noreferrer" title="GitHub Actions in the GitHub documentation">GitHub Actions documentation</a>.
