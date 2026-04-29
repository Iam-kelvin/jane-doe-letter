import { sql } from "@vercel/postgres";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await sql`
      SELECT
        t.id,
        t.title,
        t.body,
        t.occasion,
        t.sort_order,
        t.created_at,
        m.blob_url AS image
      FROM timeline_items t
      LEFT JOIN media m ON m.id = t.media_id
      ORDER BY t.sort_order ASC, t.created_at DESC
    `;

    return NextResponse.json({ items: result.rows });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch timeline" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const title = body.title as string;
    const content = (body.body as string) || "";
    const mediaId = Number(body.mediaId);
    const occasion = (body.occasion as string) || "";
    const sortOrder = Number(body.sortOrder ?? 0);

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO timeline_items (title, body, media_id, occasion, sort_order)
      VALUES (${title}, ${content}, ${mediaId || null}, ${occasion}, ${sortOrder})
      RETURNING *
    `;

    return NextResponse.json({ ok: true, item: result.rows[0] });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to save timeline item" }, { status: 500 });
  }
}