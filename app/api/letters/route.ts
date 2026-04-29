import { sql } from "@vercel/postgres";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await sql`
      SELECT id, title, body, occasion, is_favorite, is_published, created_at
      FROM letters
      ORDER BY created_at DESC
    `;
    return NextResponse.json({ letters: result.rows });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch letters" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const title = body.title as string;
    const content = body.body as string;
    const occasion = (body.occasion as string) || "normal";
    const isFavorite = Boolean(body.isFavorite);
    const isPublished = Boolean(body.isPublished);

    if (!title || !content) {
      return NextResponse.json({ error: "Title and body are required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO letters (title, body, occasion, is_favorite, is_published)
      VALUES (${title}, ${content}, ${occasion}, ${isFavorite}, ${isPublished})
      RETURNING id, title, body, occasion, is_favorite, is_published, created_at
    `;

    return NextResponse.json({ ok: true, letter: result.rows[0] });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to save letter" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const data = await req.json();

    const id = Number(data.id);
    const isFavorite = data.isFavorite;
    const isPublished = data.isPublished;

    if (!id) {
      return NextResponse.json({ error: "Letter id is required" }, { status: 400 });
    }

    const result = await sql`
      UPDATE letters
      SET
        is_favorite = COALESCE(${isFavorite}, is_favorite),
        is_published = COALESCE(${isPublished}, is_published)
      WHERE id = ${id}
      RETURNING id, title, body, occasion, is_favorite, is_published, created_at
    `;

    return NextResponse.json({ ok: true, letter: result.rows[0] });
  } catch (error) {
    console.error("PATCH /api/letters error:", error);
    return NextResponse.json(
      { error: "Failed to update letter" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));

    if (!id) {
      return NextResponse.json({ error: "Letter id is required" }, { status: 400 });
    }

    await sql`
      DELETE FROM letters
      WHERE id = ${id}
    `;

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/letters error:", error);
    return NextResponse.json(
      { error: "Failed to delete letter" },
      { status: 500 }
    );
  }
}