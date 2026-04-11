# Middleware-Vite+SSR+MPA+Express+Plain+TSX 

Server-side-rendering multi-page-application frontend vanilla TypeScript based on Vite (as middleware) with support of TSX and Express.js server

## Scaffolding Steps

1. Vite build tool is installed (commit: `Vite build tool is installed.`).
2. Initial VSCode related files (`extensions.json` and `settings.json`) are added.
3. Git repos is created (commit: `Git repos is created.`).
4. TypeScript is added and Types are injected into `server.ts` (commit: `TS is setup and configured.`).
5. Server build and preview scripts are adjusted  (commit: `Build and preview scripts are fixed.`).
6. Bug with Windows build is fixed (commit: `Windows build bug is fixed.`).
7. Tailwind CSS utility library is added.
8. Landing page is re-arranged and built (commit: `Landing page is created.`).
9. .env feature as well as using default configuration values from a config file are added (commit: `.env and configuration fallback values are added.`).
10. TypeScript configuration is modified to accommodate separate server (launcher) and Vite-based section.
11. Generalised path name and URL are used to refer to the assets, etc.
12. Default configuration is added as fallback (commit: `Default configuration, and generalised path/URL are added.`)
13. JSX and proxy features are added. (commit: `JSX and proxy are added.`). 
14. Vitest support is added (commit: `Vitest support is added.`).
15. Playwright support is added (commit: `Playwright support is added.`).
16. Documentation based on TypeDoc is added (commit: `TypeDoc documentation is added.`).
17. Readme documentation is updated with the instruction to extend the project (commit: `Readme document is updated.`).
18. HTML page root directory is moved to a customised folder (commit: `HTML path is customised.`).
19. Another page with dedicated route is added (commit: `Multiple page added.`).
20. Build configuration is added to the `vite.config.ts` file (commit: `Build configuration is added.`).

## Instruction

1. The library files for the server (launcher) are placed in `launcher/lib`, and can be imported using relative-path imports.
2. All the server routes are defined in the `launcher/main.ts` file.
3. The web (Vite server) codes are all placed in `src` folder with all components placed in `src/components` and library files in `src/lib`.
4. The pages associated to the routes are located in `routes` folder.
5. The scripts at server side and client side corresponding to each page are in `src` folder as `entry-server-*.ts` and `entry-client-*.ts` files, respectively.
