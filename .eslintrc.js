module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: 'react-native',
            importNames: ['Text'],
            message:
              "Import Text from 'src/components/common/Text' instead — it applies the design typography and disables Android's includeFontPadding.",
          },
        ],
      },
    ],
  },
  overrides: [
    {
      files: ['src/components/common/Text.tsx'],
      rules: { 'no-restricted-imports': 'off' },
    },
    {
      files: ['jest.setup.js', '__mocks__/**', '__tests__/**'],
      env: { jest: true },
    },
  ],
};
