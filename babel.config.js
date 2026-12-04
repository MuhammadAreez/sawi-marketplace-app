module.exports = {
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  // react-native-worklets/plugin (Reanimated 4) must be listed last.
  plugins: [
    ['module:react-native-dotenv', { moduleName: '@env' }],
    'react-native-worklets/plugin',
  ],
};
