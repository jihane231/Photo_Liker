import { getSession } from "@/lib/session";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Not authenticated" }, { status: 401 });
  }

  const db = await getDb();
  const likes: string[] = [];

  for await (const key of db.keys({
    gte: `like:${session.username}:`,
    lte: `like:${session.username}:~`,
  })) {
    const parts = key.split(":");
    likes.push(parts.slice(2).join(":"));
  }

  return Response.json({ likes });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { photoId } = await request.json();
  if (!photoId) {
    return Response.json({ error: "Photo ID required" }, { status: 400 });
  }

  const db = await getDb();
  const key = `like:${session.username}:${photoId}`;

  try {
    await db.get(key);
    await db.del(key);
    return Response.json({ liked: false });
  } catch {
    await db.put(key, JSON.stringify({ likedAt: new Date().toISOString() }));
    return Response.json({ liked: true });
  }
}
