module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['react-native-gesture-handler/jestSetup', './jest.setup.js'],
  moduleNameMapper: {
    '\\.css$': '<rootDir>/__mocks__/styleMock.js',
    '\\.svg$': '<rootDir>/__mocks__/svgMock.js',
    // Reanimated runs on its JS backend under Jest; its native initializer calls
    // CSS APIs that backend does not implement.
    '^\\./initializers$':
      '<rootDir>/node_modules/react-native-reanimated/lib/module/initializers.js',
  },
  // NativeWind ships untranspiled source and is pulled in by anything using
  // `className`, so Jest must transform it.
  transformIgnorePatterns: [
    'node_modules/(?!(?:@react-native|@react-native-[^/]+|react-native[^/]*|@react-navigation|nativewind)/)',
  ],
};
