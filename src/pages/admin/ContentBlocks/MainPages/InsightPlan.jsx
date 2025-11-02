// src/pages/admin/ContentBlocks/Insight.jsx
import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

function InsightContent() {
  const [blocks, setBlocks] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data: blockData } = await supabase
        .from("content_blocks")
        .select("*")
        .like("key", "insight_%")
        .order("order_index", { ascending: true });

      const { data: reportData } = await supabase
        .from("reports")
        .select("*")
        .eq("plan", "insight")
        .order("order_index", { ascending: true });

      setBlocks(blockData || []);
      setReports(reportData || []);
    };

    fetchData();
  }, []);

  // --- CONTENT BLOCKS ---
  const saveBlock = async (id, updates) => {
    await supabase.from("content_blocks").update(updates).eq("id", id);
  };

  const handleFileUpload = async (blockId, file) => {
    const filePath = `insight/${blockId}-${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("website-assets")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      console.error("❌ Upload failed:", uploadError);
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

  const handleDeleteImage = async (blockId, imageUrl) => {
    try {
      const url = new URL(imageUrl);
      const filePath = url.pathname.split(
        "/storage/v1/object/public/website-assets/"
      )[1];

      if (!filePath) return;

      await supabase.storage.from("website-assets").remove([filePath]);
      await saveBlock(blockId, { image_url: null });

      setBlocks((prev) =>
        prev.map((b) => (b.id === blockId ? { ...b, image_url: null } : b))
      );
    } catch (err) {
      console.error("❌ Error deleting image:", err);
    }
  };

  // --- REPORTS ---
  const saveReport = async (id, field, value) => {
    await supabase.from("reports").update({ [field]: value }).eq("id", id);
  };

  const addReport = async () => {
    const { data, error } = await supabase
      .from("reports")
      .insert([
        {
          plan: "insight",
          title: "New Report",
          description: "",
          image_url: "",
          order_index: reports.length + 1,
        },
      ])
      .select()
      .single();

    if (!error && data) {
      setReports((prev) => [...prev, data]);
    }
  };

  const deleteReport = async (id) => {
    await supabase.from("reports").delete().eq("id", id);
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const moveReport = async (id, direction) => {
    const index = reports.findIndex((r) => r.id === id);
    if (index < 0) return;

    const newReports = [...reports];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newReports.length) return;

    [newReports[index], newReports[targetIndex]] = [
      newReports[targetIndex],
      newReports[index],
    ];

    const reordered = newReports.map((r, i) => ({
      ...r,
      order_index: i + 1,
    }));
    setReports(reordered);

    for (const r of reordered) {
      await supabase
        .from("reports")
        .update({ order_index: r.order_index })
        .eq("id", r.id);
    }
  };

  const handleReportFileUpload = async (reportId, file) => {
    const filePath = `insight/reports/${reportId}-${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("website-assets")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      console.error("❌ Upload failed:", uploadError);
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

  const handleDeleteReportImage = async (reportId, imageUrl) => {
    try {
      const url = new URL(imageUrl);
      const filePath = url.pathname.split(
        "/storage/v1/object/public/website-assets/"
      )[1];

      if (!filePath) return;

      await supabase.storage.from("website-assets").remove([filePath]);
      await saveReport(reportId, "image_url", null);

      setReports((prev) =>
        prev.map((r) => (r.id === reportId ? { ...r, image_url: null } : r))
      );
    } catch (err) {
      console.error("❌ Error deleting report image:", err);
    }
  };

  return (
    <div className="p-8 space-y-12">
      {/* CONTENT BLOCKS */}
      <section>
        <h1 className="text-2xl font-bold mb-6">
          Insight Page Content Blocks
        </h1>
        <div className="space-y-6">
          {blocks.map((block) => (
            <div key={block.id} className="p-4 border rounded space-y-3">
              <input
                className="w-full border rounded p-2 font-semibold"
                value={block.title || ""}
                onChange={(e) =>
                  setBlocks((prev) =>
                    prev.map((b) =>
                      b.id === block.id ? { ...b, title: e.target.value } : b
                    )
                  )
                }
                onBlur={(e) =>
                  saveBlock(block.id, { title: e.target.value })
                }
                placeholder="Title"
              />

              {/* --- Replace textarea with ReactQuill --- */}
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
              />

              {/* Image Upload */}
              <div className="mt-4">
                {block.image_url ? (
                  <div className="mb-2 flex items-center gap-3">
                    <img
                      src={block.image_url}
                      alt="Preview"
                      className="h-32 object-cover rounded"
                    />
                    <button
                      onClick={() =>
                        handleDeleteImage(block.id, block.image_url)
                      }
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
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
                      if (file) handleFileUpload(block.id, file);
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REPORTS */}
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
                  onChange={(e) => {
                    const newValue = e.target.value;
                    setReports((prev) =>
                      prev.map((r) =>
                        r.id === report.id ? { ...r, title: newValue } : r
                      )
                    );
                  }}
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

              {/* --- Replace textarea with ReactQuill --- */}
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
              />

              {/* Image Upload */}
              <div className="mt-2">
                {report.image_url ? (
                  <div className="mb-2 flex items-center gap-3">
                    <img
                      src={report.image_url}
                      alt="Report Preview"
                      className="h-32 object-cover rounded"
                    />
                    <button
                      onClick={() =>
                        handleDeleteReportImage(report.id, report.image_url)
                      }
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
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
                      if (file) handleReportFileUpload(report.id, file);
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default InsightContent;
