import { useEffect, useState } from "react"; 
import { supabase } from "../lib/supabaseClient";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.bubble.css";
import "../styles/quillDisplay.css";
import DataIntegrations from "../components/DataIntegrations";


import Clients from "../sections/Clients";
import Testimonials from "../sections/Testimonials";

function About() {
  const [content, setContent] = useState({});
  const [employees, setEmployees] = useState([]);

  // 🔹 Fetch about + partners content
  useEffect(() => {
    const fetchContent = async () => {
      const { data, error } = await supabase
        .from("content_blocks")
        .select("key, body, title, image_url")
        .or("key.like.about_%,key.like.partners_%");

      if (!error) {
        const mapped = {};
        data.forEach((b) => {
          mapped[b.key] = {
            body: b.body || "",
            title: b.title || "",
            image_url: b.image_url || "",
          };
        });
        setContent(mapped);
      } else {
        console.error("Error loading About content:", error);
      }
    };
    fetchContent();
  }, []);

  // 🔹 Fetch employees (CEO, Founder, etc.)
  useEffect(() => {
    const fetchEmployees = async () => {
      const { data, error } = await supabase
        .from("employees")
        .select("*")
        .eq("is_published", true)
        .order("order_index", { ascending: true });

      if (!error) setEmployees(data || []);
      else console.error("Error fetching employees:", error);
    };
    fetchEmployees();
  }, []);

  // ✅ Helper to render HTML safely with optional dark mode
const renderHTML = (html, isDark = false) => {
  if (!html || html.trim() === "") return null;
  return (
    <div
      className={`quill-display ${
        isDark ? "text-white" : "text-gray-700"
      } text-lg leading-relaxed`}
    >
      <div className="ql-editor" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
};

  return (
    <div>
      {/* --- ABOUT SECTION --- */}
      <section className="bg-white py-20 px-6 lg:px-24">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8 text-center">
            About Artiq BI
          </h1>

          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            {["paragraph1", "paragraph2", "paragraph3", "paragraph4"].map((p) =>
              renderHTML(content[`about_${p}`]?.body)
            )}
          </div>
        </div>
      </section>

      {/* --- LEADERSHIP SECTION --- */}
      <section className="bg-white py-24 px-6 lg:px-24 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-14">
            Our Leadership Team
          </h2>

          {employees.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start justify-items-center">
              {employees.map((emp) => (
                <div
                  key={emp.id}
                  className="bg-white w-full max-w-[540px] p-12 rounded-2xl shadow-xl hover:shadow-2xl transition flex flex-col items-center text-center"
                >
                  <img
                    src={emp.image_url || "/src/assets/team/placeholder.jpg"}
                    alt={emp.name}
                    className="w-44 h-44 rounded-full mb-6 object-cover shadow-md border-4 border-[#1e5fba]"
                  />
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {emp.name}
                  </h3>
                  <p className="text-[#1e5fba] font-medium mb-6 text-lg">
                    {emp.title}
                  </p>
                  <div
                    className="text-gray-700 text-base leading-relaxed text-justify"
                    dangerouslySetInnerHTML={{ __html: emp.bio }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600">
              Leadership information coming soon.
            </p>
          )}
        </div>
      </section>

{/* --- INTEGRATIONS SECTION --- */}
<section className="bg-[#0a1f44] py-24 px-6 lg:px-24 text-white border-t border-gray-700">
  <div className="w-full max-w-[150rem] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
    {/* LEFT SIDE — Text Section */}
    <div className="max-w-3xl">
      <h2 className="text-3xl font-bold text-white mb-4">
        Who We Integrate With
      </h2>
      <p className="text-blue-200 text-base mb-4">
        Connecting directly with your systems to create one source of truth.
      </p>
      <p className="text-white mb-6 text-lg">
        We integrate with leading POS, workforce, and financial systems — including
        direct relationships with <strong>Redcat</strong> and <strong>Task</strong>.
      </p>

      {renderHTML(content.partners_description?.body, true)}
    </div>

    {/* RIGHT SIDE — Logos Section */}
    <DataIntegrations />



  </div>
</section>


      {/* --- CLIENTS & TESTIMONIALS --- */}
      <Clients />
      <Testimonials />
    </div>
  );
}

export default About;
