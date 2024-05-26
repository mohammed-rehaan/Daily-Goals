import * as Crypto from "expo-crypto";

export function getUniqueId() {
  const id = Crypto.getRandomBytes(1).join("");
  return id;
}
