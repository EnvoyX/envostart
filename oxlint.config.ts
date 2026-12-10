import { defineConfig } from 'oxlint';

export default defineConfig({
  ignorePatterns: ['node_modules', '**/node_modules/**', 'dist', '**/dist/**', '.output', '.turbo'],
  categories: {
    correctness: 'warn',
  },
  rules: {
    'eslint/no-unused-vars': 'warn',
  },
  options: { typeAware: true, typeCheck: true },
});
