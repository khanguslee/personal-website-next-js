module.exports = {
  '*.{ts,tsx}': () => 'yarn tsc --noEmit',
  '*.{js,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],
};
