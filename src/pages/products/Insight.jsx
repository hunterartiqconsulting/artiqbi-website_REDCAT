import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import { ChevronDown, ChevronUp } from "lucide-react";

// ✅ Correct relative imports
import InsightOps from "./Insight/InsightOps";
import InsightDaily from "./Insight/InsightDaily";

function Insight() {
  const [blocks, setBlocks] = useState([]);
  const [openOps, setOpenOps] = useState(true);
  const [openDaily, setOpenDaily] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from("content_blocks")
        .select("*")
        .eq("is_published", true)
        .like("key", "insight_%")
        .order("order_index", { ascending: true });

      if (!error) setBlocks(data || []);
      else console.error("Error fetching content blocks:", error);
    };

    fetchData();
  }, []);

  const getBlock = (key) => blocks.find((b) => b.key === key);

  return (
    <div className="p-8 max-w-[90rem] mx-auto">
      {/* HERO */}
      <header className="relative mb-32">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${
              getBlock("insight_hero")?.image_url || "/src/assets/3PeopleOnPC.png"
            })`,
          }}
        />
        <div className="absolute inset-0 bg-white/80" />
        <div className="relative text-center py-32 px-6 max-w-4xl mx-auto">
          <h1 className="text-6xl font-extrabold mb-4 text-gray-900">
            {getBlock("insight_hero")?.title || "Insight Plan"}
          </h1>
          <div className="w-24 h-1 bg-[#3358bd] mx-auto mb-8"></div>
          <div
            className="text-xl text-gray-600 leading-relaxed prose max-w-none mx-auto"
            dangerouslySetInnerHTML={{
              __html:
                getBlock("insight_hero")?.body ||
                "Designed for growing operators who want deeper analysis and smarter reporting to manage performance effectively.",
            }}
          />
        </div>
      </header>

{/* WHY INSIGHT */}
<section className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-[#0a1f44] text-white py-24 px-6">
  <div className="max-w-[1700px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
    <div>
      <h2 className="text-4xl font-bold mb-8">
        {getBlock("insight_why")?.title || "Why Choose Insight?"}
      </h2>
      <div
        className="text-white/90 space-y-3 prose max-w-none [&_*]:text-white [&_strong]:text-white"
        dangerouslySetInnerHTML={{
          __html:
            getBlock("insight_why")?.body ||
            `<ul class="list-disc list-inside space-y-2">
              <li><strong>Scales with your business</strong> — built for multi-site or fast-growing operators.</li>
              <li><strong>Deeper visibility</strong> into daily and weekly insights that drive action.</li>
              <li><strong>Centralised dashboards</strong> access all your reports through one unified BI platform.</li>
            </ul>`,
        }}
      />
      <div className="mt-10">
        <Link
          to="/contact"
          className="inline-block border-2 border-white text-white text-lg px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#0a1f44] transition"
        >
          Contact Us →
        </Link>
      </div>
    </div>

    <div className="flex justify-center md:justify-end">
      <img
        src={getBlock("insight_why")?.image_url || "/src/assets/Bloke2.png"}
        alt="Why Insight"
        className="w-full md:w-[85%] h-[300px] object-cover rounded-xl shadow-lg"
      />
    </div>
  </div>
</section>


{/* WHAT’S INCLUDED */}
<section className="w-screen relative left-1/2 right-1/2 -mx-[50vw] mb-32 bg-gradient-to-b from-[#f8fafc] to-[#eef2f7] py-24">
  <div className="max-w-[1800px] mx-auto px-8">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-[#0a1f44] mb-4">
        {getBlock("insight_reports")?.title || "What’s Included"}
      </h2>
      <div className="w-24 h-1 bg-[#3358bd] mx-auto rounded-full"></div>
    </div>

    {/* --- Inner POS Reporting content --- */}
    <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-12 shadow-xl transition hover:shadow-2xl">
      <div className="text-center mb-10">
        <h3 className="text-xl uppercase tracking-wide font-semibold text-[#0a1f44]/90 mb-3">
          POS Reporting
        </h3>
        <p className="text-gray-700 max-w-4xl mx-auto text-lg leading-relaxed">
          Access key reports that deliver operational insights — from real-time service
          metrics to daily performance summaries.
        </p>
      </div>

      {/* --- STYLED DROPDOWNS --- */}
      <div className="space-y-8">
        {/* OPS */}
        <div className="overflow-hidden rounded-xl border border-gray-200 shadow-md hover:shadow-lg transition">
          <button
            onClick={() => setOpenOps(!openOps)}
            className={`w-full flex justify-between items-center px-8 py-6 text-left text-xl font-semibold transition-all duration-300 ${
              openOps
                ? "bg-gradient-to-r from-[#0a1f44] to-[#112b5a] text-white"
                : "bg-white text-[#0a1f44] hover:bg-gray-50"
            }`}
          >
            <span>Insight Ops Report</span>
            <ChevronDown
              className={`w-7 h-7 transform transition-transform duration-300 ${
                openOps ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              openOps ? "max-h-[6000px] p-8 bg-white" : "max-h-0 p-0"
            }`}
          >
            <InsightOps />
          </div>
        </div>

        {/* DAILY */}
        <div className="overflow-hidden rounded-xl border border-gray-200 shadow-md hover:shadow-lg transition">
          <button
            onClick={() => setOpenDaily(!openDaily)}
            className={`w-full flex justify-between items-center px-8 py-6 text-left text-xl font-semibold transition-all duration-300 ${
              openDaily
                ? "bg-gradient-to-r from-[#0a1f44] to-[#112b5a] text-white"
                : "bg-white text-[#0a1f44] hover:bg-gray-50"
            }`}
          >
            <span>Insight Daily Email</span>
            <ChevronDown
              className={`w-7 h-7 transform transition-transform duration-300 ${
                openDaily ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              openDaily ? "max-h-[6000px] p-8 bg-white" : "max-h-0 p-0"
            }`}
          >
            <InsightDaily />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>




     
    </div>
  );
}

export default Insight;
