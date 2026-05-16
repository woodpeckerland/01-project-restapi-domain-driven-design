# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

## Install dependencies

```bash
npm install
```

## Frontend Dependencies

| Package             | Version | Description                                     |
| ------------------- | ------- | ----------------------------------------------- |
| @emotion/react      | 11.14.0 | CSS-in-JS library for styling React components  |
| @emotion/styled     | 11.14.1 | Styled-components API for Emotion               |
| @mui/icons-material | 7.3.1   | Material UI icons for React                     |
| @mui/material       | 7.3.1   | Material UI React component library             |
| react               | 19.1.1  | JavaScript library for building user interfaces |
| react-dom           | 19.1.1  | React package for working with the DOM          |

## Frontend Dev Dependencies

| Package                     | Version | Description                                     |
| --------------------------- | ------- | ----------------------------------------------- |
| @eslint/js                  | 9.32.0  | ESLint configuration as a JS module             |
| @types/react                | 19.1.9  | Type definitions for React                      |
| @types/react-dom            | 19.1.7  | Type definitions for React DOM                  |
| @vitejs/plugin-react        | 4.7.0   | Vite plugin for React with fast refresh support |
| eslint                      | 9.32.0  | JavaScript/TypeScript linting tool              |
| eslint-plugin-react-hooks   | 5.2.0   | ESLint rules for React hooks                    |
| eslint-plugin-react-refresh | 0.4.20  | ESLint plugin for React Fast Refresh            |
| globals                     | 16.3.0  | Global variables definitions for ESLint         |
| typescript                  | 5.8.3   | TypeScript compiler                             |
| typescript-eslint           | 8.39.0  | TypeScript-specific linting rules for ESLint    |
| vite                        | 7.0.6   | Next-generation front-end build tool            |

## ER Model

![ER Model](docs/er-diagrams/kleba-ml-er-model-en-v6.png)

<!-- ## Use Case Diagram

![Use Case Diagram](docs/use-case-diagrams/kleba-ml-use-case-en-v1.png)

## Activities Diagram

![Activities Diagram](docs/activities-diagrams/kleba-ml-activities-en-v2.png) -->
