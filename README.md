# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Contact form

The contact form sends each enquiry to the IEMS API (`POST /api/v1/public/leads`), which stores it as a lead for Super Admin and emails the team. There is nothing to configure when building.

The API address is `apiOrigin` in `src/data/siteSettings.ts` (the form and the blog share it). The API only accepts the form from addresses listed in its `PUBLIC_FORM_ORIGINS` setting (`https://iems.app` and `https://www.iems.app`), so the form cannot send from `localhost` unless that address is added on the API used.

## Blog

The blog's articles come from the IEMS API at run time (`GET /api/v1/public/blog/posts` and `/posts/{slug}`); they are written and published in Super Admin → Landing page → Blog. Pictures load from `/api/v1/public/blog/images/{id}` on the API, and YouTube videos play from `youtube-nocookie.com`. The API answers the blog only for the addresses in `PUBLIC_FORM_ORIGINS`, so on `localhost` the blog shows "We couldn’t load the articles" unless that address is added on the API used. A new article shows on the site within a minute (the API lets browsers keep a copy for 60 seconds).

## Public company contact settings

Update `src/data/siteSettings.ts` to change the company name, support email, phone, WhatsApp number/message, or office address. The WhatsApp action opens a pre-filled `wa.me` conversation; the visitor must still choose to send it.

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
