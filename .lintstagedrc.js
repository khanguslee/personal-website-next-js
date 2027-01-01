module.exports = {
  '**/*.(ts|tsx)': () => 'yarn tsc --noEmit',
  '*.{js,jsx,ts,tsx}': ['eslint --fix'],
  '**/*.(ts|tsx|js)': (filenames) => [
    `yarn prettier --write ${filenames.join(' ')}`,
  ],
};
