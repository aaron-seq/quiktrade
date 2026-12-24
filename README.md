<div align="center">

<img src="app/icon.svg" width="72" height="72" alt="">

# Quiktrade

**Buy and sell anything, new or used. Always see which is which.**

[![CI](https://github.com/aaron-seq/quiktrade/actions/workflows/ci.yml/badge.svg)](https://github.com/aaron-seq/quiktrade/actions/workflows/ci.yml)
[![Status: first test page](https://img.shields.io/badge/status-first_test_page-7a4300)](#what-works-today)
[![Node.js 22.18 or newer](https://img.shields.io/badge/Node.js-22.18%2B-233e9e)](#quick-start)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-233e9e)](package.json)
[![Licence: all rights reserved](https://img.shields.io/badge/licence-all_rights_reserved-4a5570)](LICENSE)

[Today](#what-works-today) · [Quick start](#quick-start) · [How it works](#how-it-works) · [Files](#what-each-file-does) · [Problems](#if-something-goes-wrong) · [Roadmap](#roadmap) · [Help out](#helping-out)

</div>

> [!NOTE]
> **This is the very first page, not a working marketplace.** It shows three made-up laptops. Nobody can buy or sell here yet, and there is no live site.

<p align="center">
  <img src="docs/page-all.png" width="300" height="533" alt="The page at phone size. A warning says everything is made up. Below it are the choices All 3, New 1 and Used 2, and a list of laptops.">
  &nbsp;&nbsp;
  <img src="docs/page-used.png" width="300" height="533" alt="The same page after tapping Used. Only the two used laptops are left. One is refurbished. The other is good, with a scratch on the lid.">
</p>

## How to read an item

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/item-dark.svg">
  <img src="docs/item-light.svg" width="960" alt="One item with five parts explained. 1, price: what the seller asks for. 2, New or Used: on every item. 3, fault: in red, on the item itself. 4, warranty: a promise starts with Seller says. 5, checks: Not checked, until a person checks it. The item is made up, and nobody checks items yet.">
</picture>

## What works today

| Works | Not built yet |
| --- | --- |
| A list of items, each marked New or Used | Posting an item |
| Buttons for All, New and Used, with true numbers | Search |
| Faults, written on the item | A page for each item, with photos |
| "Seller says" on a promise that nobody has checked | Accounts, offers, chat and payments |

**What is different about it?** The buttons work with JavaScript off, and even when the style file does not load. So "New" does not show a used item by accident.

## Quick start

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/setup-dark.svg">
  <img src="docs/setup-light.svg" width="960" alt="Three steps. 1, get the code with git clone. 2, get the packages with npm ci. 3, start the page with npm run dev and open it.">
</picture>

You need [Node.js](https://nodejs.org) 22.18 or newer, and [Git](https://git-scm.com). Type these lines in a terminal:

```bash
git clone https://github.com/aaron-seq/quiktrade.git
cd quiktrade
npm ci
npm run dev
```

Open **http://127.0.0.1:3000**. You should see the page in the pictures above. Press `Ctrl+C` to stop it.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the page, and shows your changes as you save |
| `npm run check` | Checks types and code style, runs the tests, and builds the site |
| `npm start` | Runs the built site. Do `npm run build` first |

> [!TIP]
> There are no keys, no settings file and no database. Only your own computer can open the page.

<details>
<summary>Run it in a container</summary>

```bash
docker build -t quiktrade .
docker run --rm -p 127.0.0.1:3000:3000 quiktrade
```

You need [Docker](https://docs.docker.com/get-started/get-docker/), and it must be running. Then open http://127.0.0.1:3000.

GitHub builds and opens this container on every change.

</details>

<p align="right"><a href="#quiktrade">↑ Back to top</a></p>

## How it works

On the built site, the page is made once. After that, the server only hands it out.

```mermaid
flowchart LR
  items["app/items.ts<br>three made-up items"] --> page["app/page.tsx<br>the page"]
  page --> build["npm run build"]
  look["app/globals.css<br>the look"] --> build
  build --> server["small Node server"]
  server --> browser["your browser"]
```

Choosing New or Used never asks the server again. The buttons are plain radio inputs, and one style rule inside the page hides the other items.

```mermaid
sequenceDiagram
  actor You
  participant Browser
  participant Server
  You->>Browser: open the page
  Browser->>Server: ask for /
  Server-->>Browser: all three items and the hiding rule
  You->>Browser: tap Used
  Browser-->>You: the new item is hidden
```

## What each file does

```text
app/
  page.tsx       the page: warning, buttons and list
  items.ts       the made-up items, the condition names and the price format
  globals.css    colours, sizes and layout
  layout.tsx     title, font, and a note asking search engines to stay away
  icon.svg       the small picture in the browser tab
tests/
  page.test.ts   turns the page into HTML and checks what it says and hides
  items.test.ts  checks the items, the prices and the words we never use
docs/            the pictures on this page
.github/         the automatic checks and the forms for issues
AGENTS.md        a note for AI coding tools, written by Next.js
Dockerfile       builds the container
```

<p align="right"><a href="#quiktrade">↑ Back to top</a></p>

## If something goes wrong

<details>
<summary><code>npm ci</code> warns about the engine, or the tests do not start</summary>

Your Node.js is too old. `node --version` must say 22.18 or newer.

</details>

<details>
<summary>The port is already in use</summary>

Another program uses port 3000. `npm run dev` then picks the next free one. Open the address it prints.

</details>

<details>
<summary>The first run or the build cannot get the font</summary>

The build downloads the Anek Latin font from Google. Check that you are online, then try again. People who open the built page do not contact Google.

</details>

<details>
<summary>Known limits</summary>

- A refresh puts the choice back to All ([issue 4](https://github.com/aaron-seq/quiktrade/issues/4)).
- The screen stays blank while the style file is slow to arrive ([issue 5](https://github.com/aaron-seq/quiktrade/issues/5)).
- The page was tried in Chrome on Windows. It has not been tried on a real phone, or in Firefox or Safari ([issue 1](https://github.com/aaron-seq/quiktrade/issues/1)).
- The automatic tests read the page. They do not tap the buttons in a real browser ([issue 2](https://github.com/aaron-seq/quiktrade/issues/2)).

</details>

## Roadmap

There are no dates. An item moves up when the one above it is done.

| When | Goal | Work |
| --- | --- | --- |
| **Now** | [The first page works everywhere](https://github.com/aaron-seq/quiktrade/milestone/1) | [Real phones and other browsers](https://github.com/aaron-seq/quiktrade/issues/1), [automatic taps](https://github.com/aaron-seq/quiktrade/issues/2), [clearer words](https://github.com/aaron-seq/quiktrade/issues/3) |
| **Next** | [A person can post, find and open an item](https://github.com/aaron-seq/quiktrade/milestone/2) | [Item page](https://github.com/aaron-seq/quiktrade/issues/7), [search](https://github.com/aaron-seq/quiktrade/issues/8), [post by typing](https://github.com/aaron-seq/quiktrade/issues/9) |
| **Later** | [The project is easy to join](https://github.com/aaron-seq/quiktrade/milestone/3) | [Choose a licence](https://github.com/aaron-seq/quiktrade/issues/12), then welcome code |

What has changed so far is in the [changelog](CHANGELOG.md).

**Need a working marketplace now?** Their makers say that these work today. We only read about them, and have not tried them.

| Project | What it is | Licence |
| --- | --- | --- |
| [Mercur](https://github.com/mercurjs/mercur) | A marketplace with many sellers, built on Medusa | MIT for the core |
| [ShopClass](https://github.com/mindstellar/shopclass) | Classifieds that you run yourself, in PHP | GPL-3.0 or later |
| [Sharetribe Web Template](https://github.com/sharetribe/web-template) | A web app to change, for Sharetribe's service | Apache-2.0 |

<sub>Licences read on 25 December 2026.</sub>

## Helping out

Bug reports and ideas are welcome: [open an issue](https://github.com/aaron-seq/quiktrade/issues/new/choose). Please do not send code yet. [CONTRIBUTING.md](CONTRIBUTING.md) says why.

Found a security problem? Read [SECURITY.md](SECURITY.md) first. Everyone here follows the [code of conduct](CODE_OF_CONDUCT.md).

## Licence

**All rights reserved. This is not open source yet.** You may read the code, and run it on your own computer to try it. You may not reuse it. See [LICENSE](LICENSE).

<p align="right"><a href="#quiktrade">↑ Back to top</a></p>
