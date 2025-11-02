// src/pages/admin/contentblocks/AboutContent.jsx
import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css"; // 🧊 full toolbar (Word-style)

function AboutContent() {
  const [blocks, setBlocks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Quill toolbar configuration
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

  // 🔹 Fetch content blocks + employees
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [
        { data: aboutData, error: aboutError },
        { data: partnersData, error: partnersError },
        { data: employeeData, error: empError },
      ] = await Promise.all([
        supabase.from("content_blocks").select("id, key, title, body, image_url").like("key", "about_%").order("key"),
        supabase.from("content_blocks").select("id, key, title, body, image_url").like("key", "partners_%").order("key"),
        supabase.from("employees").select("*").order("order_index", { ascending: true }),
      ]);

      if (!aboutError && !partnersError) {
        setBlocks([...(aboutData || []), ...(partnersData || [])]);
      }
      if (!empError) setEmployees(employeeData || []);
      setLoading(false);
    };

    fetchData();
  }, []);

  const saveBlock = async (id, updates) =>
    supabase.from("content_blocks").update(updates).eq("id", id);

  const updateEmployee = async (id, field, value) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, [field]: value } : emp))
    );
    await supabase.from("employees").update({ [field]: value }).eq("id", id);
  };

  const addEmployee = async () => {
    const { data, error } = await supabase
      .from("employees")
      .insert([{ name: "New Employee", title: "Role Title", bio: "", order_index: employees.length + 1 }])
      .select();
    if (!error && data?.length) setEmployees((prev) => [...prev, data[0]]);
  };

  const deleteEmployee = async (id) => {
    await supabase.from("employees").delete().eq("id", id);
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  const handleImageUpload = async (file, empId) => {
    if (!file) return;
    const fileExt = file.name.split(".").pop();
    const fileName = `${empId}-${Date.now()}.${fileExt}`;
    const filePath = `employees/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("website-assets")
      .upload(filePath, file);

    if (uploadError) {
      console.error("Upload error:", uploadError);
      alert("Error uploading image.");
      return;
    }

    const { data: publicUrlData } = supabase.storage
      .from("website-assets")
      .getPublicUrl(filePath);

    const publicUrl = publicUrlData.publicUrl;
    await updateEmployee(empId, "image_url", publicUrl);
  };

  // 🔹 Partner image upload handler
  const handlePartnerImageUpload = async (file, key) => {
    if (!file) return;
    const fileExt = file.name.split(".").pop();
    const fileName = `${key}-${Date.now()}.${fileExt}`;
    const filePath = `partners/${fileName}`;

    // Upload to Supabase Storage
    const { error: uploadError } = await supabase.storage
      .from("website-assets")
      .upload(filePath, file);

    if (uploadError) {
      console.error("Upload error:", uploadError);
      alert("Error uploading image.");
      return;
    }

    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from("website-assets")
      .getPublicUrl(filePath);
    const publicUrl = publicUrlData.publicUrl;

    // Update Supabase row
    await supabase
      .from("content_blocks")
      .update({ image_url: publicUrl })
      .eq("key", key);

    // Update local state
    setBlocks((prev) =>
      prev.map((b) => (b.key === key ? { ...b, image_url: publicUrl } : b))
    );
  };

  if (loading) return <p className="p-8">Loading content...</p>;

  return (
    <div className="p-8 space-y-12">
      <h1 className="text-3xl font-bold mb-6">About Page Management</h1>

      {/* --- ABOUT + PARTNERS CONTENT BLOCKS --- */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">About & Partner Sections</h2>
        <div className="space-y-6">
          {blocks.map((block) => (
            <div key={block.id} className="p-4 border rounded-lg bg-white shadow-sm">
              {/* Editable Title */}
              <div className="mb-3">
                <label className="text-sm text-gray-700 font-medium">Section Title:</label>
                <input
                  type="text"
                  className="w-full border rounded p-2 mt-1"
                  value={block.title || ""}
                  onChange={(e) => {
                    const newTitle = e.target.value;
                    setBlocks((prev) =>
                      prev.map((b) => (b.id === block.id ? { ...b, title: newTitle } : b))
                    );
                  }}
                  onBlur={(e) => saveBlock(block.id, { title: e.target.value })}
                />
              </div>

              {/* Body (Full Quill editor or text input) */}
              {block.key.includes("url") ? (
                <input
                  type="text"
                  className="w-full border rounded p-2 mt-2"
                  value={block.body || ""}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    setBlocks((prev) =>
                      prev.map((b) => (b.id === block.id ? { ...b, body: newValue } : b))
                    );
                  }}
                  onBlur={(e) => saveBlock(block.id, { body: e.target.value })}
                />
              ) : (
                <ReactQuill
                  theme="snow"
                  modules={quillModules}
                  className="bg-gray-50 mt-2 rounded-lg border border-gray-200"
                  value={block.body || ""}
                  onChange={(val) => {
                    setBlocks((prev) =>
                      prev.map((b) => (b.id === block.id ? { ...b, body: val } : b))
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
      </section>

      {/* --- PARTNER IMAGES MANAGEMENT --- */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Partner Images</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {["partners_logo_url", "partners_image_url"].map((key) => {
            const block = blocks.find((b) => b.key === key);
            if (!block) return null;

            return (
              <div key={key} className="p-6 bg-white rounded-lg shadow border">
                <h3 className="text-lg font-semibold mb-3">
                  {block.title || (key.includes("logo") ? "Partner Logo" : "Partner Image")}
                </h3>

                {block.image_url ? (
                  <img
                    src={block.image_url}
                    alt={block.title}
                    className="w-full max-h-64 object-contain mb-4 border rounded"
                  />
                ) : (
                  <p className="text-gray-500 mb-4 italic">No image uploaded.</p>
                )}

                <input
                  type="file"
                  accept="image/*"
                  className="mt-2 text-sm"
                  onChange={(e) => handlePartnerImageUpload(e.target.files[0], key)}
                />

                <button
                  onClick={async () => {
                    if (confirm("Delete this image?")) {
                      await supabase
                        .from("content_blocks")
                        .update({ image_url: null })
                        .eq("key", key);
                      setBlocks((prev) =>
                        prev.map((b) => (b.key === key ? { ...b, image_url: null } : b))
                      );
                    }
                  }}
                  className="mt-3 bg-red-500 text-white px-3 py-1.5 rounded hover:bg-red-600 transition"
                >
                  Delete Image
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* --- EMPLOYEES MANAGEMENT --- */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 flex justify-between items-center">
          Leadership Team
          <button
            onClick={addEmployee}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            + Add Employee
          </button>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {employees.map((emp) => (
            <div key={emp.id} className="p-6 bg-white rounded-lg shadow border flex flex-col justify-between">
              <div>
                {/* Profile Image */}
                <div className="flex flex-col items-center mb-4">
                  <img
                    src={emp.image_url || "/src/assets/team/placeholder.jpg"}
                    alt={emp.name}
                    className="w-24 h-24 rounded-full object-cover shadow mb-2"
                  />
                  <label className="text-sm text-gray-600">Change Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="mt-2 text-sm"
                    onChange={(e) => handleImageUpload(e.target.files[0], emp.id)}
                  />
                </div>

                <input
                  type="text"
                  className="w-full border rounded p-2 mb-2"
                  value={emp.name || ""}
                  onChange={(e) => updateEmployee(emp.id, "name", e.target.value)}
                  placeholder="Employee Name"
                />
                <input
                  type="text"
                  className="w-full border rounded p-2 mb-2"
                  value={emp.title || ""}
                  onChange={(e) => updateEmployee(emp.id, "title", e.target.value)}
                  placeholder="Title"
                />

                <label className="block text-sm text-gray-600 mb-1">Bio:</label>
                <ReactQuill
                  theme="snow"
                  modules={quillModules}
                  className="bg-gray-50 rounded-lg border border-gray-200"
                  value={emp.bio || ""}
                  onChange={(val) => updateEmployee(emp.id, "bio", val)}
                />
              </div>

              <button
                onClick={() => deleteEmployee(emp.id)}
                className="mt-4 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutContent;
