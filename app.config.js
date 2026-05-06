module.exports = {
  name: 'IronCore AI',
  slug: 'ironcore-ai',
  version: '1.0.0',
  orientation: 'portrait',
  userInterfaceStyle: 'dark',
  assetBundlePatterns: ['**/*'],
  splash: {
    resizeMode: 'contain',
    backgroundColor: '#0a0a0a',
  },
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'com.ironcore.ai',
  },
  android: {
    package: 'com.ironcore.ai',
  },
  plugins: [
    ['expo-image-picker', {
      photosPermission: 'IronCore AI needs photo access.',
    }],
  ],
  extra: {
    eas: {
      projectId: '01b4257d-022d-462e-b5ab-39a39bc5157d',
    },
  },
};