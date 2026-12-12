module.exports = function (api) {
  api.cache(true);
  return {
    presets: [['babel-preset-expo', { jsxImportSource: 'react' }]],
    plugins: [
      ['module-resolver', { alias: { '@': './src' } }],
      // Reanimated 4 (bundlé avec Expo SDK 57) délègue son plugin Babel à react-native-worklets.
      'react-native-worklets/plugin',
    ],
  };
};
