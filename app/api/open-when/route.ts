import { sql } from "@vercel/postgres";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await sql`
      SELECT
        o.id,
        o.title,
        o.subtitle,
        o.body,
        o.occasion,
        o.sort_order,
        o.created_at,
        m.blob_url AS image
      FROM open_when_cards o
      LEFT JOIN media m ON m.id = o.media_id
      ORDER BY o.sort_order ASC, o.created_at DESC
    `;

    return NextResponse.json({ cards: result.rows });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch cards" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const title = body.title as string;
    const subtitle = (body.subtitle as string) || "";
    const content = body.body as string;
    const mediaId = Number(body.mediaId);
    const occasion = (body.occasion as string) || "";
    const sortOrder = Number(body.sortOrder ?? 0);

    if (!title || !content) {
      return NextResponse.json({ error: "Title and body are required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO open_when_cards (title, subtitle, body, media_id, occasion, sort_order)
      VALUES (${title}, ${subtitle}, ${content}, ${mediaId || null}, ${occasion}, ${sortOrder})
      RETURNING *
    `;

    return NextResponse.json({ ok: true, card: result.rows[0] });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to save open-when card" }, { status: 500 });
  }
}