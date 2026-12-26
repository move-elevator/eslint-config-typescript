import js from '@eslint/js'
import perfectionist from 'eslint-plugin-perfectionist'
import preferArrowFunctions from 'eslint-plugin-prefer-arrow-functions'
import globals from 'globals'
import ts from 'typescript-eslint'

export default ts.config(
  {
    extends: [
      js.configs.recommended,
      ts.configs.recommended,
      perfectionist.configs["recommended-alphabetical"]
    ],
    files: ['*.{js,mjs,ts}', '**/*.{js,mjs,ts}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      'prefer-arrow-functions': preferArrowFunctions
    },
    rules: {
      complexity: ['error', 15],
      'max-depth': ['error', 4],
      'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
      'no-undef': 'error',
      'prefer-arrow-functions/prefer-arrow-functions': 'error',
      quotes: ['error', 'single'],
      semi: ['error', 'never'],
    }
  },
  {
    extends: [ts.configs.strictTypeChecked],
    files: ['*.ts', '**/*.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
    rules: {
      '@typescript-eslint/no-confusing-void-expression': ['error', { ignoreArrowShorthand: true }],
      '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'off',
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      'no-undef': 'off',
    }
  },
  {
    files: ['**/*.test.ts', '**/*.spec.ts'],
    rules: { '@typescript-eslint/unbound-method': 'off' }
  }
)
