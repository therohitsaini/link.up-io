// src/utils/ChatUtils.ts

export const getChatRoomId = (user1: string, user2: string) => {
  // Sort alphabetically to ensure consistent room IDs
  const sorted = [user1, user2].sort();

  // Replace all invalid characters for Firebase paths
  const clean = sorted.map(email =>
    email.replace(/[.#$/\[\]@]/g, "_")
  );

  return clean.join("_");
};


export const sanitizeEmail = (email: string): string => {
    return email.replace(/[.#$[\]@]/g, "_");
};