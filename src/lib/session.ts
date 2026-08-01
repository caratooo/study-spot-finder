import AsyncStorage from '@react-native-async-storage/async-storage';

const SESSION_KEY = 'user_session';

export async function saveSession(user: { id: number; email: string }): Promise<void> {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export async function loadSession(): Promise<{ id: number; email: string } | null> {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  return JSON.parse(raw);
}

export async function clearSession(): Promise<void> {
  await AsyncStorage.removeItem(SESSION_KEY);
}
