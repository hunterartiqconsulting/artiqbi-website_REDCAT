// src/pages/products/Intelligence.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";

function Intelligence() {
  const [blocks, setBlocks] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data: blockData } = await supabase
        .from("content_blocks")
        .select("*")
        .eq("is_published", true)
        .like("key", "intelligence_%")
        .order("order_index", { ascending: true });

      const { data: reportsData } = await supabase
        .from("reports")
        .select("*")
        .in("plan", ["intelligence-pos", "intelligence-module"])
        .eq("is_published", true)
        .order("order_index", { ascending: true });

      setBlocks(blockData || []);
      setReports(reportsData || []);
    };

    fetchData();
  }, []);

  const slugMap = {
    "speed-exc-disc": "SpeedExcDisc",
    product: "products",
    emailed: "emails",
  };

  const getBlock = (key) => blocks.find((b) => b.key === key);

  const posReports = reports.filter((r) => r.plan === "intelligence-pos");
  const moduleReports = reports.filter((r) => r.plan === "intelligence-module");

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
            backgroundImage: `url('${
              getBlock("intelligence_hero")?.image_url ||
              "/src/assets/3PeopleOnPC.png"
            }')`,
          }}
        />
        <div className="absolute inset-0 bg-white/70" />
        <div className="relative text-center py-32 px-6 max-w-4xl mx-auto">
          <h1 className="text-6xl font-extrabold mb-4 text-gray-900">
            {getBlock("intelligence_hero")?.title || "Intelligence Plan"}
          </h1>
          <div className="w-24 h-1 bg-[#3358bd] mx-auto mb-8"></div>
          <div
            className="prose prose-lg text-gray-600 leading-relaxed mx-auto text-center"
            dangerouslySetInnerHTML={{
              __html:
                getBlock("intelligence_hero")?.body ||
                "Our flagship BI package for multi-site operators — combining deep POS insights with the option to scale into finance, labour, marketing, and more through flexible modules.",
            }}
          />
        </div>
      </header>

      {/* CORE INTELLIGENCE REPORTING */}
      <section className="mb-32">
        <div className="bg-gray-50 rounded-xl p-10 shadow-sm max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-6">
            What’s Included in Intelligence
          </h2>
          <div
            className="prose prose-gray max-w-3xl mx-auto text-center mb-12"
            dangerouslySetInnerHTML={{
              __html:
                getBlock("intelligence_reports")?.body ||
                "The Intelligence Plan includes all of our core POS reporting dashboards — delivering daily and weekly visibility into sales, product performance, and operational controls.",
            }}
          />

          {/* POS REPORTING */}
          <div className="bg-gray-100 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              POS Reporting
            </h3>
            <div
              className="prose prose-gray max-w-3xl mx-auto text-center mb-10"
              dangerouslySetInnerHTML={{
                __html:
                  getBlock("intelligence_pos")?.body ||
                  "Gain real-time visibility into sales performance, product movement, and operational compliance across your network. Intelligence enhances every layer of POS reporting so you can measure what matters and act faster.",
              }}
            />

            <div
              className={`grid ${gridClass(posReports.length)} gap-8 justify-center`}
            >
              {posReports.map((report) => (
                <Link
                  key={report.id}
                  to={`/products/intelligence/${slugMap[report.slug] || report.slug}`}
                  className={`bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-center flex flex-col justify-between ${sizeClass(
                    posReports.length,
                    "p-10",
                    "p-7",
                    "p-5"
                  )}`}
                >
                  <img
                    src={report.image_url || "/src/assets/ReportOnPhone.png"}
                    alt={report.title}
                    className={`w-full object-cover rounded mb-4 ${sizeClass(
                      posReports.length,
                      "h-48",
                      "h-36",
                      "h-28"
                    )}`}
                  />
                  <h4
                    className={`font-semibold text-gray-900 mb-2 ${sizeClass(
                      posReports.length,
                      "text-xl",
                      "text-lg",
                      "text-md"
                    )}`}
                  >
                    {report.title}
                  </h4>
                  <div
                    className={`text-gray-600 leading-snug prose max-w-none mx-auto ${sizeClass(
                      posReports.length,
                      "text-base",
                      "text-sm",
                      "text-xs"
                    )}`}
                    dangerouslySetInnerHTML={{
                      __html:
                        report.description ||
                        "Detailed POS analysis and key trend tracking.",
                    }}
                  />
                </Link>
              ))}
            </div>
          </div>

{/* EXPAND YOUR INTELLIGENCE + MODULE PRICING (Unified Section) */}
<section className="bg-[#0a1f44] text-white rounded-lg shadow-lg p-10 mt-24">
  <h2 className="text-4xl font-semibold text-center mb-2">
    Expand Your Intelligence
  </h2>
