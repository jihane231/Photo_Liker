import { NextRequest } from "next/server";
import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Not authenticated" }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const page = searchParams.get("page") || "1";
  const perPage = searchParams.get("per_page") || "12";

  const response = await fetch(
    `https://api.unsplash.com/photos?page=${page}&per_page=${perPage}&order_by=popular`,
    {
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
      },
    }
  );

  if (!response.ok) {
    return Response.json(
      { error: "Failed to fetch photos" },
      { status: response.status }
    );
  }

  const photos = await response.json();
  return Response.json(photos);
}
