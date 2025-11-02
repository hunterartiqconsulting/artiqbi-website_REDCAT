import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";

function Foundation() {
  const [blocks, setBlocks] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      // --- Content blocks ---
      const { data: blockData, error: blockError } = await supabase
        .from("content_blocks")
        .select("*")
        .eq("is_published", true)
        .like("key", "foundation_%")
        .order("order_index", { ascending: true });

      if (blockError) console.error("Error fetching content blocks:", blockError);
      else setBlocks(blockData || []);

      // --- Reports (POS Reporting) ---
      const { data: reportData, error: reportError } = await supabase
        .from("reports")
        .select("*")
        .eq("plan", "foundation")
        .eq("is_published", true)
        .order("order_index", { ascending: true });

      if (reportError) console.error("Error fetching reports:", reportError);
      else setReports(reportData || []);
    };

    fetchData();
  }, []);

  const getBlock = (key) => blocks.find((b) => b.key === key);

  // --- Grid layout helper ---
  const gridClass = (count) => {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-1 sm:grid-cols-2";
    if (count === 3) return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3";
    return "grid-cols-1 sm:grid-cols-2 md:grid-cols-4";
  };

  const sizeClass = (count, large, medium, small) => {
    if (count <= 2) return large;
    if (count === 3) return medium;
    return small;
  };

  return (
<div className="p-8 max-w-[90rem] mx-auto">
      {/* HERO */}
      <header className="relative mb-32">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${
              getBlock("foundation_hero")?.image_url || "/src/assets/3PeopleOnPC.png"
            })`,
          }}
        />
        <div className="absolute inset-0 bg-white/70" />
        <div className="relative text-center py-32 px-6 max-w-4xl mx-auto">
          <h1 className="text-6xl font-extrabold mb-4 text-gray-900">
            {getBlock("foundation_hero")?.title || "Foundation Plan"}
          </h1>
          <div className="w-24 h-1 bg-[#3358bd] mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 leading-relaxed">
            {getBlock("foundation_hero")?.body ||
              "Best for single-site operators. Foundation delivers simple, reliable reporting so you always know how your venue is performing."}
          </p>
        </div>
      </header>

      {/* WHAT’S INCLUDED */}
      <section className="mb-32">
        <div className="bg-gray-50 rounded-xl p-10 shadow-sm max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-6">
            {getBlock("foundation_reports")?.title || "What’s Included"}
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            {getBlock("foundation_reports")?.body ||
              "The Foundation Plan gives you essential POS reporting — simple, clear insights into daily performance and key metrics for single-site operators."}
          </p>

          {/* POS REPORTING */}
          <div className="bg-gray-100 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              POS Reporting
            </h3>
            <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
              {getBlock("foundation_pos")?.body ||
                "Get the clarity you need with straightforward, ready-to-use reports that track sales, transactions, and operational performance."}
            </p>

            <div className={`grid ${gridClass(reports.length)} gap-8 justify-center`}>
              {reports.length > 0 ? (
                reports.map((report) => (
                  <Link
                    key={report.id}
                    to={`/products/foundation/${report.slug}`}
                    className={`bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-center flex flex-col justify-between
                      ${sizeClass(reports.length, "p-10", "p-7", "p-5")}
                    `}
                  >
                    <img
                      src={report.image_url || "/src/assets/ReportOnPhone.png"}
                      alt={report.title}
                      className={`w-full object-cover rounded mb-4 ${sizeClass(
                        reports.length,
                        "h-48",
                        "h-36",
                        "h-28"
                      )}`}
                    />
                    <h4
                      className={`font-semibold text-gray-900 mb-2 ${sizeClass(
                        reports.length,
                        "text-xl",
                        "text-lg",
                        "text-md"
                      )}`}
                    >
                      {report.title}
                    </h4>
                    <p
                      className={`text-gray-600 leading-snug line-clamp-3 ${sizeClass(
                        reports.length,
                        "text-base",
                        "text-sm",
                        "text-xs"
                      )}`}
                    >
                      {report.description || "Report description goes here."}
                    </p>
                  </Link>
                ))
              ) : (
                <p className="text-center text-gray-500">No reports available for this plan.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* WHY FOUNDATION */}
      <section className="mb-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-semibold mb-8">
            {getBlock("foundation_why")?.title || "Why Choose Foundation?"}
          </h2>
          <div
            className="text-gray-600 space-y-3"
            dangerouslySetInnerHTML={{
              __html:
                getBlock("foundation_why")?.body ||
                `<ul class="list-disc list-inside">
                  <li><strong>Straightforward insights</strong> without complexity</li>
                  <li><strong>Quick setup</strong> for single venues</li>
                  <li><strong>Affordable entry point</strong> into BI reporting</li>
                </ul>`,
            }}
          />
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-block border-2 border-blue-600 text-blue-600 text-lg px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Contact Us →
            </Link>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <img
            src={getBlock("foundation_why")?.image_url || "/src/assets/Bloke2.png"}
            alt="Why Foundation"
            className="w-full md:w-4/5 h-72 object-cover rounded shadow"
          />
        </div>
      </section>

      {/* COMPARE PLANS */}
      <section className="mb-32 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="flex justify-center">
          <img
            src={
              getBlock("foundation_compare")?.image_url ||
              "/src/assets/ReportOnPhone.png"
            }
            alt="Compare Plans"
            className="w-64 h-auto object-contain rounded"
          />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4">
            {getBlock("foundation_compare")?.title ||
              "Not sure if Foundation is right for you?"}
          </h2>
          <p className="text-gray-600 mb-8">
            {getBlock("foundation_compare")?.body ||
              "Compare Foundation with Insight and Intelligence to find the best fit."}
          </p>
          <Link
            to="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
          >
            View Full Feature Comparison →
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Foundation;
