import js from '@eslint/js';
import globals from 'globals';

// .astro / .ts 由 astro check 做类型检查；ESLint 只负责脚本与测试
export default [
  { ignores: ['dist/', '.astro/', 'node_modules/', 'src/'] },
  js.configs.recommended,
  { files: ['**/*.{js,mjs}'], languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: globals.node } },
];