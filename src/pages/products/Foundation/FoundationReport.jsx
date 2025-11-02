// src/pages/products/foundation/FoundationReport.jsx
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";
import ReportLayout from "../Intelligence/ReportLayout";
import { X } from "lucide-react";

function FoundationReport() {
  const [pages, setPages] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [expandedImage, setExpandedImage] = useState(null);

  // --- FETCH CONTENT BLOCKS (foundation_report prefix) ---
  useEffect(() => {
    const fetchBlocks = async () => {
      const { data, error } = await supabase
        .from("content_blocks")
        .select("*")
        .like("key", "foundation_report_%")
        .eq("is_published", true)
        .order("order_index", { ascending: true });

      if (error) console.error("Error fetching foundation blocks:", error);
      else setBlocks(data || []);
    };
    fetchBlocks();
  }, []);

  const getBlock = (key) => blocks.find((b) => b.key === key);

  // --- FETCH PAGES for the foundation report ---
  useEffect(() => {
    const fetchPages = async () => {
      const { data: report, error: reportError } = await supabase
        .from("reports")
        .select("id")
        .eq("slug", "foundation-report")
        .single();

      if (reportError) {
        console.error("Error fetching Foundation report:", reportError);
        return;
      }

      const { data: pagesData, error: pagesError } = await supabase
        .from("report_pages")
        .select("*")
        .eq("report_id", report.id)
        .eq("is_published", true)
        .order("order_index", { ascending: true });

      if (pagesError) {
        console.error("Error fetching foundation report pages:", pagesError);
      } else {
        setPages(pagesData || []);
      }
    };

    fetchPages();
  }, []);

  return (
    <ReportLayout
      title={
        getBlock("foundation_report_hero")?.title || "Foundation Report"
      }
      description={
        getBlock("foundation_report_hero")?.body ||
        "Core reporting for single-site operators."
      }
    >
      {/* Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 rounded-xl shadow">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {getBlock("foundation_report_features")?.title || "Key Features"}
          </h2>
          <div
            className="text-gray-700 space-y-2"
            dangerouslySetInnerHTML={{
              __html: getBlock("foundation_report_features")?.body || "",
            }}
          />
        </div>
        <div className="flex justify-center">
          <img
            src={
              getBlock("foundation_report_features")?.image_url ||
              "/src/assets/ReportOnPhone.png"
            }
            alt="Key Features"
            className="rounded-lg shadow-lg max-h-72 object-contain"
          />
        </div>
      </div>

      {/* Why It Matters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-gray-50 p-8 rounded-xl shadow">
        <div className="flex justify-center">
          <img
            src={
              getBlock("foundation_report_why")?.image_url ||
              "/src/assets/3PeopleOnPC.png"
            }
            alt="Why Foundation Reporting"
            className="rounded-lg shadow-lg max-h-80 object-contain"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {getBlock("foundation_report_why")?.title ||
              "Why Foundation Reporting Matters"}
          </h2>
          <div
            className="text-lg text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: getBlock("foundation_report_why")?.body || "",
            }}
          />
        </div>
      </div>

      {/* See it in Action */}
      <div className="bg-gray-50 p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          See it in Action
        </h2>
        <div className="space-y-12">
          {pages.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-lg shadow hover:shadow-md transition overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-600 text-base">{p.description}</p>
              </div>

              <div className="w-full">
                <img
                  src={p.image_url}
                  alt={p.title}
                  onClick={() => setExpandedImage(p.image_url)}
                  className="w-full object-contain bg-gray-100 cursor-zoom-in"
                />
              </div>
            </div>
          ))}

          {/* CTA Section */}
          <div className="bg-white p-10 mt-16 rounded-xl shadow text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {getBlock("foundation_report_cta")?.title ||
                "Ready to Get Started with Foundation?"}
            </h2>
            <p className="text-gray-600 mb-6">
              {getBlock("foundation_report_cta")?.body ||
                "Contact us to see how Foundation Reports give you clear visibility."}
            </p>
            <a
              href="/contact"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
            >
              Contact Us →
            </a>
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {expandedImage && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <button
            onClick={() => setExpandedImage(null)}
            className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black"
          >
            <X size={28} />
          </button>
          <img
            src={expandedImage}
            alt="Expanded view"
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-xl"
          />
        </div>
      )}
    </ReportLayout>
  );
}

export default FoundationReport;
