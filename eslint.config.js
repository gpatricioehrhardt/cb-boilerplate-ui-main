const tsParser = require('@typescript-eslint/parser');

module.exports = [
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser: tsParser,
    },
    plugins: {
      '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
      'prettier': require('eslint-plugin-prettier'),
    },
    rules: {
      "prettier/prettier": [
        "error",
        {
          "printWidth": 120,
          "tabWidth": 2,
          "singleQuote": false,
          "trailingComma": "all",
          "arrowParens": "always",
          "semi": true,
          "endOfLine": "auto"
        }
      ],
      '@typescript-eslint/no-explicit-any': ['warn'],
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/no-unknown-property': 'off',
      'react/jsx-no-undef': 'off',
      'react/jsx-no-useless-fragment': 'off',
      'react/jsx-uses-react': 'off',
      'react/jsx-uses-vars': 'off',

    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
];
