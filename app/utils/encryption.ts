import CryptoJS from "crypto-js";

const ENCRYPTION_KEY = process.env.NEXT_PUBLIC_APP_ENCRYPTION_KEY || "fallback-dev-key";

export const encryptData = (data: unknown): string => {
  try {
    return CryptoJS.AES.encrypt(JSON.stringify(data), ENCRYPTION_KEY).toString();
  } catch (err) {
    console.error("Encryption failed:", err);
    return "";
  }
};

export const decryptData = <T>(encrypted: string): T | null => {
  try {
    const bytes = CryptoJS.AES.decrypt(encrypted, ENCRYPTION_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return decrypted ? (JSON.parse(decrypted) as T) : null;
  } catch (err) {
    console.error("Decryption failed:", err);
    return null;
  }
};

