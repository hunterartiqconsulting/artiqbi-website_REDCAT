import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import ProductsTable from "../components/ProductsTable";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

function Products() {
  const [sections, setSections] = useState({
    builtToScale: { title: "", body: "" },
  });

  useEffect(() => {
    const fetchSections = async () => {
      const { data, error } = await supabase
        .from("content_blocks")
        .select("key, body")
        .in("key", [
          "products_built_to_scale_title",
          "products_built_to_scale",
        ]);

      if (!error && data) {
        const mapped = {};
        data.forEach((block) => (mapped[block.key] = block.body));

        setSections({
          builtToScale: {
            title:
              mapped["products_built_to_scale_title"] || "Built to Scale With You",
            body:
              mapped["products_built_to_scale"] ||
              "<p>Whether you’re running one store or hundreds, Artiq grows with your business — adapting to your structure, systems, and ambitions.</p>",
          },
        });
      }
    };

    fetchSections();
  }, []);

  const renderFeatures = (features, color = "blue") =>
    features.map((item, idx) => (
      <li key={idx} className="flex items-start space-x-2">
        <Check className={`w-5 h-5 text-${color}-600 mt-1 stroke-[3]`} />
        <span>{item}</span>
      </li>
    ));

  return (
    <div id="top" className="min-h-screen bg-gray-50">
      {/* -------------------- HERO SECTION -------------------- */}
      <section className="w-full bg-gradient-to-b from-[#0a1f44] via-[#112b5a] to-[#1a3d80] text-white py-40 px-6 md:px-20">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">
            Smarter Reporting. Sharper Decisions.
          </h1>
          <div className="text-lg leading-relaxed max-w-3xl mx-auto [&_*]:text-white">
            <p>Enhanced Reporting For POS Providers</p>
          </div>
        </div>
      </section>
{/* -------------------- PLANS GRID ONLY -------------------- */}
<div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 py-24 px-6">
  {/* INSIGHT PLAN */}
  <div className="bg-white shadow-lg rounded-2xl flex flex-col border-2 border-blue-400 hover:shadow-2xl hover:scale-[1.02] transition-transform">
    <div className="bg-[#1e5fba] text-white text-left py-3 pl-5 rounded-t-2xl text-sm font-medium tracking-wide">
      Recommended for up to 40 Stores
    </div>

    <div className="p-8 flex flex-col justify-between flex-grow">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Insight Plan</h2>

        <div className="mb-4 space-y-1">
          <p className="text-3xl font-extrabold text-[#1e5fba]">
            $50 / Store / Month
          </p>
          <p className="text-gray-700 font-medium">($500 / Month Minimum – 10 Stores)</p>
          <p className="italic text-gray-600">$5,000 Establishment Fee</p>
        </div>

        <h3 className="font-semibold mb-3 text-gray-900">Features</h3>
        <ul className="space-y-2 text-gray-700">
          {renderFeatures(
            [
              "Core sales & compliance reporting",
              "Standard support",
              "Recommended for up to 40 locations",
              "Live reporting & daily refresh",
              "Email report delivery option",
              
            ],
            "blue"
          )}
        </ul>
      </div>

      <Link
        to="/products/insight"
        className="mt-6 w-full text-center bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 font-medium transition"
      >
        Explore Reports →
      </Link>
    </div>
  </div>

  {/* INTELLIGENCE PLAN */}
  <div className="bg-white shadow-lg rounded-2xl flex flex-col border-2 border-blue-800 hover:shadow-2xl hover:scale-[1.02] transition-transform">
    <div className="bg-[#0a1f44] text-white text-left py-3 pl-5 rounded-t-2xl text-sm font-medium tracking-wide">
      For Expanding Multi-Site Groups
    </div>

    <div className="p-8 flex flex-col justify-between flex-grow">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Intelligence Plan</h2>

        <div className="mb-4 space-y-1">
          <p className="text-3xl font-extrabold text-[#0a1f44]">
            $80 / Store / Month
          </p>
          <p className="text-gray-700 font-medium">($800 / Month Minimum – 10 Stores)</p>
          <p className="italic text-gray-600">$10,000 Establishment Fee</p>
        </div>

        <h3 className="font-semibold mb-3 text-gray-900">Features</h3>
        <ul className="space-y-2 text-gray-700">
          {renderFeatures(
            [
              "All Insight features included",
              "Priority Support",
              "Unlimited locations (min 10)",
              "Customised Like-for-Like reporting",
              "Advanced BI & forecasting dashboards",
              "Optional integrations for Labour, Finance, Marketing, and Inventory systems",
              "Seamless expansion as your data ecosystem grows",
            ],
            "blue-800"
          )}
        </ul>
      </div>

    
    </div>
  </div>
</div>

      {/* -------------------- FEATURE COMPARISON TABLE ONLY -------------------- */}
      <section className="bg-white py-20 border-t border-gray-200">
        <div id="features" className="max-w-7xl mx-auto px-6">
          <ProductsTable />
        </div>
      </section>
    </div>
  );
}

export default Products;
