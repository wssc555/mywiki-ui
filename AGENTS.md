# AGENTS.md

## Commands
- Install with `npm install`; this repo commits `package-lock.json` and has no pnpm/yarn lockfile.
- Dev server: `npm run dev` (`vite --mode development --port 8080`).
- Production build: `npm run build`; development-mode build: `npm run build:dev`.
- Type check: `npm run type-check` (`vue-tsc --noEmit`). There are no lint or test scripts in `package.json`.
- Preview a built app with `npm run preview` on port 8080.

## App Shape
- This is a Vue 3 + Vite + TypeScript SPA using Ant Design Vue, Vue Router 4, Vuex 4, axios, and `wangeditor`.
- Entrypoint is `src/main.ts`; root layout is `src/App.vue`; routes live in `src/router/index.ts`.
- `@/*` resolves to `src/*` via both `vite.config.ts` and `tsconfig.json`; prefer this alias for existing-style imports.
- Admin routes under `/admin/*` are guarded by `meta.loginRequire`; the guard treats an empty Vuex `store.state.user` as logged out.

## Runtime Wiring
- Axios `baseURL` is set globally in `src/main.ts` from `import.meta.env.VITE_APP_SERVER`; component calls normally use paths like `/doc/all/...`, not `/api/...`.
- Vite still defines a `/api` dev proxy to `VITE_APP_SERVER`, but current axios usage bypasses it unless a caller explicitly uses `/api`.
- Environment files are mode-specific: `.env.development` points HTTP/WS to `127.0.0.1:8880`; `.env.production` points to `wiki-server.courseimooc.com`.
- WebSocket notifications are opened in `src/components/the-footer.vue` at `VITE_APP_WS_SERVER + '/ws/' + Tool.uuid(10)`.

## Non-Module Globals
- `index.html` loads `/public/js/echarts_5.0.2.min.js`, `/public/js/md5.js`, and `/public/js/session-storage.js` as global scripts before `src/main.ts`.
- Existing code declares those globals manually: `echarts`, `hexMd5`, `KEY`, and `SessionStorage`. Do not replace them with imports unless you migrate all call sites and typings.

## Verification Notes
- For TypeScript/Vue changes, run `npm run type-check` at minimum; add `npm run build` when changing Vite config, env usage, routing, or public globals.
- There is no committed automated test suite, CI workflow, ESLint, or formatter config to rely on; keep edits consistent with nearby `.vue` Composition API patterns and Ant Design Vue component usage.
