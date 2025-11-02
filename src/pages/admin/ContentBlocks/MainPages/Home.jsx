import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css"; // full toolbar

function HomeContent() {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Quill toolbar configuration (same as About page)
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ align: [] }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["blockquote", "code-block"],
      ["link", "image"],
      ["clean"],
    ],
  };

  // 🔹 Fetch homepage hero content blocks
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("content_blocks")
        .select("id, key, title, body, image_url")
        .like("key", "home_hero_%")
        .order("key");

      if (!error && data) setBlocks(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  // 🔹 Save updates to Supabase
  const saveBlock = async (id, updates) =>
    supabase.from("content_blocks").update(updates).eq("id", id);

  if (loading) return <p className="p-8">Loading content...</p>;

  return (
    <div className="p-8 space-y-10">
      <h1 className="text-3xl font-bold mb-6">Home Page Management</h1>

      {/* --- HERO SECTION --- */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Hero Section</h2>

        <div className="space-y-6">
          {blocks.map((block) => (
            <div key={block.id} className="p-4 border rounded-lg bg-white shadow-sm">
              {/* Editable Title */}
              <div className="mb-3">
                <label className="text-sm text-gray-700 font-medium">
                  Section Title:
                </label>
                <input
                  type="text"
                  className="w-full border rounded p-2 mt-1"
                  value={block.title || ""}
                  onChange={(e) => {
                    const newTitle = e.target.value;
                    setBlocks((prev) =>
                      prev.map((b) =>
                        b.id === block.id ? { ...b, title: newTitle } : b
                      )
                    );
                  }}
                  onBlur={(e) => saveBlock(block.id, { title: e.target.value })}
                />
              </div>

              {/* Editable Body */}
              <label className="text-sm text-gray-700 font-medium">
                Section Content:
              </label>
              <ReactQuill
                theme="snow"
                modules={quillModules}
                className="bg-gray-50 mt-2 rounded-lg border border-gray-200"
                value={block.body || ""}
                onChange={(val) => {
                  setBlocks((prev) =>
                    prev.map((b) =>
                      b.id === block.id ? { ...b, body: val } : b
                    )
                  );
                }}
                onBlur={() => {
                  const updated = blocks.find((b) => b.id === block.id);
                  saveBlock(block.id, { body: updated.body });
                }}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomeContent;
