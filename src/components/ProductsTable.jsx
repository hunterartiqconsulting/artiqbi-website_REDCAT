import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Check, X } from "lucide-react";

function ProductsTable() {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    const fetchFeatures = async () => {
      const { data, error } = await supabase
        .from("feature_comparison")
        .select("*")
        .order("order_index", { ascending: true });

      if (!error) setFeatures(data || []);
    };
    fetchFeatures();
  }, []);

  const grouped = features.reduce((acc, f) => {
    const cat = f.category || "General";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(f);
    return acc;
  }, {});

  const normalize = (val) => {
    if (typeof val === "string") {
      const v = val.trim().toLowerCase();
      if (v === "true") return true;
      if (v === "false") return false;
      return val;
    }
    return val;
  };

    const renderValue = (val) => {
    const v = normalize(val);

    // Tick (✓)
    if (v === true)
      return (
        <Check
          className="text-white mx-auto w-6 h-6 stroke-[3]"
          strokeWidth={3}
        />
      );

    // Cross (✗)
    if (v === false)
      return (
        <X
          className="text-white/70 mx-auto w-5 h-5 stroke-[3]"
          strokeWidth={3}
        />
      );

    // Text values (like numbers or notes)
    if (typeof v === "string" && v.trim() !== "")
      return <span className="text-white text-base font-medium">{v}</span>;

    return null;
  };


  return (
    <div id="features" className="mt-20">
      {/* ---------------- Desktop Table ---------------- */}
      <div className="hidden md:flex justify-center">
        <div className="overflow-x-auto w-full max-w-7xl">
          <table className="table-auto border-collapse w-full shadow-lg text-base">
            <thead className="sticky top-0 z-10">
              <tr>
                <th className="border px-6 py-4 bg-gray-100 text-left text-gray-800 text-lg font-semibold">
                  Feature
                </th>

                {/* Insight column */}
                <th className="border px-6 py-4 bg-blue-500/80 text-center text-white text-lg font-semibold">
                  Insight
                </th>

                {/* Intelligence column with Most Popular */}
<th className="border px-6 py-4 bg-[#0a1f44]/95 text-center text-white text-lg font-semibold">
                  Intelligence{" "}
                  <span className="ml-1 text-xs bg-white/20 text-white px-2 py-0.5 rounded-full font-medium">
                    Most Popular
                  </span>
                </th>
              </tr>
            </thead>

            <tbody>
              {Object.keys(grouped).map((category) => (
                <>
                  {/* Category Header Row */}
                  <tr key={`${category}-header`}>
                    <td
                      colSpan={3}
                      className="bg-gray-50 font-bold text-gray-700 px-6 py-3 text-base"
                    >
                      {category}
                    </td>
                  </tr>

                  {/* Feature Rows */}
                  {grouped[category].map((f) => (
                    <tr key={f.id} className="hover:opacity-90 transition">
                      <td className="border px-6 py-3 text-gray-800 bg-white text-base">
                        {f.feature}
                      </td>

                      <td className="border px-6 py-3 bg-blue-500/80 text-center">
                        {renderValue(f.insight_enabled)}
                      </td>

<td className="border px-6 py-3 bg-[#0a1f44]/95 text-center">
                        {renderValue(f.intelligence_enabled)}
                      </td>
                    </tr>
                  ))}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---------------- Mobile Cards ---------------- */}
      <div className="md:hidden space-y-6 mt-8">
        {["Insight", "Intelligence"].map((plan) => (
          <div
            key={plan}
            className={`border rounded-lg shadow-md p-5 ${
              plan === "Intelligence"
                ? "bg-[#0a1f44]/95 text-white border-[#0b214b]"
                : "bg-blue-500/80 text-white border-blue-600"
            }`}
          >
            <h3 className="text-xl font-bold mb-4 flex justify-between items-center">
              {plan}
              {plan === "Intelligence" && (
                <span className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">
                  Most Popular
                </span>
              )}
            </h3>

            {Object.keys(grouped).map((category) => (
              <div key={category} className="mb-4">
                <p className="font-semibold mb-2 text-base">{category}</p>
                <ul className="space-y-2">
                  {grouped[category].map((f) => {
                    const raw =
                      plan === "Insight"
                        ? f.insight_enabled
                        : f.intelligence_enabled;
                    return (
                      <li
                        key={f.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span>{f.feature}</span>
                        {renderValue(raw)}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsTable;
