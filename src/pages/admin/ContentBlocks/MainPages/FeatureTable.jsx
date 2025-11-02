import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";
import { Trash2, ArrowUp, ArrowDown } from "lucide-react";

function FeatureTable() {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newFeature, setNewFeature] = useState({
    category: "",
    feature: "",
    foundation_enabled: false,
    insight_enabled: false,
    intelligence_enabled: false,
  });

  useEffect(() => {
    fetchFeatures();
  }, []);

  const fetchFeatures = async () => {
    const { data, error } = await supabase
      .from("feature_comparison")
      .select("*")
      .order("order_index", { ascending: true });

    if (error) console.error("❌ Error fetching features:", error);
    else setFeatures(data || []);
  };

  const handleUpdate = async (id, updates) => {
    setFeatures((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...updates } : f))
    );
    const { error } = await supabase
      .from("feature_comparison")
      .update(updates)
      .eq("id", id);
    if (error) console.error("❌ Update failed:", error);
  };

  const handleAdd = async () => {
    setLoading(true);
    const { error } = await supabase.from("feature_comparison").insert([
      {
        ...newFeature,
        order_index: features.length + 1,
      },
    ]);
    if (error) console.error("❌ Insert failed:", error);
    else {
      setNewFeature({
        category: "",
        feature: "",
        foundation_enabled: false,
        insight_enabled: false,
        intelligence_enabled: false,
      });
      fetchFeatures();
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this feature?")) return;
    setLoading(true);
    const { error } = await supabase.from("feature_comparison").delete().eq("id", id);
    if (error) console.error("❌ Delete failed:", error);
    else setFeatures((prev) => prev.filter((f) => f.id !== id));
    setLoading(false);
  };

  // --- REORDER FEATURE ROWS ---
  const moveFeature = async (id, direction) => {
    const index = features.findIndex((f) => f.id === id);
    if (index < 0) return;

    const newFeatures = [...features];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newFeatures.length) return;

    // swap locally
    [newFeatures[index], newFeatures[targetIndex]] = [
      newFeatures[targetIndex],
      newFeatures[index],
    ];

    // update order_index values sequentially
    const reordered = newFeatures.map((f, i) => ({
      ...f,
      order_index: i + 1,
    }));

    setFeatures(reordered);

    // persist to Supabase
    for (const f of reordered) {
      await supabase
        .from("feature_comparison")
        .update({ order_index: f.order_index })
        .eq("id", f.id);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Manage Feature Comparison</h1>

      <table className="w-full border-collapse border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Category</th>
            <th className="border p-2">Feature</th>
            <th className="border p-2">Foundation</th>
            <th className="border p-2">Insight</th>
            <th className="border p-2">Intelligence</th>
            <th className="border p-2 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {features.map((f, idx) => (
            <tr key={f.id} className="hover:bg-gray-50">
              {/* Editable text fields */}
              <td className="border p-2">
                <input
                  type="text"
                  value={f.category || ""}
                  onChange={(e) =>
                    setFeatures((prev) =>
                      prev.map((r) =>
                        r.id === f.id ? { ...r, category: e.target.value } : r
                      )
                    )
                  }
                  onBlur={(e) => handleUpdate(f.id, { category: e.target.value })}
                  className="w-full border rounded px-2 py-1"
                />
              </td>
              <td className="border p-2">
                <input
                  type="text"
                  value={f.feature || ""}
                  onChange={(e) =>
                    setFeatures((prev) =>
                      prev.map((r) =>
                        r.id === f.id ? { ...r, feature: e.target.value } : r
                      )
                    )
                  }
                  onBlur={(e) => handleUpdate(f.id, { feature: e.target.value })}
                  className="w-full border rounded px-2 py-1"
                />
              </td>

              {/* Checkboxes */}
              <td className="border p-2 text-center">
                <input
                  type="checkbox"
                  checked={!!f.foundation_enabled}
                  onChange={(e) =>
                    handleUpdate(f.id, { foundation_enabled: e.target.checked })
                  }
                />
              </td>
              <td className="border p-2 text-center">
                <input
                  type="checkbox"
                  checked={!!f.insight_enabled}
                  onChange={(e) =>
                    handleUpdate(f.id, { insight_enabled: e.target.checked })
                  }
                />
              </td>
              <td className="border p-2 text-center">
                <input
                  type="checkbox"
                  checked={!!f.intelligence_enabled}
                  onChange={(e) =>
                    handleUpdate(f.id, { intelligence_enabled: e.target.checked })
                  }
                />
              </td>

              <td className="border p-2 text-center flex justify-center space-x-2">
                <button
                  onClick={() => moveFeature(f.id, "up")}
                  disabled={idx === 0}
                  className="text-gray-600 hover:text-black"
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  onClick={() => moveFeature(f.id, "down")}
                  disabled={idx === features.length - 1}
                  className="text-gray-600 hover:text-black"
                >
                  <ArrowDown size={16} />
                </button>
                <button
                  onClick={() => handleDelete(f.id)}
                  className="text-red-600 hover:text-red-800 flex items-center"
                >
                  <Trash2 size={16} className="mr-1" /> Delete
                </button>
              </td>
            </tr>
          ))}

          {/* Add new row */}
          <tr className="bg-gray-50">
            <td className="border p-2">
              <input
                className="border px-2 w-full rounded py-1"
                placeholder="Category"
                value={newFeature.category}
                onChange={(e) =>
                  setNewFeature({ ...newFeature, category: e.target.value })
                }
              />
            </td>
            <td className="border p-2">
              <input
                className="border px-2 w-full rounded py-1"
                placeholder="Feature"
                value={newFeature.feature}
                onChange={(e) =>
                  setNewFeature({ ...newFeature, feature: e.target.value })
                }
              />
            </td>
            <td className="border p-2 text-center">
              <input
                type="checkbox"
                checked={!!newFeature.foundation_enabled}
                onChange={(e) =>
                  setNewFeature({
                    ...newFeature,
                    foundation_enabled: e.target.checked,
                  })
                }
              />
            </td>
            <td className="border p-2 text-center">
              <input
                type="checkbox"
                checked={!!newFeature.insight_enabled}
                onChange={(e) =>
                  setNewFeature({
                    ...newFeature,
                    insight_enabled: e.target.checked,
                  })
                }
              />
            </td>
            <td className="border p-2 text-center">
              <input
                type="checkbox"
                checked={!!newFeature.intelligence_enabled}
                onChange={(e) =>
                  setNewFeature({
                    ...newFeature,
                    intelligence_enabled: e.target.checked,
                  })
                }
              />
            </td>
            <td className="border p-2 text-center">
              <button
                disabled={loading}
                onClick={handleAdd}
                className="text-blue-600 hover:text-blue-800"
              >
                {loading ? "Adding..." : "Add"}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default FeatureTable;
