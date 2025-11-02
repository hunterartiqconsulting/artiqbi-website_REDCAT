import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

function TestimonialsAdmin() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    id: null,
    company: "",
    quote: "",
    avatar_url: "",
    file: null,
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) console.error(error);
    else setTestimonials(data || []);
    setLoading(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // --- FILE UPLOAD ---
  const handleFileUpload = async (id, file) => {
    const filePath = `testimonials/${id}-${Date.now()}-${file.name}`;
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

    await supabase
      .from("testimonials")
      .update({ avatar_url: publicUrl })
      .eq("id", id);

    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, avatar_url: publicUrl } : t))
    );
  };

  // --- DELETE IMAGE ---
  const handleDeleteImage = async (id, imageUrl) => {
    try {
      const bucket = "website-assets";
      const publicPrefix = `/storage/v1/object/public/${bucket}/`;

      if (!imageUrl.includes(publicPrefix)) {
        console.error("❌ Could not extract file path from URL:", imageUrl);
        return;
      }

      const filePath = imageUrl.split(publicPrefix)[1];
      if (!filePath) return;

      const { error: removeError } = await supabase
        .storage
        .from(bucket)
        .remove([filePath]);

      if (removeError) {
        console.error("❌ Error removing file:", removeError);
        return;
      }

      await supabase
        .from("testimonials")
        .update({ avatar_url: null })
        .eq("id", id);

      setTestimonials((prev) =>
        prev.map((t) => (t.id === id ? { ...t, avatar_url: null } : t))
      );
    } catch (err) {
      console.error("❌ Unexpected error deleting image:", err);
    }
  };

  // --- ADD / UPDATE ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    let avatarUrl = form.avatar_url;

    if (form.file) {
      const file = form.file;
      const filePath = `testimonials/${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("website-assets")
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        console.error("Upload error:", uploadError);
        return;
      }

      const { data: publicData } = supabase.storage
        .from("website-assets")
        .getPublicUrl(filePath);

      avatarUrl = publicData?.publicUrl || "";
    }

    if (form.id) {
      await supabase
        .from("testimonials")
        .update({
          company: form.company,
          quote: form.quote,
          avatar_url: avatarUrl,
        })
        .eq("id", form.id);
    } else {
      await supabase
        .from("testimonials")
        .insert([
          {
            company: form.company,
            quote: form.quote,
            avatar_url: avatarUrl,
          },
        ]);
    }

    setForm({ id: null, company: "", quote: "", avatar_url: "", file: null });
    fetchTestimonials();
  };

  const handleEdit = (t) => {
    setForm(t);
  };

  const handleDelete = async (id) => {
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) console.error(error);
    else setTestimonials((prev) => prev.filter((t) => t.id !== id));
  };

  // --- UI ---
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Manage Testimonials</h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-50 p-6 rounded-lg shadow mb-10 grid gap-4"
      >
        <input
          type="text"
          name="company"
          placeholder="Company"
          value={form.company}
          onChange={handleChange}
          className="border rounded px-4 py-2"
          required
        />

        <textarea
          name="quote"
          placeholder="Testimonial Message"
          value={form.quote}
          onChange={handleChange}
          className="border rounded px-4 py-2"
          required
        />

        {/* Avatar Upload */}
        {form.avatar_url ? (
          <div className="flex items-center space-x-4">
            <img
              src={form.avatar_url}
              alt="Preview"
              className="w-16 h-16 object-cover rounded-full"
            />
            <button
              type="button"
              onClick={() => setForm({ ...form, avatar_url: "" })}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ) : (
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                setForm({ ...form, file: e.target.files[0] });
              }
            }}
          />
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          {form.id ? "Update Testimonial" : "Add Testimonial"}
        </button>
      </form>

      {/* TESTIMONIAL LIST */}
      {loading ? (
        <p>Loading testimonials…</p>
      ) : (
        <div className="grid gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="p-6 bg-white rounded-lg shadow space-y-4">
              <p className="text-gray-800 mb-2">“{t.quote}”</p>
              {t.company && (
                <p className="text-sm text-gray-600">@ {t.company}</p>
              )}

              <div className="flex items-center space-x-4">
                {t.avatar_url ? (
                  <div className="flex items-center space-x-2">
                    <img
                      src={t.avatar_url}
                      alt={t.company}
                      className="w-16 h-16 object-cover rounded-full"
                    />
                    <button
                      onClick={() => handleDeleteImage(t.id, t.avatar_url)}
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
                      if (e.target.files?.[0]) {
                        handleFileUpload(t.id, e.target.files[0]);
                      }
                    }}
                  />
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(t)}
                  className="px-3 py-1 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TestimonialsAdmin;
