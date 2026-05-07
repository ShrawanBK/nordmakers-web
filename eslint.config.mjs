import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier";
import perfectionist from 'eslint-plugin-perfectionist'
import unusedImports from 'eslint-plugin-unused-imports'
import { defineConfig, globalIgnores } from "eslint/config";

const configArgs = [
  ...nextVitals,
  ...nextTs,

  eslintConfigPrettier,

  {
    settings: {
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
        },
      },
    },

    plugins: {
      perfectionist,
      'unused-imports': unusedImports,
    },

    rules: {
      /*
       * Unused imports
       */
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',

      'unused-imports/no-unused-imports': 'warn',

      'unused-imports/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
        },
      ],

      /*
       * FSD import sorting
       */
      'perfectionist/sort-imports': [
        'warn',
        {
          type: 'alphabetical',
          order: 'asc',
          newlinesBetween: 1,
          newlinesInside: 0,
          groups: [
            'builtin',
            'external',

            'app',
            'views',
            'widgets',
            'features',
            'entities',
            'shared',

            ['parent', 'sibling', 'index'],

            'type',
          ],

          customGroups: [
            { groupName: 'app', elementNamePattern: '^@/app/*' },
            { groupName: 'views', elementNamePattern: '^@/views/*' },
            { groupName: 'widgets', elementNamePattern: '^@/widgets/*' },
            { groupName: 'features', elementNamePattern: '^@/features/*' },
            { groupName: 'entities', elementNamePattern: '^@/entities/*' },
            { groupName: 'shared', elementNamePattern: '^@/shared/*' },
          ],

          internalPattern: ['^src/.*'],
        },
      ],

      'perfectionist/sort-named-imports': [
        'warn',
        {
          type: 'alphabetical',
          order: 'asc',
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "src/shared/components/shadcn-ui"
  ])
]

const eslintConfig = defineConfig([
  ...configArgs,
]);

export default eslintConfig;
