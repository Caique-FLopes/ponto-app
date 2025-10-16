# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

# Setup Project

## Step 1: Create .env file

Create a file name ".env" on project root with the following variable
```sh
#change to development api url
API_URL=https://api.example.org
SUPER_ADMIN_REGISTER=EXAMPLE_REGISTER_KEY
```

## Step 2: Install dependencies

```sh
npm install
```

# Running Project

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
npm start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
npm run android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
npm run ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

# Generate Android aab bundle

## Step 1: Place correctly password of keystore

On [android/gradle.properties](android/gradle.properties) place the corretly password value of keystore

## Step 2: Increment the version
On [android/app/build.gradle](android/app/build.gradle) increment the versionCode and changes versionName on defaultConfig inside of android settings.

## Step 3: Run npm scrip

To generate aab bundle use the follow script on your bash:

```sh
npm run aab:android
```

the aab file will be generated on [android/app/build/outputs/bundle/release](android/app/build/outputs/bundle/release)
