# Arcane Convergence

A browser-based, two-player card battle game built by Massimo Abderhalden for the Web Atelier / SA3 course (2023). This repository preserves the original student project as a portfolio piece.

Players face off with eight-card decks containing four types: **Hero**, **Corruption**, **Nemesis**, and **Ethereal**. Cards have health, attack, and speed statistics, with type-based damage modifiers and special abilities. The interface renders cards using SVG, while Socket.IO coordinates opponents and round selections.

<p align="center">
  <img src="docs/images/gameplay.png" alt="Arcane Convergence battle screen showing the player's illustrated card deck, the opponent's face-down cards, and the Fight button." width="960">
  <br>
  <em>The battle board, with card details enlarged on hover. Illustrations by <a href="https://www.instagram.com/tanitinyart/">@tanitinyart</a>.</em>
</p>

## Features

- Two-player matchmaking with a waiting screen.
- Turn-based card battles: choose a card, confirm with **Fight**, and resolve combat once both players are ready.
- Account registration and profile settings backed by MongoDB.
- A top-five leaderboard: wins add 10 points, losses subtract 10, with a minimum rank of zero.
- Server-rendered EJS pages and compiled templates for client-side navigation.

## Run locally

You need Node.js, a package manager, and a running MongoDB server. The smoke checks below used **Node.js 20.0.0** and **MongoDB 6.0.22**; these are verification versions, not a statement of supported versions.

1. Clone this repository and open its directory.
2. Install dependencies. The repository includes a Yarn Classic lockfile:

   ```sh
   yarn install --frozen-lockfile
   ```

   Alternatively, use `npm install`. npm does not use `yarn.lock`, so the resolved dependency versions may differ.

3. Start MongoDB on `127.0.0.1:27017`. For a local MongoDB installation, you can run it in a separate terminal:

   ```sh
   mkdir -p /tmp/arcane-convergence-db
   mongod --dbpath /tmp/arcane-convergence-db --bind_ip 127.0.0.1 --port 27017
   ```

   This example uses temporary storage. Choose a persistent data directory if you want to retain accounts. Skip this command if MongoDB is already running on that port.

4. Start the application:

   ```sh
   npm start
   ```

5. Wait for `Connected to mongodb server`, then open **http://localhost:8888**.

The connection URL is hardcoded in [`model/index.js`](model/index.js). The application uses the `web-atelier-prj` database and the `users` collection; no manual seed data is required. The HTTP port can be changed with `PORT`, for example `PORT=3000 npm start`.

### Play a match

Open two browser windows, register two different accounts, and log in to each. Usernames may contain at most six characters, and passwords must contain at least eight characters. Click **Start Game** in both windows to pair the players. Select a card and click **Fight** in each window to advance a round; defeat the opposing deck to win.

Use disposable demo passwords. The original account system stores passwords in plaintext, returns them to the browser, and checks login passwords client-side. There is no server-side session authorization, and match results are trusted from the client. Run this as a local demonstration; it needs authentication and validation work before public hosting.

## Project structure

| Path | Purpose |
| --- | --- |
| `app.js` | Express middleware, HTTP server, and Socket.IO initialization |
| `routes/` | Pages, registration, profiles, and ranking updates |
| `model/index.js` | MongoDB connection and collection setup |
| `ws.js` | Matchmaking and multiplayer event exchange |
| `views/` | EJS page templates |
| `public/js/cards_game.js` | Card definitions, SVG interface, and card abilities |
| `public/js/game_logic.js` | Combat, type modifiers, and game-over detection |
| `public/js/routes.js` | Client-side navigation and socket event handlers |
| `public/illustrations/` | Card artwork and backgrounds |
| `ejs-compile.js` | Generates `public/js/views.js` from EJS templates |
| `Arcane-convergence.drawio` | Project diagram |

After editing EJS templates, run `npm run ejsc` to regenerate the browser templates. The `npm run dev` command requires `nodemon`, which is not declared in the project dependencies; `npm start` works without it.

## Verification and limitations

Smoke-checked on **10 December 2026**, using the existing installed dependencies and a temporary MongoDB database:

- JavaScript syntax checks and EJS template compilation passed.
- The server started and served login/registration pages, JavaScript, and a card image.
- Registration, account lookup, leaderboard retrieval, and a win-related rank update passed.
- Two Socket.IO clients successfully joined a match and exchanged card selections.

A full match in a browser, visual rendering, and a fresh dependency installation have **not** been verified. `npm test` currently fails with `No test files found: "test"`; the repository has a Mocha command but no test suite.

Matchmaking maintains one global match rather than separate rooms. Spectator support is unfinished, and disconnect/reconnect behavior needs further testing. Gameplay and balance remain those of the original course project.

## Author, credits, and license

Created by **Massimo Abderhalden**, with some infrastructure adapted from my SA3 exercises, as noted in source comments.

Illustrations by [@tanitinyart on Instagram](https://www.instagram.com/tanitinyart/).

`package.json` declares MIT for the code, but the repository does not currently include a standalone license file. The illustrations are excluded from that license.

**Illustrations: all rights reserved by the artist.** This repository grants no permission to copy, modify, redistribute, or otherwise use the illustrations, commercially or non-commercially. Any such use requires prior permission from [@tanitinyart](https://www.instagram.com/tanitinyart/), except where permitted by applicable law.
