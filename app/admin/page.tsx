"use client";

import { useState } from "react";

type UploadResult = {
  id: number;
  url: string;
  kind: string;
  section: string;
  title: string;
  subtitle: string;
  body: string;
  caption: string;
  occasion: string;
  tags: string[];
};

export default function AdminPage() {
  const [file, setFile] = useState<File | null>(null);
  const [section, setSection] = useState("gallery");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [body, setBody] = useState("");
  const [caption, setCaption] = useState("");
  const [occasion, setOccasion] = useState("normal");
  const [tags, setTags] = useState("");
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);

  async function handleUpload() {
    if (!file) {
      alert("Choose a file first");
      return;
    }

    try {
      setUploading(true);
      setResult(null);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("section", section);
      formData.append("title", title);
      formData.append("subtitle", subtitle);
      formData.append("body", body);
      formData.append("caption", caption);
      formData.append("occasion", occasion);
      formData.append("tags", tags);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();

      if (!json.ok) {
        alert(json.error || "Upload failed");
        return;
      }

      setResult(json.media);
      alert("Upload complete");

      setFile(null);
      setTitle("");
      setSubtitle("");
      setBody("");
      setCaption("");
      setOccasion("normal");
      setTags("");
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <main className="min-h-screen px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-6">
        <h1 className="font-serif text-4xl">Admin</h1>
        <p className="mt-2 text-white/70">
          Upload once. Save to Blob + DB. Use tags for birthday, sunday, outing, anything.
        </p>

        <div className="mt-6 space-y-4">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full text-white"
          />

          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white"
          >
            <option value="gallery">gallery</option>
            <option value="birthday">birthday</option>
            <option value="timeline">timeline</option>
            <option value="open_when">open_when</option>
          </select>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="title"
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/40"
          />

          <input
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="subtitle (for open when)"
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/40"
          />

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="body / note / memory text"
            rows={6}
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/40"
          />

          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="caption"
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/40"
          />

          <input
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            placeholder="occasion: normal / birthday / anniversary"
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/40"
          />

          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="tags: birthday, sunday, monday, date-outing"
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/40"
          />

          <button
            onClick={handleUpload}
            disabled={uploading}
            className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-white hover:bg-white/15"
          >
            {uploading ? "Uploading..." : "Upload to Blob + Save media"}
          </button>

          {result && (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/85">
              <p><strong>ID:</strong> {result.id}</p>
              <p><strong>URL:</strong> {result.url}</p>
              <p><strong>Section:</strong> {result.section}</p>
              <p><strong>Kind:</strong> {result.kind}</p>
              <p><strong>Tags:</strong> {Array.isArray(result.tags) ? result.tags.join(", ") : ""}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}