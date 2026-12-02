
import * as SecureStore from 'expo-secure-store';

const KITCHEN_CODE_KEY = 'bruma_cafe_kitchen_access_code';

export async function saveKitchenCode(
  code: string,
): Promise<void> {
  await SecureStore.setItemAsync(KITCHEN_CODE_KEY, code);
}

export async function getKitchenCode(): Promise<string | null> {
  return SecureStore.getItemAsync(KITCHEN_CODE_KEY);
}

export async function deleteKitchenCode(): Promise<void> {
  await SecureStore.deleteItemAsync(KITCHEN_CODE_KEY);
}
