async function generateAESKey(password: string): Promise<CryptoKey | null> {
  if (typeof window === "undefined" || !window.crypto || !window.crypto.subtle) {
    console.warn("crypto.subtle is disabled on insecure HTTP contexts.");
    return null;
  }

  const passwordBuffer = new TextEncoder().encode(password);
  const hashedPassword = await crypto.subtle.digest("SHA-256", passwordBuffer);
  
  return crypto.subtle.importKey(
    "raw",
    hashedPassword.slice(0, 32),
    { name: "AES-CBC" },
    false,
    ["encrypt", "decrypt"]
  );
}

export const decryptFile = async (
  url: string,
  password: string
): Promise<ArrayBuffer> => {
  const response = await fetch(url);
  const encryptedData = await response.arrayBuffer();

  if (typeof window === "undefined" || !window.crypto || !window.crypto.subtle) {
    console.warn("Decrypt bypassed: Web Crypto API unavailable on HTTP IP address.");
    return encryptedData;
  }

  try {
    const iv = new Uint8Array(encryptedData.slice(0, 16));
    const data = encryptedData.slice(16);
    const key = await generateAESKey(password);
    
    if (!key) return encryptedData;

    return await crypto.subtle.decrypt({ name: "AES-CBC", iv }, key, data);
  } catch (error) {
    console.error("Decryption failed, falling back to raw data:", error);
    return encryptedData;
  }
};
