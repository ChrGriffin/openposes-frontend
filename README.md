# openposes

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

Requires Node 26 or newer (`nvm use` picks it up from `.nvmrc`).

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Deploying to Cloudflare Pages

In the Cloudflare dashboard, create a Pages project connected to this repository with these settings:

| Setting                | Value           |
| ---------------------- | --------------- |
| Production branch      | `master`        |
| Framework preset       | Vue             |
| Build command          | `npm run build` |
| Build output directory | `dist`          |

No environment variables are needed: Pages reads the Node version from `.nvmrc`. It also serves `index.html` for unknown paths, so don't add a top-level `404.html`, which would turn that off.
