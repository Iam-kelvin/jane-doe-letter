import { sql } from "@vercel/postgres";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const section = searchParams.get("section");
    const tag = searchParams.get("tag");

    const result = await sql`
      SELECT id, url, kind, section, title, subtitle, body, caption, occasion, tags, created_at
      FROM media
      ORDER BY created_at DESC
    `;

    let rows = result.rows;

    if (section) {
      rows = rows.filter((row) => row.section === section);
    }

    if (tag) {
      rows = rows.filter(
        (row) => Array.isArray(row.tags) && row.tags.includes(tag)
      );
    }

    return NextResponse.json({ media: rows });
  } catch (error) {
    console.error("GET /api/media error:", error);
    return NextResponse.json({ error: "Failed to fetch media" }, { status: 500 });
  }
}