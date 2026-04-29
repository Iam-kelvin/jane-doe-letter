import { put } from "@vercel/blob";
import { sql } from "@vercel/postgres";
import { NextResponse } from "next/server";

function toPgTextArray(values: string[]) {
  if (!values.length) return "{}";

  const escaped = values.map((v) =>
    `"${v.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`
  );

  return `{${escaped.join(",")}}`;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File | null;
    const section = String(formData.get("section") || "").trim();
    const title = String(formData.get("title") || "").trim();
    const subtitle = String(formData.get("subtitle") || "").trim();
    const body = String(formData.get("body") || "").trim();
    const caption = String(formData.get("caption") || "").trim();
    const occasion = String(formData.get("occasion") || "normal").trim();
    const tagsRaw = String(formData.get("tags") || "").trim();

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (!section) {
      return NextResponse.json({ error: "Section is required" }, { status: 400 });
    }

    const tags = tagsRaw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const tagsPg = toPgTextArray(tags);
    const kind = file.type.startsWith("audio/") ? "audio" : "image";

    const blob = await put(`${section}/${Date.now()}-${file.name}`, file, {
      access: "public",
    });

    const result = await sql.query(
      `
      INSERT INTO media (url, kind, section, title, subtitle, body, caption, occasion, tags)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::text[])
      RETURNING id, url, kind, section, title, subtitle, body, caption, occasion, tags, created_at
      `,
      [blob.url, kind, section, title, subtitle, body, caption, occasion, tagsPg]
    );

    return NextResponse.json({
      ok: true,
      media: result.rows[0],
    });
  } catch (error) {
    console.error("POST /api/upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}