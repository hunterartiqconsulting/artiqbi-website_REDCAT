import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "../../../../styles/quillDisplay.css";

function ProductsContent() {
  const [blocks, setBlocks] = useState([]);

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

  // 🔹 Fetch content blocks
  useEffect(() => {
    const fetchBlocks = async () => {
      const { data, error } = await supabase
        .from("content_blocks")
        .select("*")
        .like("key", "products_%")
        .order("plan", { ascending: true })
        .order("order_index", { ascending: true });

      if (!error) setBlocks(data || []);
    };
    fetchBlocks();
  }, []);

  // 🔹 Save updates
  const saveBlock = async (id, updates) => {
    const { error } = await supabase
      .from("content_blocks")
      .update(updates)
      .eq("id", id);

    if (error) console.error("Save failed:", error.message);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-[#0a1f44]">
        Products Page Content Blocks
      </h1>

      <div className="space-y-8">
        {blocks.map((block) => (
          <div
            key={block.id}
            className="p-6 bg-white rounded-lg shadow border border-gray-200 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-lg text-gray-800">
                {block.title || block.key}
              </h2>
              <span className="text-sm text-gray-400">
                Key: <code>{block.key}</code>
              </span>
            </div>

            {/* --- H1 + H2 headings --- */}
            {block.key === "products_heading_title" ? (
              <input
                type="text"
                className="w-full border rounded p-2 mt-2 text-lg font-semibold"
                value={block.body || ""}
                onChange={(e) => {
                  const newValue = e.target.value;
                  setBlocks((prev) =>
                    prev.map((b) =>
                      b.id === block.id ? { ...b, body: newValue } : b
                    )
                  );
                }}
                onBlur={(e) => saveBlock(block.id, { body: e.target.value })}
                placeholder="Page Heading (H1)"
              />
            ) : block.key === "products_heading_subtitle" ? (
              <input
                type="text"
                className="w-full border rounded p-2 mt-2"
                value={block.body || ""}
                onChange={(e) => {
                  const newValue = e.target.value;
                  setBlocks((prev) =>
                    prev.map((b) =>
                      b.id === block.id ? { ...b, body: newValue } : b
                    )
                  );
                }}
                onBlur={(e) => saveBlock(block.id, { body: e.target.value })}
                placeholder="Page Subheading"
              />
            ) : (
              // --- Default: Quill Editor for long-form content ---
              <ReactQuill
                theme="snow"
                modules={quillModules}
                className="bg-gray-50 mt-2 rounded-lg border border-gray-200 quill-large"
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
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsContent;
