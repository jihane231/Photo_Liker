import { authenticate } from "@/lib/auth";
import { createSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json();
  const { username, password } = body;

  if (!username || !password) {
    return Response.json(
      { error: "Informations de connexion invalides" },
      { status: 400 }
    );
  }

  const result = await authenticate(username, password);

  if (!result.success) {
    return Response.json({ error: result.error }, { status: 401 });
  }

  await createSession(result.username);
  return Response.json({ success: true, username: result.username });
}
