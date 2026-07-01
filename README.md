# Taro Template (React + TypeScript + Webpack5)

> Template minimalista y funcional para crear aplicaciones multiplataforma con
> [Taro 4.2.0](https://docs.taro.zone/) + React 18 + TypeScript + Webpack 5.
> Soporta mini-programa **Alipay** y **H5** out-of-the-box, con ESLint,
> Prettier, fast-refresh y un parche crítico incluido para resolver un bug
> conocido del compilador interno de Alipay.
>
> _A minimal, production-ready starter for Taro 4.2.0 + React 18 + TypeScript +
> Webpack 5, supporting the Alipay mini-program and H5, with ESLint, Prettier,
> fast-refresh, and a critical patch for a known Alipay appx worker bug._

[![Taro](https://img.shields.io/badge/Taro-4.2.0-blue.svg)](https://docs.taro.zone/)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6.svg)](https://www.typescriptlang.org/)
[![Webpack](https://img.shields.io/badge/Webpack-5-1c78c0.svg)](https://webpack.js.org/)
[![ESLint](https://img.shields.io/badge/ESLint-9-4b32c3.svg)](https://eslint.org/)
[![Prettier](https://img.shields.io/badge/Prettier-3-f7b93e.svg)](https://prettier.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

- [🇪🇸 Español](#español)
  - [Características](#características)
  - [Requisitos](#requisitos)
  - [Inicio rápido](#inicio-rápido)
  - [Scripts](#scripts)
  - [Estructura del proyecto](#estructura-del-proyecto)
  - [Páginas y navegación](#páginas-y-navegación)
  - [Detalles de implementación](#detalles-de-implementación)
  - [Troubleshooting](#troubleshooting)
  - [Contribuciones](#contribuciones)
  - [Licencia](#licencia)
- [🇬🇧 English](#english)
  - [Features](#features)
  - [Requirements](#requirements)
  - [Quick start](#quick-start)
  - [Scripts](#scripts-1)
  - [Project structure](#project-structure)
  - [Pages and navigation](#pages-and-navigation)
  - [Implementation details](#implementation-details)
  - [Troubleshooting](#troubleshooting-1)
  - [Contributing](#contributing)
  - [License](#license-1)

---

## 🇪🇸 Español

### Características

- ✅ **Taro 4.2.0** con React 18 y TypeScript
- ✅ **Webpack 5** (a través de `@tarojs/webpack5-runner`)
- ✅ **Soporte multi-plataforma**: mini-programa Alipay y H5
- ✅ **Fast Refresh** (HMR para React) en el dev server de H5
- ✅ **Code splitting** automático por página en builds de H5
- ✅ **ESLint 9** (flat config) con `eslint-plugin-perfectionist` y
  `eslint-plugin-react-hooks`
- ✅ **Prettier 3** con configuración consistente
- ✅ **Parche crítico** para resolver el bug
  [`NervJS/taro#12005`](https://github.com/NervJS/taro/issues/12005) (el
  compilador interno de Alipay rompe la sintaxis `class … extends Map` en el
  runtime de Taro)
- ✅ **`patch-package`** para que el parche se re-aplique automáticamente
  después de cada `npm install`
- ✅ **Alias `@/*`** configurado en `config/index.ts` y `tsconfig.json`
- ✅ **Custom hook `useDecodedRouter`** para normalizar el comportamiento de
  query params URL-encoded entre H5 y mini-programas
- ✅ **VS Code** con Prettier on-save y ESLint fix on-save (`.vscode/settings.json`)

### Requisitos

- **Node.js** ≥ 18 (probado con 20.x y 22.x)
- **npm** ≥ 9 (o `pnpm`/`yarn` equivalentes)
- **Alipay Mini Program Studio** (solo si vas a usar Alipay):
  [descarga](https://opendocs.alipay.com/mini/ide/download)

### Inicio rápido

```bash
# 1. Clona el repositorio
git clone https://github.com/tu-usuario/taro-template.git
cd taro-template

# 2. Instala dependencias (esto también aplica el parche vía postinstall)
npm install

# 3. Compila para H5 y abre el dev server (HMR habilitado)
npm run dev:h5
# → Abre http://localhost:10086

# O compila para Alipay
npm run build:alipay
# → Importa la carpeta dist/ en Alipay Mini Program Studio
```

> **Tip**: `npm install` ejecuta automáticamente `patch-package` (definido en
> el script `postinstall`), por lo que el parche a `@tarojs/runtime` se aplica
> sin pasos extra. Si lo eliminas accidentalmente, ejecuta `npx patch-package`.

### Scripts

| Script                 | Qué hace                                                       |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev:alipay`   | Compila Alipay en modo watch (para Alipay Mini Program Studio) |
| `npm run build:alipay` | Build de producción para Alipay                                |
| `npm run dev:h5`       | Compila H5 en modo watch + dev server con fast-refresh         |
| `npm run preview:h5`   | Sirve el `dist/` ya compilado (sin watch, sin HMR)             |
| `npm run build:h5`     | Build de producción para H5                                    |
| `npm run lint`         | Ejecuta ESLint sobre todo el proyecto                          |
| `npm run lint:fix`     | Ejecuta ESLint y aplica correcciones automáticas               |
| `npm run format`       | Formatea el código con Prettier                                |
| `npm run format:check` | Verifica el formato sin modificar archivos                     |

### Estructura del proyecto

```
taro-template/
├── babel.config.js              # Preset de Taro con targets { ios: '10', android: '5' }
├── eslint.config.mjs            # Flat config: perfectionist + react-hooks
├── .prettierrc.json             # semi: false, singleQuote: true, useTabs: true
├── .prettierignore              # Ignora package-lock.json, dist, node_modules
├── .browserslistrc              # Targets: ios >= 10, android >= 5
├── .gitignore                   # Ignora dist, node_modules, .swc, etc.
├── tsconfig.json                # baseUrl: '.', paths: { '@/*': ['./src/*'] }
├── package.json                 # postinstall: patch-package
├── README.md                    # ← este archivo
├── LICENSE                      # MIT
├── .vscode/
│   └── settings.json            # Prettier + ESLint on-save
├── patches/
│   └── @tarojs+runtime+4.2.0.patch   # Parche para issue #12005
├── project.alipay.json          # AppID de Alipay (cámbialo al real)
├── config/
│   ├── index.ts                 # defineConfig<"webpack5">: alias, prebundle off, devServer
│   ├── dev.ts                   # Config para desarrollo
│   └── prod.ts                  # Config para producción
├── src/
│   ├── app.config.ts            # Páginas registradas: index + about
│   ├── app.tsx                  # useLaunch + render de children
│   ├── app.css                  # Estilos globales
│   ├── index.html               # HTML base para H5 (con viewport, <div id="app">)
│   ├── hooks/
│   │   └── useDecodedRouter.ts  # ⭐ Hook que decodifica URL-params (H5 vs mini-programa)
│   ├── pages/
│   │   ├── index/
│   │   │   ├── index.config.ts  # definePageConfig: title, etc.
│   │   │   ├── index.css
│   │   │   └── index.tsx        # Página de inicio con botón "Ir a About"
│   │   └── about/
│   │       ├── index.config.ts
│   │       ├── index.css
│   │       └── index.tsx        # Página About con useDecodedRouter + navigateBack + redirectTo
│   └── …
└── types/
    └── global.d.ts              # Tipos globales: TARO_ENV, NODE_ENV, *.png, etc.
```

### Páginas y navegación

El template incluye dos páginas de ejemplo para demostrar el routing:

| Ruta                 | Archivo                     | Propósito                                |
| -------------------- | --------------------------- | ---------------------------------------- |
| `/`                  | `src/pages/index/index.tsx` | Página de inicio con botón de navegación |
| `/pages/about/index` | `src/pages/about/index.tsx` | Página About con params y navegación     |

```text
Index (/)
   │
   │ Taro.navigateTo({ url: '/pages/about/index?name=Andrés&role=engineer' })
   ▼
About (recibe params vía useDecodedRouter)
   │
   ├─ Taro.navigateBack({ delta: 1 })     → vuelve a Index
   └─ Taro.redirectTo({ url: '/pages/index/index' })   → reemplaza y no permite volver
```

> Para más detalles sobre la navegación, consulta la
> [documentación oficial de Taro](https://docs.taro.zone/docs/apis/route/navigateTo).

### Detalles de implementación

#### 1. ⚠️ Parche crítico para el bug `class EventSource extends Map`

**El problema**: Taro 4.2.0 define `class EventSource extends Map` en su
runtime, pero el compilador interno de Alipay (appx worker) rompe esta sintaxis
durante su paso de babel interno, produciendo:

```
[APPX] TypeError: Constructor Map requires 'new'
  at t.Map (<anonymous>)
  at new t (event-source.ts:8:1)
  at ./node_modules/@tarojs/runtime/dist/dom/event-source.js
```

Esto causa que el bootstrap de la mini-programa falle, y como consecuencia el
hook `onLoad` de las páginas no se ejecute.

**La solución** (incluida en este template): un parche con `patch-package` que
reemplaza la herencia `extends Map` por **composición sobre un `Map` privado**.
La API pública (`get`, `set`, `has`, `delete`, etc.) se mantiene idéntica, así
que el resto del runtime sigue funcionando sin cambios.

Para verificar que el parche está aplicado:

```bash
head -3 node_modules/@tarojs/runtime/dist/dom/event-source.js
# Debe decir "Patched for Taro v4.2.0 + Alipay appx compatibility."
```

#### 2. Targets de Babel forzados a `ios: '10'`

Por defecto, el `.browserslistrc` apunta a "defaults" (browsers modernos), así
que `@babel/preset-env` deja sintaxis moderna como `??`, `?.`, `async/await`
**literal** en el bundle. El appx worker de Alipay no las parsea y revienta
con `Unexpected token`. El template fuerza `targets: { ios: '10', android: '5' }`
en `babel.config.js` para que esas features se transformen a ES5.

#### 3. Pre-bundle de Taro deshabilitado

El pre-bundle de Taro 4.2.0 (`@tarojs/webpack5-prebundle`) es incompatible con
versiones recientes de `webpack-virtual-modules` y produce:

```
finalInputFileSystem._writeVirtualFile is not a function
```

El template lo deshabilita con `compiler: { type: 'webpack5', prebundle: { enable: false } }`
en `config/index.ts`. Esto agrega ~5-10s al primer build, pero los siguientes
son rápidos gracias a la cache de webpack.

#### 4. Hook `useDecodedRouter` para query params

**El problema**: Taro en **H5** entrega los query params literales
(`useRouter().params.name === 'Andr%C3%A9s'`), mientras que en
**mini-programas** la capa nativa los entrega ya decodificados
(`params.name === 'Andrés'`). Confirmé leyendo el código de `taro-h5`.

**La solución**: usa el hook `useDecodedRouter` (en `src/hooks/`) en vez de
`useRouter` directo. Internamente decodifica cada valor con
`decodeURIComponent`.

```tsx
import { useDecodedRouter } from '@/hooks/useDecodedRouter'

function About() {
	const { params } = useDecodedRouter<{ name: string; role: string }>()
	return <Text>{params.name}</Text> // siempre decodificado
}
```

#### 5. Alias `@/*` configurado en Taro + TS

Taro 4 con webpack5 **no** lee automáticamente los `paths` de `tsconfig.json`.
Tienes que declarar el alias explícitamente en `config/index.ts`:

```ts
import path from 'node:path'
// ...
alias: {
  '@': path.resolve(__dirname, '..', 'src'),
},
```

El `tsconfig.json` también debe tener `paths: { "@/*": ["./src/*"] }` para que
TypeScript y VS Code entiendan el alias.

### Troubleshooting

| Error                                                               | Causa                                      | Solución                                                                               |
| ------------------------------------------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------- |
| `Cannot find module '@tarojs/plugin-platform-h5'`                   | Falta el plugin de H5                      | `npm install @tarojs/plugin-platform-h5@4.2.0 --save-dev`                              |
| `Cannot find module '@pmmmwh/react-refresh-webpack-plugin'`         | Falta el peer dep para fast-refresh        | `npm install @pmmmwh/react-refresh-webpack-plugin react-refresh --save-dev`            |
| `TypeError: Cannot read properties of undefined (reading 'charAt')` | `babel.config.js` sin opciones correctas   | Debe ser `presets: [['taro', { framework: 'react', ts: true, compiler: 'webpack5' }]]` |
| `[APPX] TypeError: Constructor Map requires 'new'`                  | El parche no se aplicó                     | Ejecuta `npx patch-package` o `rm -rf node_modules && npm install`                     |
| `Cannot read properties of null (reading 'unmount')`                | Casi siempre derivado del error anterior   | Resolver el bug del Map lo arregla                                                     |
| `[Parse]: ...index.js: Unexpected token` en `??`, `?.`              | El appx worker no soporta sintaxis moderna | Verifica que `babel.config.js` tenga `targets: { ios: '10' }`                          |
| `finalInputFileSystem._writeVirtualFile is not a function`          | Bug del pre-bundle de Taro 4.2             | Verifica que `compiler.prebundle.enable: false` en `config/index.ts`                   |
| El dev server dice "Preview port 10086 ocupado, saltó a 10088"      | Otro proceso usa el puerto                 | `netstat -ano \| findstr :10086` y mátalo, o cambia el puerto en `h5.devServer.port`   |
| Warning "asset size limit" en build de H5                           | Bundle > 244 KiB                           | Solo es informativo. Usa code-splitting o `dynamic imports`                            |

### Contribuciones

¡Las contribuciones son bienvenidas! Por favor:

1. Haz fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/mi-feature`)
3. Asegúrate de que `npm run lint`, `npm run format:check` y `npm run build:h5` pasen
4. Haz commit de tus cambios (`git commit -m 'feat: add nueva funcionalidad'`)
5. Push a la rama (`git push origin feature/mi-feature`)
6. Abre un Pull Request

### Licencia

[MIT](./LICENSE) © 2026

---

## 🇬🇧 English

### Features

- ✅ **Taro 4.2.0** with React 18 and TypeScript
- ✅ **Webpack 5** (via `@tarojs/webpack5-runner`)
- ✅ **Multi-platform support**: Alipay mini-program and H5
- ✅ **Fast Refresh** (HMR for React) on the H5 dev server
- ✅ **Automatic code splitting** per page in H5 builds
- ✅ **ESLint 9** (flat config) with `eslint-plugin-perfectionist` and
  `eslint-plugin-react-hooks`
- ✅ **Prettier 3** with consistent configuration
- ✅ **Critical patch** to fix
  [`NervJS/taro#12005`](https://github.com/NervJS/taro/issues/12005) (the
  Alipay appx worker breaks the `class … extends Map` syntax in Taro's runtime)
- ✅ **`patch-package`** so the patch is re-applied automatically after every
  `npm install`
- ✅ **`@/*` alias** configured in both `config/index.ts` and `tsconfig.json`
- ✅ **`useDecodedRouter` custom hook** to normalize the URL-encoded query
  params behavior between H5 and mini-programs
- ✅ **VS Code** with Prettier on-save and ESLint fix on-save (`.vscode/settings.json`)

### Requirements

- **Node.js** ≥ 18 (tested with 20.x and 22.x)
- **npm** ≥ 9 (or equivalent `pnpm`/`yarn`)
- **Alipay Mini Program Studio** (only if targeting Alipay):
  [download](https://opendocs.alipay.com/mini/ide/download)

### Quick start

```bash
# 1. Clone the repository
git clone https://github.com/your-username/taro-template.git
cd taro-template

# 2. Install dependencies (this also applies the patch via postinstall)
npm install

# 3. Build for H5 and open the dev server (HMR enabled)
npm run dev:h5
# → Open http://localhost:10086

# Or build for Alipay
npm run build:alipay
# → Import the dist/ folder in Alipay Mini Program Studio
```

> **Tip**: `npm install` automatically runs `patch-package` (defined in the
> `postinstall` script), so the patch to `@tarojs/runtime` is applied without
> extra steps. If you accidentally delete it, just run `npx patch-package`.

### Scripts

| Script                 | What it does                                                |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev:alipay`   | Build Alipay in watch mode (for Alipay Mini Program Studio) |
| `npm run build:alipay` | Production build for Alipay                                 |
| `npm run dev:h5`       | Build H5 in watch mode + dev server with fast-refresh       |
| `npm run preview:h5`   | Serve the already-built `dist/` (no watch, no HMR)          |
| `npm run build:h5`     | Production build for H5                                     |
| `npm run lint`         | Run ESLint over the whole project                           |
| `npm run lint:fix`     | Run ESLint and apply automatic fixes                        |
| `npm run format`       | Format code with Prettier                                   |
| `npm run format:check` | Verify formatting without modifying files                   |

### Project structure

```
taro-template/
├── babel.config.js              # Taro preset with targets { ios: '10', android: '5' }
├── eslint.config.mjs            # Flat config: perfectionist + react-hooks
├── .prettierrc.json             # semi: false, singleQuote: true, useTabs: true
├── .prettierignore              # Ignores package-lock.json, dist, node_modules
├── .browserslistrc              # Targets: ios >= 10, android >= 5
├── .gitignore                   # Ignores dist, node_modules, .swc, etc.
├── tsconfig.json                # baseUrl: '.', paths: { '@/*': ['./src/*'] }
├── package.json                 # postinstall: patch-package
├── README.md                    # ← this file
├── LICENSE                      # MIT
├── .vscode/
│   └── settings.json            # Prettier + ESLint on-save
├── patches/
│   └── @tarojs+runtime+4.2.0.patch   # Patch for issue #12005
├── project.alipay.json          # Alipay AppID (change it to yours)
├── config/
│   ├── index.ts                 # defineConfig<"webpack5">: alias, prebundle off, devServer
│   ├── dev.ts                   # Dev config
│   └── prod.ts                  # Prod config
├── src/
│   ├── app.config.ts            # Registered pages: index + about
│   ├── app.tsx                  # useLaunch + render children
│   ├── app.css                  # Global styles
│   ├── index.html               # H5 base HTML (with viewport, <div id="app">)
│   ├── hooks/
│   │   └── useDecodedRouter.ts  # ⭐ Hook that decodes URL-params (H5 vs mini-program)
│   ├── pages/
│   │   ├── index/
│   │   │   ├── index.config.ts  # definePageConfig: title, etc.
│   │   │   ├── index.css
│   │   │   └── index.tsx        # Home page with "Go to About" button
│   │   └── about/
│   │       ├── index.config.ts
│   │       ├── index.css
│   │       └── index.tsx        # About page with useDecodedRouter + navigateBack + redirectTo
│   └── …
└── types/
    └── global.d.ts              # Global types: TARO_ENV, NODE_ENV, *.png, etc.
```

### Pages and navigation

The template includes two example pages to demonstrate routing:

| Path                 | File                        | Purpose                               |
| -------------------- | --------------------------- | ------------------------------------- |
| `/`                  | `src/pages/index/index.tsx` | Home page with a navigation button    |
| `/pages/about/index` | `src/pages/about/index.tsx` | About page with params and navigation |

```text
Index (/)
   │
   │ Taro.navigateTo({ url: '/pages/about/index?name=Andrés&role=engineer' })
   ▼
About (receives params via useDecodedRouter)
   │
   ├─ Taro.navigateBack({ delta: 1 })     → goes back to Index
   └─ Taro.redirectTo({ url: '/pages/index/index' })   → replaces and no back allowed
```

> For more details on navigation, see the
> [official Taro docs](https://docs.taro.zone/en/docs/apis/route/navigateTo).

### Implementation details

#### 1. ⚠️ Critical patch for the `class EventSource extends Map` bug

**The problem**: Taro 4.2.0 defines `class EventSource extends Map` in its
runtime, but the Alipay appx worker breaks this syntax during its internal
babel pass, producing:

```
[APPX] TypeError: Constructor Map requires 'new'
  at t.Map (<anonymous>)
  at new t (event-source.ts:8:1)
  at ./node_modules/@tarojs/runtime/dist/dom/event-source.js
```

This causes the mini-program bootstrap to fail, and as a consequence, the
pages' `onLoad` hooks don't run.

**The solution** (included in this template): a `patch-package` patch that
replaces the `extends Map` inheritance with **composition over a private
`Map`**. The public API (`get`, `set`, `has`, `delete`, etc.) stays identical,
so the rest of the runtime keeps working unchanged.

To verify the patch is applied:

```bash
head -3 node_modules/@tarojs/runtime/dist/dom/event-source.js
# Should say "Patched for Taro v4.2.0 + Alipay appx compatibility."
```

#### 2. Babel targets forced to `ios: '10'`

By default, the `.browserslistrc` points to "defaults" (modern browsers), so
`@babel/preset-env` leaves modern syntax like `??`, `?.`, `async/await`
**literal** in the bundle. The Alipay appx worker can't parse them and breaks
with `Unexpected token`. The template forces
`targets: { ios: '10', android: '5' }` in `babel.config.js` so those features
are transformed to ES5.

#### 3. Taro pre-bundle disabled

Taro 4.2.0's pre-bundle (`@tarojs/webpack5-prebundle`) is incompatible with
recent versions of `webpack-virtual-modules` and produces:

```
finalInputFileSystem._writeVirtualFile is not a function
```

The template disables it with
`compiler: { type: 'webpack5', prebundle: { enable: false } }` in
`config/index.ts`. This adds ~5-10s to the first build, but subsequent builds
are fast thanks to webpack cache.

#### 4. `useDecodedRouter` hook for query params

**The problem**: Taro in **H5** returns the query params as-is
(`useRouter().params.name === 'Andr%C3%A9s'`), while in **mini-programs** the
native layer returns them already decoded
(`params.name === 'Andrés'`). Confirmed by reading the `taro-h5` source code.

**The solution**: use the `useDecodedRouter` hook (in `src/hooks/`) instead of
`useRouter` directly. It decodes each value with `decodeURIComponent`
internally.

```tsx
import { useDecodedRouter } from '@/hooks/useDecodedRouter'

function About() {
	const { params } = useDecodedRouter<{ name: string; role: string }>()
	return <Text>{params.name}</Text> // always decoded
}
```

#### 5. `@/*` alias configured in Taro + TS

Taro 4 with webpack5 **does not** read `paths` from `tsconfig.json`
automatically. You must declare the alias explicitly in `config/index.ts`:

```ts
import path from 'node:path'
// ...
alias: {
  '@': path.resolve(__dirname, '..', 'src'),
},
```

The `tsconfig.json` must also have `paths: { "@/*": ["./src/*"] }` for
TypeScript and VS Code to understand the alias.

### Troubleshooting

| Error                                                               | Cause                                         | Fix                                                                                     |
| ------------------------------------------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------- |
| `Cannot find module '@tarojs/plugin-platform-h5'`                   | Missing H5 plugin                             | `npm install @tarojs/plugin-platform-h5@4.2.0 --save-dev`                               |
| `Cannot find module '@pmmmwh/react-refresh-webpack-plugin'`         | Missing fast-refresh peer dep                 | `npm install @pmmmwh/react-refresh-webpack-plugin react-refresh --save-dev`             |
| `TypeError: Cannot read properties of undefined (reading 'charAt')` | `babel.config.js` missing correct options     | Must be `presets: [['taro', { framework: 'react', ts: true, compiler: 'webpack5' }]]`   |
| `[APPX] TypeError: Constructor Map requires 'new'`                  | Patch not applied                             | Run `npx patch-package` or `rm -rf node_modules && npm install`                         |
| `Cannot read properties of null (reading 'unmount')`                | Almost always derived from the previous error | Fixing the Map bug fixes this                                                           |
| `[Parse]: ...index.js: Unexpected token` on `??`, `?.`              | appx worker doesn't support modern syntax     | Verify `babel.config.js` has `targets: { ios: '10' }`                                   |
| `finalInputFileSystem._writeVirtualFile is not a function`          | Taro 4.2 pre-bundle bug                       | Verify `compiler.prebundle.enable: false` in `config/index.ts`                          |
| H5 dev server says "Preview port 10086 occupied, jumping to 10088"  | Another process uses the port                 | `netstat -ano \| findstr :10086` and kill it, or change the port in `h5.devServer.port` |
| "asset size limit" warning on H5 build                              | Bundle > 244 KiB                              | Just informational. Use code-splitting or `dynamic imports`                             |

### Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Make sure `npm run lint`, `npm run format:check` and `npm run build:h5` pass
4. Commit your changes (`git commit -m 'feat: add new feature'`)
5. Push to the branch (`git push origin feature/my-feature`)
6. Open a Pull Request

### License

[MIT](./LICENSE) © 2026
