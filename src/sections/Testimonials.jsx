import { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabaseClient";

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) console.error("Error fetching testimonials:", error);
      else setTestimonials(data || []);
    };

    fetchTestimonials();
  }, []);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 450;
    if (container) {
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative w-full py-24 bg-[#0a1f44] overflow-hidden text-white border-t border-gray-700">
      <h2 className="text-4xl font-bold text-white mb-12 text-center">
        What Our Clients Say
      </h2>

      {/* Carousel Wrapper */}
      <div className="relative w-full max-w-[95vw] mx-auto">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute -left-10 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-300 shadow-md hover:shadow-lg rounded-full p-3 transition"
        >
          <span className="text-gray-700 text-2xl">‹</span>
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute -right-10 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-300 shadow-md hover:shadow-lg rounded-full p-3 transition"
        >
          <span className="text-gray-700 text-2xl">›</span>
        </button>

        {/* Scrollable Track */}
        <div
          ref={scrollRef}
          className="flex gap-10 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth px-[5vw]"
        >
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="flex-shrink-0 w-[500px] bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition text-left snap-start"
            >
              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                “{t.quote}”
              </p>
              <div className="flex items-center gap-4">
                {t.avatar_url && (
                  <img
                    src={t.avatar_url}
                    alt={t.company}
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                )}
                <div>
                  {t.company && (
                    <p className="font-semibold text-gray-900 text-lg">
                      @ {t.company}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
