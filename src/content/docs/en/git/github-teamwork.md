---
title: "Teamwork on GitHub: pull requests, reviews and issues"
---

# Teamwork on GitHub

Git keeps the history. GitHub adds what a team needs around it: proposing changes, reviewing them, writing down tasks and protecting the code that already works. Almost everything here also exists in GitLab and Bitbucket, sometimes under another name.

---

## 1. From branch to pull request

A **pull request** (PR) is a proposal: you ask for the changes in your branch to go into another one, usually `main`. There the team sees them, comments on them and approves them before merging.

```bash

    git switch main
    git pull                          # start from the latest
    git switch -c feature/search      # your working branch

    # ...you edit the files...
    git add search.js
    git commit -m "Add a search box for notes"
    git push -u origin feature/search


```

`-u` links your branch with the remote one, so next time `git push` is enough. After the first push, GitHub shows a **Compare & pull request** button to open it.

**GUI:** publish the branch with **Publish branch** and open the PR on the web, or from the button many clients offer.

---

## 2. A good pull request

- It deals with **one topic**. A small PR is reviewed in minutes; a huge one gets approved without being read.
- The title says what changes, and the description, **why** and how to try it.
- If it is not ready yet, open it as a **draft**.

A simple template for the description:

```markdown

    ## What changes
    Adds a search box to the list of notes.

    ## How to try it
    Type "css" and check that only the CSS lessons show up.

    Closes #12


```

---

## 3. Reviews

Another person reads the changes line by line, can comment on any of them and ends with one of these three answers:

| Answer | Meaning |
|---|---|
| **Comment** | Opinion or questions, without deciding |
| **Approve** | The changes can be merged |
| **Request changes** | Something must be fixed first |

You do not need to open another PR to fix things: add more commits to the same branch and push them, and the PR updates itself.

**Tip:** when reviewing, comment on the code and not on the person, explain the reason and tell apart what is essential from preferences.

---

## 4. Merging and cleaning up

GitHub offers three ways to merge, depending on what the repository allows:

| Method | Result in `main` |
|---|---|
| **Create a merge commit** | All your commits plus a merge one |
| **Squash and merge** | A single commit with the whole PR |
| **Rebase and merge** | Your commits in a straight line, no merge one |

Then the branch is deleted (GitHub shows a **Delete branch** button) and you update your copy:

```bash

    git switch main
    git pull
    git branch -d feature/search


```

**Note:** after a **squash** or a **rebase**, the commits on `main` are new ones and Git does not recognize yours in them. That is why `git branch -d` may warn you, or refuse with the message `not fully merged`. Once you have checked that the PR went in, delete it with `git branch -D`.

---

## 5. Forks: contributing to other people's projects

If you do not have permission to write to a repository, you make a **fork**: a copy in your account. You work on it and propose the changes to the original with a pull request.

1. Click **Fork** on the project page.
2. Clone **your** copy.
3. Add the original as a second remote, called `upstream`.

```bash

    git clone https://github.com/your-user/project.git
    cd project
    git remote add upstream https://github.com/author/project.git
    git remote -v    # shows origin (yours) and upstream (the original)


```

The original keeps moving. Before starting something new, catch up:

```bash

    git switch main
    git fetch upstream
    git merge upstream/main
    git push origin main


```

On the web, the **Sync fork** button does the same with your copy on GitHub.

**Important:** many projects explain how to contribute in a `CONTRIBUTING.md` file. Read it before writing code.

---

## 6. Issues

An **issue** is a card for a bug, an idea or a task. Each one has a number, can be assigned to someone and sorted with labels.

If you write `Closes #12`, `Fixes #12` or `Resolves #12` in the PR description, the issue closes on its own when it is merged. This only happens if the PR targets the default branch of the repository.

A good bug report says what you did, what you expected and what happened, with the version and the full error message.

---

## 7. Protecting the main branch

In **Settings** you can set rules for `main`, as **branch protection rules** or as **rulesets**:

- Require a pull request, with no direct pushes.
- Require one or more approvals.
- Require the automatic tests to pass.
- Block `git push --force` and deleting the branch.

What you can turn on in a private repository depends on your GitHub plan.

To go further, see the GitHub documentation on <a href="https://docs.github.com/en/pull-requests" class="doc-link" target="_blank" rel="noopener noreferrer" title="Pull requests in the GitHub documentation">pull requests</a> and <a href="https://docs.github.com/en/issues" class="doc-link" target="_blank" rel="noopener noreferrer" title="Issues in the GitHub documentation">issues</a>.
