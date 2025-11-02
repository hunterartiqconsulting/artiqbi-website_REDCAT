// src/pages/admin/ContentBlocks/Foundation_Report.jsx
import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";

function Foundation_ReportContent() {
  const [pages, setPages] = useState([]);
  const [reportId, setReportId] = useState(null);
  const [blocks, setBlocks] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [selectedPageId, setSelectedPageId] = useState(null);

  // --- SET DEFAULT SELECTED PAGE ---
  useEffect(() => {
    if (pages.length > 0) {
      setSelectedPageId(pages[0].id);
    }
  }, [pages]);

  // --- FETCH BOOKMARKS FOR SELECTED PAGE ---
  useEffect(() => {
    if (!selectedPageId) return;
    const fetchBookmarks = async () => {
      const { data, error } = await supabase
        .from("report_page_bookmarks")
        .select("*")
        .eq("report_page_id", selectedPageId)
        .order("order_index", { ascending: true });

      if (error) console.error("Error fetching bookmarks:", error);
      else setBookmarks(data || []);
    };
    fetchBookmarks();
  }, [selectedPageId]);

  // --- FETCH REPORT ID (foundationreport) ---
  useEffect(() => {
    const fetchReportId = async () => {
      const { data: report, error } = await supabase
        .from("reports")
        .select("id")
        .eq("slug", "foundation-report")   // ✅ must match DB slug
        .single();

      if (error) {
        console.error("Error fetching Foundation report:", error);
      } else {
        setReportId(report.id);
      }
    };
    fetchReportId();
  }, []);

  // --- FETCH REPORT PAGES ---
  useEffect(() => {
    if (!reportId) return;
    const fetchPages = async () => {
      const { data, error } = await supabase
        .from("report_pages")
        .select("*")
        .eq("report_id", reportId)
        .order("order_index", { ascending: true });

      if (error) console.error("Error fetching report pages:", error);
      else setPages(data || []);
    };
    fetchPages();
  }, [reportId]);

  // --- FETCH CONTENT BLOCKS ---
  useEffect(() => {
    const fetchBlocks = async () => {
      const { data, error } = await supabase
        .from("content_blocks")
        .select("*")
        .like("key", "foundation_report_%")   // ✅ foundation_report_ prefix
        .order("order_index", { ascending: true });

      if (error) console.error("Error fetching content blocks:", error);
      else setBlocks(data || []);
    };
    fetchBlocks();
  }, []);

  // --- SAVE HELPERS ---
  const saveBlock = async (id, field, value) => {
    await supabase.from("content_blocks").update({ [field]: value }).eq("id", id);
  };

  const savePage = async (id, field, value) => {
    await supabase.from("report_pages").update({ [field]: value }).eq("id", id);
  };

  // --- FILE UPLOAD HELPERS ---
  const handleFileUpload = async (id, file, type = "page") => {
    const folder =
      type === "page"
        ? "report-pages"
        : type === "block"
        ? "report-blocks"
        : "report-bookmarks";

    const filePath = `${folder}/${id}-${Date.now()}-${file.name}`;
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

    if (type === "page") {
      await savePage(id, "image_url", publicUrl);
      setPages((prev) =>
        prev.map((p) => (p.id === id ? { ...p, image_url: publicUrl } : p))
      );
    } else if (type === "block") {
      await saveBlock(id, "image_url", publicUrl);
      setBlocks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, image_url: publicUrl } : b))
      );
    } else {
      await supabase
        .from("report_page_bookmarks")
        .update({ image_url: publicUrl })
        .eq("id", id);
      setBookmarks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, image_url: publicUrl } : b))
      );
    }
  };

  const handleDeleteImage = async (id, imageUrl, type = "page") => {
    try {
      if (!imageUrl) return;

      if (imageUrl.includes("/storage/v1/object/public/website-assets/")) {
        const url = new URL(imageUrl);
        const filePath = url.pathname.split(
          "/storage/v1/object/public/website-assets/"
        )[1];
        if (filePath) {
          await supabase.storage.from("website-assets").remove([filePath]);
        }
      }

      if (type === "page") {
        await savePage(id, "image_url", null);
        setPages((prev) =>
          prev.map((p) => (p.id === id ? { ...p, image_url: null } : p))
        );
      } else if (type === "block") {
        await saveBlock(id, "image_url", null);
        setBlocks((prev) =>
          prev.map((b) => (b.id === id ? { ...b, image_url: null } : b))
        );
      } else {
        await supabase
          .from("report_page_bookmarks")
          .update({ image_url: null })
          .eq("id", id);
        setBookmarks((prev) =>
          prev.map((b) => (b.id === id ? { ...b, image_url: null } : b))
        );
      }
    } catch (err) {
      console.error("❌ Error deleting image:", err, imageUrl);
    }
  };

  // --- DELETE / REORDER HELPERS ---
  const deletePage = async (id) => {
    await supabase.from("report_pages").delete().eq("id", id);
    setPages((prev) => prev.filter((p) => p.id !== id));
  };

  const movePage = async (id, direction) => {
    const index = pages.findIndex((p) => p.id === id);
    if (index < 0) return;

    const newPages = [...pages];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newPages.length) return;

    [newPages[index], newPages[targetIndex]] = [
      newPages[targetIndex],
      newPages[index],
    ];

    const reordered = newPages.map((p, i) => ({
      ...p,
      order_index: i + 1,
    }));
    setPages(reordered);

    for (const p of reordered) {
      await supabase
        .from("report_pages")
        .update({ order_index: p.order_index })
        .eq("id", p.id);
    }
  };

  const deleteBookmark = async (id) => {
    await supabase.from("report_page_bookmarks").delete().eq("id", id);
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  const moveBookmark = async (id, direction) => {
    const index = bookmarks.findIndex((b) => b.id === id);
    if (index < 0) return;

    const newBookmarks = [...bookmarks];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newBookmarks.length) return;

    [newBookmarks[index], newBookmarks[targetIndex]] = [
      newBookmarks[targetIndex],
      newBookmarks[index],
    ];

    const reordered = newBookmarks.map((b, i) => ({
      ...b,
      order_index: i + 1,
    }));
    setBookmarks(reordered);

    for (const b of reordered) {
      await supabase
        .from("report_page_bookmarks")
        .update({ order_index: b.order_index })
        .eq("id", b.id);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12">
      <h1 className="text-3xl font-bold">Manage Foundation Report Content</h1>

      {/* --- CONTENT BLOCKS --- */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Content Blocks</h2>
        <div className="space-y-6">
          {blocks.map((block) => (
            <div key={block.id} className="p-4 border rounded space-y-3">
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
                onBlur={(e) => saveBlock(block.id, "title", e.target.value)}
                className="w-full border rounded p-2 font-semibold"
                placeholder="Block Title"
              />
              <textarea
                value={block.body || ""}
                onChange={(e) =>
                  setBlocks((prev) =>
                    prev.map((b) =>
                      b.id === block.id ? { ...b, body: e.target.value } : b
                    )
                  )
                }
                onBlur={(e) => saveBlock(block.id, "body", e.target.value)}
                className="w-full border rounded p-2"
                rows={3}
                placeholder="Block Body"
              />
              <div className="flex items-center space-x-4">
                {block.image_url ? (
                  <div className="flex items-center space-x-2">
                    <img
                      src={block.image_url}
                      alt={block.title}
                      className="w-24 h-16 object-cover rounded"
                    />
                    <button
                      onClick={() =>
                        handleDeleteImage(block.id, block.image_url, "block")
                      }
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                ) : (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleFileUpload(block.id, e.target.files[0], "block");
                      }
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- REPORT PAGES --- */}
      <section>
        <h2 className="text-2xl font-bold mb-4 flex justify-between items-center">
          Report Pages
          <button
            onClick={() =>
              supabase
                .from("report_pages")
                .insert([
                  {
                    report_id: reportId,
                    title: "New Page",
                    description: "",
                    image_url: "",
                    order_index: pages.length + 1,
                    is_published: true,
                  },
                ])
                .select()
                .then(({ data }) => setPages((prev) => [...prev, ...data]))
            }
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            + Add Page
          </button>
        </h2>
        <div className="space-y-6">
          {pages.map((page) => (
            <div key={page.id} className="p-4 border rounded space-y-2">
              <input
                type="text"
                value={page.title || ""}
                onChange={(e) =>
                  setPages((prev) =>
                    prev.map((p) =>
                      p.id === page.id ? { ...p, title: e.target.value } : p
                    )
                  )
                }
                onBlur={(e) => savePage(page.id, "title", e.target.value)}
                className="w-full border rounded p-2"
              />
              <textarea
                value={page.description || ""}
                onChange={(e) =>
                  setPages((prev) =>
                    prev.map((p) =>
                      p.id === page.id
                        ? { ...p, description: e.target.value }
                        : p
                    )
                  )
                }
                onBlur={(e) => savePage(page.id, "description", e.target.value)}
                className="w-full border rounded p-2"
                rows={2}
              />
              <div className="flex items-center space-x-4">
                {page.image_url ? (
                  <div className="flex items-center space-x-2">
                    <img
                      src={page.image_url}
                      alt={page.title}
                      className="w-24 h-16 object-cover rounded"
                    />
                    <button
                      onClick={() =>
                        handleDeleteImage(page.id, page.image_url, "page")
                      }
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                ) : (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleFileUpload(page.id, e.target.files[0], "page");
                      }
                    }}
                  />
                )}
              </div>

              <div className="flex space-x-2 mt-2">
                <button
                  onClick={() => movePage(page.id, "up")}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  ▲
                </button>
                <button
                  onClick={() => movePage(page.id, "down")}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  ▼
                </button>
                <button
                  onClick={() => deletePage(page.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete Page
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- REPORT PAGE BOOKMARKS --- */}
      <section>
        <h2 className="text-2xl font-bold mb-4 flex justify-between items-center">
          Report Page Bookmarks
          <button
            onClick={() => {
              if (!selectedPageId) {
                console.error("⚠️ No page selected for bookmark");
                return;
              }
              supabase
                .from("report_page_bookmarks")
                .insert([
                  {
                    report_page_id: selectedPageId,
                    title: "New Bookmark",
                    description: "",
                    image_url: "",
                    order_index: bookmarks.length + 1,
                    is_published: true,
                  },
                ])
                .select()
                .then(({ data, error }) => {
                  if (error) console.error("Error inserting bookmark:", error);
                  else setBookmarks((prev) => [...prev, ...data]);
                });
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            + Add Bookmark
          </button>
        </h2>

        {/* Page selector */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select a report page to view its bookmarks
          </label>
          <select
            value={selectedPageId || ""}
            onChange={(e) => setSelectedPageId(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">-- Select a page --</option>
            {pages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-6">
          {bookmarks.map((bm) => (
            <div key={bm.id} className="p-4 border rounded space-y-2">
              <input
                type="text"
                value={bm.title || ""}
                onChange={(e) =>
                  setBookmarks((prev) =>
                    prev.map((b) =>
                      b.id === bm.id ? { ...b, title: e.target.value } : b
                    )
                  )
                }
                onBlur={async (e) => {
                  await supabase
                    .from("report_page_bookmarks")
                    .update({ title: e.target.value })
                    .eq("id", bm.id);
                }}
                className="w-full border rounded p-2"
              />

              <textarea
                value={bm.description || ""}
                onChange={(e) =>
                  setBookmarks((prev) =>
                    prev.map((b) =>
                      b.id === bm.id ? { ...b, description: e.target.value } : b
                    )
                  )
                }
                onBlur={async (e) => {
                  await supabase
                    .from("report_page_bookmarks")
                    .update({ description: e.target.value })
                    .eq("id", bm.id);
                }}
                className="w-full border rounded p-2"
                rows={2}
              />

              <div className="flex items-center space-x-4">
                {bm.image_url ? (
                  <div className="flex items-center space-x-2">
                    <img
                      src={bm.image_url}
                      alt={bm.title}
                      className="w-24 h-16 object-cover rounded"
                    />
                    <button
                      onClick={() =>
                        handleDeleteImage(bm.id, bm.image_url, "bookmark")
                      }
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                ) : (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleFileUpload(bm.id, e.target.files[0], "bookmark");
                      }
                    }}
                  />
                )}
              </div>

              <div className="flex space-x-2 mt-2">
                <button
                  onClick={() => moveBookmark(bm.id, "up")}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  ▲
                </button>
                <button
                  onClick={() => moveBookmark(bm.id, "down")}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  ▼
                </button>
                <button
                  onClick={() => deleteBookmark(bm.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete Bookmark
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Foundation_ReportContent;
