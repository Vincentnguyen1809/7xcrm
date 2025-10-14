module.exports = {
  root: true,
  extends: ['next/core-web-vitals', 'prettier'],
  parserOptions: {
    project: './tsconfig.json'
  },
  rules: {
    'react/no-unknown-property': ['error', { ignore: ['fetchpriority'] }]
  }
};
