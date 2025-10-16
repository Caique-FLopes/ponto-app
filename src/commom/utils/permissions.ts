import {PermissionsAndroid, Platform} from 'react-native';
import {PERMISSIONS, check, request, RESULTS} from 'react-native-permissions';

export async function requestCameraPermission() {
  try {
    if (Platform.OS === 'ios') {
      await request(PERMISSIONS.IOS.CAMERA);
      return;
    }
    await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
      title: 'Acesso à câmera',
      message: 'Deseja fornecer permissão de acesso à câmera?',
      buttonNegative: 'Não',
      buttonPositive: 'Sim',
    });
  } catch (err) {
    console.warn(err);
  }
}

export async function checkCameraPermission() {
  await requestCameraPermission();
  if (Platform.OS === 'ios') {
    return await check(PERMISSIONS.IOS.CAMERA);
  }
  return await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
}

export async function requestLocationPermission() {
  try {
    if (Platform.OS === 'ios') {
      await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      return;
    }
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Acesso à localização',
        message: 'Deseja fornecer permissão de acesso à localização?',
        buttonNegative: 'Não',
        buttonPositive: 'Sim',
      },
    );
  } catch (err) {
    console.warn(err);
  }
}

export async function checkLocationPermission() {
  await requestLocationPermission();
  if (Platform.OS === 'ios') {
    return await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
  }
  return await PermissionsAndroid.check(
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  );
}

export async function requestDownloadPermission() {
  try {
    if (Platform.OS === 'ios') {
      await request(PERMISSIONS.IOS.MEDIA_LIBRARY);
      return;
    }
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      {
        title: 'Acesso ao armazenamento',
        message:
          'Deseja fornecer permissão para salvar arquivos no dispositivo?',
        buttonNegative: 'Não',
        buttonPositive: 'Sim',
      },
    );
  } catch (err) {
    console.warn(err);
  }
}

export async function checkDownloadPermission() {
  await requestDownloadPermission();
  if (Platform.OS === 'ios') {
    return await check(PERMISSIONS.IOS.MEDIA_LIBRARY);
  }
  return await PermissionsAndroid.check(
    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
  );
}
