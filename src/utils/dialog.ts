/**
 * Diálogos que funcionam no celular e no navegador.
 * (Alert.alert com botões não faz nada no react-native-web.)
 */
import { Alert, Platform } from 'react-native';

export function confirmDialog(
  title: string,
  message: string,
  { confirmText = 'Confirmar', destructive = false } = {},
): Promise<boolean> {
  if (Platform.OS === 'web') {
    return Promise.resolve(window.confirm(`${title}\n\n${message}`));
  }
  return new Promise((resolve) => {
    Alert.alert(title, message, [
      { text: 'Cancelar', style: 'cancel', onPress: () => resolve(false) },
      { text: confirmText, style: destructive ? 'destructive' : 'default', onPress: () => resolve(true) },
    ]);
  });
}

export function showMessage(title: string, message: string) {
  if (Platform.OS === 'web') window.alert(`${title}\n\n${message}`);
  else Alert.alert(title, message);
}
