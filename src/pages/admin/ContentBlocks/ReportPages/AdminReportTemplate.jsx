// src/pages/admin/ContentBlocks/AdminReportTemplate.jsx
import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

function AdminReportTemplate({ slug, keyPrefix }) {
  const [reportId, setReportId] = useState(null);
  const [blocks, setBlocks] = useState([]);
  const [pages, setPages] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [selectedPageId, setSelectedPageId] = useState(null);

  // --- FETCH REPORT ID ---
  useEffect(() => {
    const fetchReport = async () => {
      const { data, error } = await supabase
        .from("reports")
        .select("id")
        .eq("slug", slug)
        .single();
      if (!error && data) setReportId(data.id);
    };
    fetchReport();
  }, [slug]);

  // --- FETCH CONTENT BLOCKS ---
  useEffect(() => {
    const fetchBlocks = async () => {
      const { data } = await supabase
        .from("content_blocks")
        .select("*")
        .like("key", `${keyPrefix}_%`)
        .order("order_index", { ascending: true });
      setBlocks(data || []);
    };
    fetchBlocks();
  }, [keyPrefix]);

  // --- FETCH REPORT PAGES ---
  useEffect(() => {
    if (!reportId) return;
    const fetchPages = async () => {
      const { data } = await supabase
        .from("report_pages")
        .select("*")
        .eq("report_id", reportId)
        .order("order_index", { ascending: true });
      setPages(data || []);
    };
    fetchPages();
  }, [reportId]);

  // --- AUTO SELECT FIRST PAGE ---
  useEffect(() => {
    if (pages.length > 0) setSelectedPageId(pages[0].id);
  }, [pages]);

  // --- FETCH BOOKMARKS ---
  useEffect(() => {
    if (!selectedPageId) return;
    const fetchBookmarks = async () => {
      const { data } = await supabase
        .from("report_page_bookmarks")
        .select("*")
        .eq("report_page_id", selectedPageId)
        .order("order_index", { ascending: true });
      setBookmarks(data || []);
    };
    fetchBookmarks();
  }, [selectedPageId]);

  // --- UPDATE HELPER ---
  const updateRow = async (table, id, field, value) =>
    await supabase.from(table).update({ [field]: value }).eq("id", id);

  // --- IMAGE UPLOAD / DELETE ---
  const uploadImage = async (folder, id, file) => {
    const filePath = `${folder}/${id}-${Date.now()}-${file.name}`;
    const { error } = await supabase.storage
      .from("website-assets")
      .upload(filePath, file, { upsert: true });

    if (error) {
      console.error("Upload failed:", error);
      return null;
    }

    const { data } = supabase.storage
      .from("website-assets")
      .getPublicUrl(filePath);
    return data?.publicUrl || null;
  };

  const handleImageUpload = async (table, id, file, setFn) => {
    const folder =
      table === "content_blocks"
        ? "report-blocks"
        : table === "report_pages"
        ? "report-pages"
        : "report-bookmarks";

    const publicUrl = await uploadImage(folder, id, file);
    if (!publicUrl) return;

    await updateRow(table, id, "image_url", publicUrl);
    setFn((prev) =>
      prev.map((item) => (item.id === id ? { ...item, image_url: publicUrl } : item))
    );
  };

  const handleImageDelete = async (table, id, imageUrl, setFn) => {
    try {
      const filePath = decodeURIComponent(
        imageUrl.split("/storage/v1/object/public/website-assets/")[1]
      );
      await supabase.storage.from("website-assets").remove([filePath]);
      await updateRow(table, id, "image_url", null);
      setFn((prev) =>
        prev.map((item) => (item.id === id ? { ...item, image_url: null } : item))
      );
    } catch (err) {
      console.error("Error deleting image:", err);
    }
  };

  // --- ADD PAGE / BOOKMARK ---
  const addPage = async () => {
    if (!reportId) return alert("Report not loaded");
    const { data } = await supabase
      .from("report_pages")
      .insert([
        {
          report_id: reportId,
          title: "New Page",
          description: "",
          order_index: pages.length + 1,
          is_published: true,
        },
      ])
      .select();
    setPages((p) => [...p, ...data]);
  };

  const addBookmark = async () => {
    if (!selectedPageId) return alert("Select a page first");
    const { data } = await supabase
      .from("report_page_bookmarks")
      .insert([
        {
          report_page_id: selectedPageId,
          title: "New Bookmark",
          description: "",
          order_index: bookmarks.length + 1,
          is_published: true,
        },
      ])
      .select();
    setBookmarks((b) => [...b, ...data]);
  };

  // --- DELETE PAGE / BOOKMARK ---
  const deletePage = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this report page?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("report_pages").delete().eq("id", id);
    if (!error) {
      setPages((prev) => prev.filter((p) => p.id !== id));
      if (selectedPageId === id) setSelectedPageId(null);
    } else {
      console.error("Error deleting page:", error);
    }
  };

  const deleteBookmark = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this bookmark?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("report_page_bookmarks")
      .delete()
      .eq("id", id);
    if (!error) {
      setBookmarks((prev) => prev.filter((b) => b.id !== id));
    } else {
      console.error("Error deleting bookmark:", error);
    }
  };

  // --- UI ---
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12">
      <h1 className="text-3xl font-bold capitalize">
        Manage {slug.replace("-", " ")} Report Content
      </h1>

      {/* --- CONTENT BLOCKS --- */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Content Blocks</h2>
        {blocks.map((b) => (
          <div key={b.id} className="p-4 border rounded space-y-3 mb-6">
            <input
              className="w-full border rounded p-2 font-semibold"
              value={b.title || ""}
              onChange={(e) =>
                setBlocks((prev) =>
                  prev.map((x) => (x.id === b.id ? { ...x, title: e.target.value } : x))
                )
              }
              onBlur={(e) => updateRow("content_blocks", b.id, "title", e.target.value)}
            />
            <ReactQuill
              theme="snow"
              value={b.body || ""}
              onChange={(val) =>
                setBlocks((prev) =>
                  prev.map((x) => (x.id === b.id ? { ...x, body: val } : x))
                )
              }
              onBlur={() => updateRow("content_blocks", b.id, "body", b.body)}
            />

            {/* Image Upload */}
            <div className="flex items-center space-x-4 mt-2">
              {b.image_url ? (
                <div className="flex items-center space-x-2">
                  <img
                    src={b.image_url}
                    alt={b.title}
                    className="w-24 h-16 object-cover rounded"
                  />
                  <button
                    onClick={() =>
                      handleImageDelete("content_blocks", b.id, b.image_url, setBlocks)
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
                  onChange={(e) =>
                    e.target.files?.[0] &&
                    handleImageUpload("content_blocks", b.id, e.target.files[0], setBlocks)
                  }
                />
              )}
            </div>
          </div>
        ))}
      </section>

      {/* --- REPORT PAGES --- */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Report Pages</h2>
          <button
            onClick={addPage}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            + Add Page
          </button>
        </div>
        {pages.map((p) => (
          <div key={p.id} className="p-4 border rounded mb-4 space-y-2">
            <div className="flex justify-between items-center">
              <input
                className="w-full border rounded p-2"
                value={p.title || ""}
                onChange={(e) =>
                  setPages((prev) =>
                    prev.map((x) => (x.id === p.id ? { ...x, title: e.target.value } : x))
                  )
                }
                onBlur={(e) => updateRow("report_pages", p.id, "title", e.target.value)}
              />
              <button
                onClick={() => deletePage(p.id)}
                className="ml-3 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>

            <ReactQuill
              theme="snow"
              value={p.description || ""}
              onChange={(val) =>
                setPages((prev) =>
                  prev.map((x) => (x.id === p.id ? { ...x, description: val } : x))
                )
              }
              onBlur={() => updateRow("report_pages", p.id, "description", p.description)}
            />

            {/* Image Upload */}
            <div className="flex items-center space-x-4 mt-2">
              {p.image_url ? (
                <div className="flex items-center space-x-2">
                  <img
                    src={p.image_url}
                    alt={p.title}
                    className="w-24 h-16 object-cover rounded"
                  />
                  <button
                    onClick={() =>
                      handleImageDelete("report_pages", p.id, p.image_url, setPages)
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
                  onChange={(e) =>
                    e.target.files?.[0] &&
                    handleImageUpload("report_pages", p.id, e.target.files[0], setPages)
                  }
                />
              )}
            </div>
          </div>
        ))}
      </section>

      {/* --- BOOKMARKS --- */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Report Page Bookmarks</h2>
          <button
            onClick={addBookmark}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            + Add Bookmark
          </button>
        </div>

        <select
          value={selectedPageId || ""}
          onChange={(e) => setSelectedPageId(e.target.value)}
          className="border p-2 rounded mb-4 w-full"
        >
          <option value="">-- Select Page --</option>
          {pages.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>

        {bookmarks.map((b) => (
          <div key={b.id} className="p-4 border rounded mb-4 space-y-2">
            <div className="flex justify-between items-center">
              <input
                className="w-full border rounded p-2"
                value={b.title || ""}
                onChange={(e) =>
                  setBookmarks((prev) =>
                    prev.map((x) => (x.id === b.id ? { ...x, title: e.target.value } : x))
                  )
                }
                onBlur={(e) =>
                  updateRow("report_page_bookmarks", b.id, "title", e.target.value)
                }
              />
              <button
                onClick={() => deleteBookmark(b.id)}
                className="ml-3 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>

            <ReactQuill
              theme="snow"
              value={b.description || ""}
              onChange={(val) =>
                setBookmarks((prev) =>
                  prev.map((x) => (x.id === b.id ? { ...x, description: val } : x))
                )
              }
              onBlur={() =>
                updateRow("report_page_bookmarks", b.id, "description", b.description)
              }
            />

            {/* Image Upload */}
            <div className="flex items-center space-x-4 mt-2">
              {b.image_url ? (
                <div className="flex items-center space-x-2">
                  <img
                    src={b.image_url}
                    alt={b.title}
                    className="w-24 h-16 object-cover rounded"
                  />
                  <button
                    onClick={() =>
                      handleImageDelete(
                        "report_page_bookmarks",
                        b.id,
                        b.image_url,
                        setBookmarks
                      )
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
                  onChange={(e) =>
                    e.target.files?.[0] &&
                    handleImageUpload(
                      "report_page_bookmarks",
                      b.id,
                      e.target.files[0],
                      setBookmarks
                    )
                  }
                />
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default AdminReportTemplate;
