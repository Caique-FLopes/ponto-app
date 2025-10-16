module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'babel-plugin-transform-typescript-metadata',
    ['@babel/plugin-proposal-decorators', {legacy: true}],
    ['module:react-native-dotenv']],
  env: {
    production: {
      plugins: ['react-native-paper/babel'],
    },
  },
};
