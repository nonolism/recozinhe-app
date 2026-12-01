import Constants from 'expo-constants';

const MANUAL_API_URL = 'https://ruanvitormoreno.pythonanywhere.com/api';

function detectApiUrl() {
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    return `http://${ip}:8000/api`;
  }
  return 'http://127.0.0.1:8000/api';
}

export const API_URL = MANUAL_API_URL || detectApiUrl();
