# Arche Store Bot

Discord application for Arche Store. The runtime entry point is `index.js`.

Install the locked dependencies with `npm ci`. Configure the environment for an isolated development instance before using `npm start`.

- `commands/` contains slash commands and context menus.
- `events/` contains Discord event handlers.
- `loaders/` registers commands and events.
- `features/`, `database/`, and `lib/` contain feature logic, persistence, and shared utilities.
