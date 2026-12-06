# Project tasks

## Day 1

## Completed

- [x] Initialized an empty Turborepo.
- [x] Deleted the docs app.
- [x] Added `http-server` and `ws-server`.
- [x] Added a `package.json` in both apps.
- [x] Added a `tsconfig.json` in both apps and imported `@repo/typescript-config/base.json`.
- [x] Added `@repo/typescript-config` as a dependency in both `ws-server` and `http-server`.
- [x] Added `build`, `dev`, and `start` scripts to both projects.
- [x] Updated the Turbo config in both projects (optional).
- [x] Initialized an HTTP server and a WebSocket server.

## Day 2

## Compelted

- [x] Write the signup, signin, and create-room endpoints.
- [x] Write middleware to decode the token and protect the create-room endpoint.
- [ ] Decode the token in the WebSocket server as well. For now, send the token to the WebSocket server as a query parameter.
- [ ] Initialize a new `db` package and write the project schema there.
- [ ] Import the `db` package in the HTTP layer and start storing data in the database.
