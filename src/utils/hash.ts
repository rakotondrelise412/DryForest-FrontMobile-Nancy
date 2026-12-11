import * as Crypto from 'expo-crypto';

export function generateSalt(): string {
  return `${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const digest = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    password + salt
  );
  return digest;
}

export async function verifyPassword(password: string, salt: string, expectedHash: string): Promise<boolean> {
  const hash = await hashPassword(password, salt);
  return hash === expectedHash;
}