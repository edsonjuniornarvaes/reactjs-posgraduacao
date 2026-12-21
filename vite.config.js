import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { transformSync } from 'esbuild';

// Os arquivos originais do CRA usam JSX em .js; o Vite atual só trata
// JSX em .jsx por padrão, então transformamos src/**/*.js antes.
const jsxInJs = {
  name: 'jsx-in-js',
  enforce: 'pre',
  transform(code, id) {
    if (!/\/src\/.*\.js$/.test(id)) return null;
    const result = transformSync(code, { loader: 'jsx', jsx: 'automatic' });
    return { code: result.code, map: null };
  },
};

export default defineConfig({ plugins: [jsxInJs, react()] });
