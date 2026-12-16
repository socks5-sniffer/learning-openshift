import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextVitals,
  { ignores: ['.venv/', 'playwright-report/', 'test-results/'] },
  {
    rules: {
      'react/no-unescaped-entities': 'off',
      'react/jsx-no-comment-textnodes': 'off',
    },
  },
  {
    files: [
      'components/ModuleRibbon.tsx',
      'components/ProgressContext.tsx',
      'components/ThemeContext.tsx',
      'pages/flashcards.tsx',
      'pages/module-8-1.tsx',
    ],
    rules: { 'react-hooks/set-state-in-effect': 'warn' },
  },
];

export default config;
