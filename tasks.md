# Project tasks

- [x] Initialized an empty Turborepo.
- [x] Deleted the docs app.
- [x] Added `http-server` and `ws-server`.
- [x] Added a `package.json` in both apps.
- [x] Added a `tsconfig.json` in both apps and imported `@repo/typescript-config/base.json`.
- [x] Added `@repo/typescript-config` as a dependency in both `ws-server` and `http-server`.
- [x] Added `build`, `dev`, and `start` scripts to both projects.
- [x] Updated the Turbo config in both projects (optional).
- [x] Initialized an HTTP server and a WebSocket server.
- [x] Write the signup, signin, and create-room endpoints.
- [x] Write middleware to decode the token and protect the create-room endpoint.
- [x] Decode the token in the WebSocket server as well. For now, send the token to the WebSocket server as a query parameter.
- [x] Initialize a new `db` package and write the project schema there.
- [x] Import the `db` package in the HTTP layer and start storing data in the database.
- [x] Write the `common` package and move the types there. Import the types in both the HTTP and WebSocket servers.
- [x] Define the schema in schema.prisma.
- [x] Complete the HTTP backend routes.
- [x] Write the WS layer room management, broadcast messages.
- [x] HTTP route to get last 50 chats.
- [x] Drawing Rect logic.
- [x] Canvas.
- [x] Connect to the WebSocket server.
- [x] Add circle/line/pointer.

- [x] Wire `AuthPage.tsx` to `/signup` and `/signin` (matching `username`, `email`, `password`, `name` schemas) and store JWT in `localStorage`.
- [x] Replace the hardcoded JWT in `RoomCanvas.tsx` with the logged-in user's token and redirect to `/signin` when missing.
- [ ] Add room dashboard (list/create/join rooms) and `GET /rooms` endpoint; fix landing page `"Start Drawing Free"` link (`/canvas` currently 404s).
- [ ] Implement freehand `pencil` tool in `draw/Game.ts` using `points: { x: number; y: number }[]` (with live `mousemove` preview).
- [ ] Add line, arrow, text, and eraser/delete/move/clear tools with shape IDs and backend delete/update sync.
- [ ] Remove/replace the `take: 50` limit on `GET /chats/:roomId` so older shapes do not disappear on refresh (consider pagination or a dedicated `Shape` table).
- [ ] Add `ws.onclose` / `ws.onerror` handling and user-facing connection error states in `RoomCanvas.tsx`.

- [ ] Skip echoing WebSocket broadcasts back to the sender (`user.ws !== ws`) and check `user.ws.readyState === WebSocket.OPEN` in `ws-backend/src/index.ts`.
- [ ] Remove disconnected sockets from `users[]` on `ws.on("close")` and call `ws.close()` when `url`/`token` is missing in `ws-backend/src/index.ts`.
- [ ] Verify room existence/authorization on `join_room` and `chat` in `ws-backend/src/index.ts`.
- [ ] Merge loaded shapes with in-flight local/WS shapes in `Game.init()` instead of overwriting `this.existingShapes`.
- [ ] Validate incoming shapes (`shape?.type`) in `Game.ts` and wrap `JSON.parse` in `try/catch` in `draw/http.ts`.
- [ ] Replace `window.innerWidth` / `window.innerHeight` during render in `Canvas.tsx` with a resize effect (and HiDPI `devicePixelRatio` scaling).
- [ ] Subtract `canvas.getBoundingClientRect()` from mouse coordinates in `draw/Game.ts`.
- [ ] Remove `"default"` fallback for `JWT_SECRET` in `packages/backend-common/src/index.ts` (fail fast when unset).
- [ ] Protect `GET /chats/:roomId` and `GET /room/:slug` with auth middleware and strip optional `"Bearer "` prefix in `tokenDecoder.ts`.
- [ ] Fix HTTP error responses in `http-backend/src/index.ts`: proper `400`/`409`/`500` codes on `POST /room` and `POST /signup`, stop leaking raw `error.message`, and add `try/catch` in `POST /signin`.
- [ ] Fix `apps/web` bugs: handle missing rooms (`null`) in `app/room/[slug]/page.tsx`, guard `response.json()` in `app/api/signin/route.ts`, and clean up `socket.onmessage` in `ChatRoomClient.tsx`.
- [ ] Review `allowBuilds: false` for `bcrypt`, `prisma`, and `@prisma/engines` in `pnpm-workspace.yaml` so fresh installs work.

- [ ] Add pan & zoom (world-to-screen transform), undo/redo stack, color & stroke-width picker, and live remote cursors.
- [ ] Convert `IconButton.tsx` from `<div onClick>` to `<button type="button">` with `aria-label`/`aria-pressed` and add keyboard shortcuts (`R`, `C`, `P`, `Ctrl+Z`).
- [ ] Add `createdAt` to `Chat` and separate canvas shapes from plain chat messages in `schema.prisma`.
- [ ] Delete unused legacy `draw/index.ts` (clears the 2 `@ts-ignore` ESLint errors) and share a single `Shape` type in `@repo/common`.
- [ ] Clean up unused imports/state and dead `<DialogTrigger />` in `apps/excalidraw_fe/app/page.tsx` and unused imports in `RoomCanvas.tsx`.
- [ ] Clean up repo bloat: remove unused `zod` from `@repo/backend-common`, duplicate Prisma/`pg`/`dotenv` deps from root `package.json`, stray `apps/excalidraw_fe/package-lock.json`, and unused Google Fonts in `apps/excalidraw_fe/app/layout.tsx`.
- [ ] Rename `apps/excalidraw_fe/compoennets/` to `components/` and add a root `"dev:fe"` script in `package.json`.

- [ ] Add basic integration/smoke tests for `/signup`, `/signin`, `/room`, `GET /chats/:roomId`, and WebSocket `join_room`/`leave_room`/`chat`.


