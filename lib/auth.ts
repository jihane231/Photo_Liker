import { getDb } from "./db";

interface UserData {
  password: string;
  blocked: boolean;
}

export type AuthResult =
  | { success: true; username: string }
  | { success: false; error: string };

export async function authenticate(
  username: string,
  password: string
): Promise<AuthResult> {
  const db = await getDb();
  try {
    const raw = await db.get(`user:${username}`);
    if (raw === undefined) {
      return { success: false, error: "Informations de connexion invalides" };
    }
    const user = typeof raw === "string" ? JSON.parse(raw) : (raw as unknown as UserData);
    if (user.password !== password) {
      return { success: false, error: "Informations de connexion invalides" };
    }
    if (user.blocked) {
      return { success: false, error: "Ce compte a été bloqué." };
    }
    return { success: true, username };
  } catch {
    return { success: false, error: "Informations de connexion invalides" };
  }
}
