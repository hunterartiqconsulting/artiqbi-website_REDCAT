// src/pages/admin/ContentBlocks/Intelligence.jsx
import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

function IntelligenceContent() {
  const [blocks, setBlocks] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [{ data: blockData }, { data: reportData }] = await Promise.all([
        supabase
          .from("content_blocks")
          .select("*")
          .like("key", "intelligence_%")
          .order("order_index", { ascending: true }),

        supabase
          .from("reports")
          .select("*")
          .in("plan", ["intelligence-pos", "intelligence-module"])
          .order("order_index", { ascending: true }),
      ]);

      // Filter: only top-level intelligence blocks (not nested like intelligence_sales_hero)
      const filteredBlocks = (blockData || []).filter((b) => {
        const underscoreCount = (b.key.match(/_/g) || []).length;
        return underscoreCount === 1;
      });

      setBlocks(filteredBlocks);
      setReports(reportData || []);
    };

    fetchData();
  }, []);

  // --- CONTENT BLOCK HELPERS ---
  const saveBlock = async (id, updates) =>
    await supabase.from("content_blocks").update(updates).eq("id", id);

  const handleBlockImageUpload = async (blockId, file) => {
    const filePath = `intelligence/${blockId}-${Date.now()}-${file.name}`;
    const { error: uploadError } = await supabase.storage
      .from("website-assets")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      console.error("Upload failed:", uploadError);
      return;
    }

    const { data: publicData } = supabase.storage
      .from("website-assets")
      .getPublicUrl(filePath);

    const publicUrl = publicData?.publicUrl;
    if (!publicUrl) return;

    await saveBlock(blockId, { image_url: publicUrl });
    setBlocks((prev) =>
      prev.map((b) => (b.id === blockId ? { ...b, image_url: publicUrl } : b))
    );
  };

  const handleBlockImageDelete = async (blockId, imageUrl) => {
    try {
      const filePath = decodeURIComponent(imageUrl.split("/website-assets/")[1]);
      await supabase.storage.from("website-assets").remove([filePath]);
      await saveBlock(blockId, { image_url: null });

      setBlocks((prev) =>
        prev.map((b) => (b.id === blockId ? { ...b, image_url: null } : b))
      );
    } catch (err) {
      console.error("Error deleting image:", err);
    }
  };

  // --- REPORT HELPERS ---
  const saveReport = async (id, field, value) =>
    await supabase.from("reports").update({ [field]: value }).eq("id", id);

  const addReport = async () => {
    const { data, error } = await supabase
      .from("reports")
      .insert([
        {
          plan: "intelligence-module",
          title: "New Report",
          description: "",
          image_url: "",
          order_index: reports.length + 1,
          is_published: true,
        },
      ])
      .select()
      .single();

    if (!error && data) setReports((prev) => [...prev, data]);
  };

  const moveReport = async (id, direction) => {
    const idx = reports.findIndex((r) => r.id === id);
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= reports.length) return;

    const next = [...reports];
    [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
    const reordered = next.map((r, i) => ({ ...r, order_index: i + 1 }));
    setReports(reordered);

    for (const r of reordered) {
      await supabase
        .from("reports")
        .update({ order_index: r.order_index })
        .eq("id", r.id);
    }
  };

  const deleteReport = async (id) => {
    await supabase.from("reports").delete().eq("id", id);
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  // --- REPORT IMAGE HANDLING ---
  const handleReportImageUpload = async (reportId, file) => {
    const filePath = `reports/${reportId}-${Date.now()}-${file.name}`;
    const { error: uploadError } = await supabase.storage
      .from("website-assets")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      console.error("Upload failed:", uploadError);
      return;
    }

    const { data: publicData } = supabase.storage
      .from("website-assets")
      .getPublicUrl(filePath);

    const publicUrl = publicData?.publicUrl;
    if (!publicUrl) return;

    await saveReport(reportId, "image_url", publicUrl);
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, image_url: publicUrl } : r))
    );
  };

  const handleReportImageDelete = async (reportId, imageUrl) => {
    try {
      const filePath = decodeURIComponent(imageUrl.split("/website-assets/")[1]);
      await supabase.storage.from("website-assets").remove([filePath]);
      await saveReport(reportId, "image_url", null);

      setReports((prev) =>
        prev.map((r) => (r.id === reportId ? { ...r, image_url: null } : r))
      );
    } catch (err) {
      console.error("Error deleting report image:", err);
    }
  };

  // --- UI ---
  return (
    <div className="p-8 space-y-12">
      {/* INTELLIGENCE PLAN CONTENT BLOCKS */}
      <section>
        <h1 className="text-2xl font-bold mb-4">Intelligence Plan Content</h1>
        <div className="space-y-6">
          {blocks
            .filter(
              (b) =>
                !b.key.includes("_sales_") &&
                !b.key.includes("_product_") &&
                !b.key.includes("_speed_") &&
                !b.key.includes("_emailed_") &&
                !b.key.includes("_ops_")
            )
            .map((block) => (
              <div key={block.id} className="p-4 border rounded space-y-3">
                <div className="grid gap-2">
                  <label className="text-xs font-mono text-gray-500">
                    {block.key}
                  </label>
                  <input
                    type="text"
                    value={block.title || ""}
                    onChange={(e) =>
                      setBlocks((prev) =>
                        prev.map((b) =>
                          b.id === block.id ? { ...b, title: e.target.value } : b
                        )
                      )
                    }
                    onBlur={(e) => saveBlock(block.id, { title: e.target.value })}
                    className="w-full border rounded p-2 font-semibold"
                    placeholder="Title"
                  />
                  <ReactQuill
                    theme="snow"
                    value={block.body || ""}
                    onChange={(val) =>
                      setBlocks((prev) =>
                        prev.map((b) =>
                          b.id === block.id ? { ...b, body: val } : b
                        )
                      )
                    }
                    onBlur={() => saveBlock(block.id, { body: block.body })}
                    className="border rounded bg-white"
                  />
                </div>

                <div className="flex items-center gap-4">
                  {block.image_url ? (
                    <div className="flex items-center gap-2">
                      <img
                        src={block.image_url}
                        alt={block.title}
                        className="w-24 h-16 object-cover rounded"
                      />
                      <button
                        onClick={() =>
                          handleBlockImageDelete(block.id, block.image_url)
                        }
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Delete Image
                      </button>
                    </div>
                  ) : (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleBlockImageUpload(block.id, file);
                      }}
                    />
                  )}
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* REPORT MANAGEMENT */}
      <section>
        <h1 className="text-2xl font-bold mb-6 flex justify-between items-center">
          Reports
          <button
            onClick={addReport}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            + Add Report
          </button>
        </h1>

        <div className="space-y-6">
          {reports.map((report) => (
            <div key={report.id} className="p-4 border rounded space-y-3">
              <div className="flex items-start gap-3">
                <input
                  type="text"
                  value={report.title || ""}
                  onChange={(e) =>
                    setReports((prev) =>
                      prev.map((r) =>
                        r.id === report.id ? { ...r, title: e.target.value } : r
                      )
                    )
                  }
                  onBlur={(e) => saveReport(report.id, "title", e.target.value)}
                  className="w-full border rounded p-2"
                  placeholder="Title"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => moveReport(report.id, "up")}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    ▲
                  </button>
                  <button
                    onClick={() => moveReport(report.id, "down")}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    ▼
                  </button>
                  <button
                    onClick={() => deleteReport(report.id)}
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* ✅ Replaced textarea with ReactQuill */}
              <ReactQuill
                theme="snow"
                value={report.description || ""}
                onChange={(val) =>
                  setReports((prev) =>
                    prev.map((r) =>
                      r.id === report.id ? { ...r, description: val } : r
                    )
                  )
                }
                onBlur={() =>
                  saveReport(report.id, "description", report.description)
                }
                className="border rounded bg-white"
              />

              <div className="flex items-center gap-4">
                {report.image_url ? (
                  <div className="flex items-center gap-2">
                    <img
                      src={report.image_url}
                      alt={report.title}
                      className="w-24 h-16 object-cover rounded"
                    />
                    <button
                      onClick={() =>
                        handleReportImageDelete(report.id, report.image_url)
                      }
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete Image
                    </button>
                  </div>
                ) : (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleReportImageUpload(report.id, file);
                    }}
                  />
                )}
              </div>
            </div>
          ))}

          {reports.length === 0 && (
            <p className="text-sm text-gray-500">No reports yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default IntelligenceContent;
