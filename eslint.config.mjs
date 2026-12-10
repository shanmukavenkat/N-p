import {dirname} from 'path'
import {fileURLToPath} from 'url'
import {FlatCompat} from '@eslint/eslintrc'
import prettier from 'eslint-plugin-prettier'
import jsxA11y from 'eslint-plugin-jsx-a11y'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

const eslintConfig = [
  ...compat.extends('next/core-web-vitals'),
  {
    files: ['**/*.{js,jsx}'],
    plugins: {
      prettier,
      'jsx-a11y': jsxA11y,
    },
    rules: {
      'prettier/prettier': 'error',
      'jsx-a11y/label-has-associated-control': [
        2,
        {
          labelAttributes: ['htmlFor'],
        },
      ],
      'jsx-a11y/click-events-have-key-events': 'off',
      'jsx-a11y/no-noninteractive-element-interactions': [
        'off',
        {
          handlers: ['onClick'],
        },
      ],
      'no-unused-vars': 'warn',
      'jsx-a11y/alt-text': 'warn',
      'operator-assignment': ['warn', 'always'],
      radix: 'off',
      'no-shadow': 'off',
    },
  },
]

export default eslintConfig