<h4 className="text-2xl font-semibold text-center mb-6">
  With Our  <strong>Add-On Modules </strong>
  </h4>
  <div
    className="prose prose-invert max-w-3xl mx-auto text-center mb-10"
    dangerouslySetInnerHTML={{
      __html:
        getBlock("intelligence_modules")?.body ||
        "Optional add-on modules extend Intelligence beyond POS — connecting deeper analytics across labour, marketing, finance, and other key areas of your business.",
    }}
  />

  {/* MODULE GRID */}
  <div
    className={`grid ${gridClass(moduleReports.length)} gap-8 justify-center mb-16`}
  >
    {moduleReports.map((report) => (
      <Link
        key={report.id}
        to={`/products/intelligence/${report.slug}`}
        className={`bg-white text-[#0a1f44] border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-center flex flex-col justify-between ${sizeClass(
          moduleReports.length,
          "p-10",
          "p-7",
          "p-5"
        )}`}
      >
        <img
          src={report.image_url || "/src/assets/ReportOnPhone.png"}
          alt={report.title}
          className={`w-full object-cover rounded mb-4 ${sizeClass(
            moduleReports.length,
            "h-48",
            "h-36",
            "h-28"
          )}`}
        />
        <h4
          className={`font-semibold mb-2 ${sizeClass(
            moduleReports.length,
            "text-xl",
            "text-lg",
            "text-md"
          )}`}
        >
          {report.title}
        </h4>
        <div
          className={`text-gray-700 leading-snug prose max-w-none mx-auto ${sizeClass(
            moduleReports.length,
            "text-base",
            "text-sm",
            "text-xs"
          )}`}
          dangerouslySetInnerHTML={{
            __html:
              report.description ||
              "Explore detailed analytics and operational performance insights.",
          }}
        />
      </Link>
    ))}
  </div>

  {/* MODULE PRICING TABLE */}
  <div className="bg-[#112b5a] rounded-lg p-8">
    <h3 className="text-3xl font-bold text-center mb-8">
      Module Pricing
    </h3>
    <div className="overflow-x-auto">
      <table className="w-full text-sm md:text-base border-collapse">
        <thead className="bg-[#1a3d80] text-left">
          <tr>
            <th className="p-4 font-semibold">Module</th>
            <th className="p-4 font-semibold">Focus</th>
            <th className="p-4 font-semibold text-right">Setup</th>
            <th className="p-4 font-semibold text-right">Monthly / Store</th>
            <th className="p-4 font-semibold">Notes</th>
          </tr>
        </thead>
<tbody className="divide-y divide-gray-700">
  <tr>
    <td className="p-4 font-medium">Labour</td>
    <td className="p-4">Rostering, employee cost, labour KPIs</td>
    <td className="p-4 text-right">$5,000</td>
    <td className="p-4 text-right">$40</td>
    <td className="p-4 italic text-gray-300">—</td>
  </tr>
  <tr>
    <td className="p-4 font-medium">Marketing</td>
    <td className="p-4">Members, promotions, redemptions</td>
    <td className="p-4 text-right">$5,000</td>
    <td className="p-4 text-right">$40</td>
    <td className="p-4 italic text-gray-300">—</td>
  </tr>
  <tr>
    <td className="p-4 font-medium">Finance</td>
    <td className="p-4">Revenue tracking, cost integration, and profitability insights</td>
    <td className="p-4 text-right">$5,000</td>
    <td className="p-4 text-right">$40</td>
    <td className="p-4 italic text-gray-300">Links directly to POS and accounting data</td>
  </tr>
  <tr>
    <td className="p-4 font-medium">Cube / Report Builder Access</td>
    <td className="p-4">Direct Power BI integration</td>
    <td className="p-4 text-right">$2,000</td>
    <td className="p-4 text-right">$200 (flat)</td>
    <td className="p-4 italic text-gray-300">Enterprise access</td>
  </tr>
  <tr>
    <td className="p-4 font-medium">Restaurant / Venue App</td>
    <td className="p-4">Store-level analytics</td>
    <td className="p-4 text-right">$2,500</td>
    <td className="p-4 text-right">$20</td>
    <td className="p-4 italic text-gray-300">Per store</td>
  </tr>
  <tr>
    <td className="p-4 font-medium">Today App</td>
    <td className="p-4">Mobile dashboard (½-hourly refresh)</td>
    <td className="p-4 text-right">$2,500</td>
    <td className="p-4 text-right">$20</td>
    <td className="p-4 italic text-gray-300">Mobile-first view</td>
  </tr>
  <tr>
    <td className="p-4 font-medium">LMS</td>
    <td className="p-4">
      Insightful reporting on LMS usage & compliance
    </td>
    <td className="p-4 text-right">$2,500</td>
    <td className="p-4 text-right">$500 /month</td>
    <td className="p-4 italic text-gray-300">System-wide</td>
  </tr>
</tbody>


      </table>
    </div>
    <div className="text-center mt-10">
      <Link
        to="/contact"
        className="inline-block bg-white text-[#0a1f44] px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition"
      >
        Discuss Your Modules →
      </Link>
    </div>
  </div>
</section>

        </div>
      </section>

      {/* WHY INTELLIGENCE */}
      <section className="mb-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-semibold mb-8">
            {getBlock("intelligence_why")?.title || "Why Choose Intelligence?"}
          </h2>
          <div
            className="text-gray-600 space-y-3 prose max-w-none"
            dangerouslySetInnerHTML={{
              __html:
                getBlock("intelligence_why")?.body ||
                `<ul class="list-disc list-inside">
                  <li><strong>Comprehensive reporting</strong> across key business areas</li>
                  <li><strong>Scalable architecture</strong> for multi-site growth</li>
                  <li><strong>Save hours weekly</strong> with ready-to-use dashboards</li>
                  <li><strong>Expand seamlessly</strong> with optional modules</li>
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
            src={
              getBlock("intelligence_why")?.image_url || "/src/assets/Bloke2.png"
            }
            alt="Why Intelligence"
            className="w-full md:w-[90%] h-[22rem] md:h-[26rem] object-cover rounded-xl shadow-lg transition-transform duration-300 hover:scale-[1.02]"
          />
        </div>
      </section>
    </div>
  );
}

export default Intelligence;
