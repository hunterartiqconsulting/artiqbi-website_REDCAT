import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabaseClient";
import IntegrationMap from "../components/IntergrationMap";
import "../styles/quillDisplay.css"; // ✅ same as About.jsx

function Hero() {
  const [content, setContent] = useState({});

  // 🔹 Fetch homepage hero content blocks
  useEffect(() => {
    const fetchContent = async () => {
      const { data, error } = await supabase
        .from("content_blocks")
        .select("key, body, title, image_url")
        .eq("page", "home")
        .eq("is_published", true);

      if (!error && data) {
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
        console.error("Error loading Home content:", error);
      }
    };
    fetchContent();
  }, []);

  // ✅ Safely render HTML from Quill
  const renderHTML = (html, className = "") => {
    if (!html || html.trim() === "") return null;
    return (
      <div
        className={`quill-display ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  };

  return (
    <section className="relative bg-gradient-to-b from-[#0a1f44] via-[#112b5a] to-[#1a3d80] text-white overflow-x-auto overflow-y-hidden">
      <div className="container min-w-[1100px] mx-auto px-6 py-32 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Hero Heading */}
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            {renderHTML(
              content.home_hero_heading?.body ||
                "Smarter Business Intelligence for Modern Teams",
              "text-white"
            )}
          </h1>

          {/* Hero Subheading */}
          <div className="text-lg md:text-xl mb-8 max-w-xl leading-relaxed text-blue-100">
            {renderHTML(
              content.home_hero_subheading?.body ||
                "Unlock insights with custom dashboards, automation, and integrations that empower better decisions and save time.",
              "text-blue-100"
            )}
          </div>

          {/* Optional About Blurb */}
          {renderHTML(content.home_hero_about?.body, "text-blue-200 mt-4 max-w-xl")}

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-6">
            <a
              href={content.home_hero_button1_link || "/products#top"}
              className="bg-white text-[#0a1f44] font-semibold px-8 py-3 rounded-lg shadow hover:bg-gray-100 transition"
            >
              {content.home_hero_button1_text || "Explore Products"}
            </a>
            <a
              href={content.home_hero_button2_link || "#contact"}
              className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#0a1f44] transition"
            >
              {content.home_hero_button2_text || "Get in Touch"}
            </a>
          </div>
        </motion.div>

        {/* Right: Integration Map */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
        >
          <IntegrationMap />
          {/* Decorative glow */}
          <div className="absolute -z-10 top-10 right-10 w-72 h-72 bg-[#1e5fba] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
