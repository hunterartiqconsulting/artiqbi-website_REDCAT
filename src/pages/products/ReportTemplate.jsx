import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import ReportLayout from "./Intelligence/ReportLayout";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function PageCarousel({ page, bookmarks }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  const slides = [
    {
      id: `page-${page.id}`,
      title: page.title,
      description: page.description,
      image_url: page.image_url,
      isMain: true,
    },
    ...bookmarks.map((bm) => ({ ...bm, isMain: false })),
  ];

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">{page.title}</h3>
        <div
          className="text-gray-600 text-base prose max-w-none"
          dangerouslySetInnerHTML={{ __html: page.description || "" }}
        />
      </div>

      {slides.length > 0 && (
        <div className="relative">
          <div className="embla overflow-hidden" ref={emblaRef}>
            <div className="embla__container flex">
              {slides.map((s) => (
                <div
                  key={s.id}
                  className="embla__slide min-w-full flex flex-col items-center"
                >
                  <img
                    src={s.image_url}
                    alt={s.title}
                    className="rounded-lg shadow-lg max-h-[900px] w-[98%] object-contain bg-gray-100 mx-auto"
                  />
                  {!s.isMain && (
                    <div className="mt-4 text-center">
                      <h4 className="text-lg font-semibold">{s.title}</h4>
                      {s.description && (
                        <div
                          className="text-gray-600 prose max-w-none text-sm"
                          dangerouslySetInnerHTML={{ __html: s.description }}
                        />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {slides.length > 1 && (
            <>
              <button
                onClick={scrollPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 text-gray-800 rounded-full p-2 shadow hover:bg-white transition"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={scrollNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 text-gray-800 rounded-full p-2 shadow hover:bg-white transition"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function ReportTemplate({ slug, keyPrefix, defaultTitle, defaultDescription }) {
  const [pages, setPages] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);

  const getBlock = (key) => blocks.find((b) => b.key === key);

  // --- Fetch content blocks ---
  useEffect(() => {
    const fetchBlocks = async () => {
      const { data } = await supabase
        .from("content_blocks")
        .select("*")
        .like("key", `${keyPrefix}_%`)
        .eq("is_published", true)
        .order("order_index", { ascending: true });
      setBlocks(data || []);
    };
    fetchBlocks();
  }, [keyPrefix]);

  // --- Fetch report pages ---
  useEffect(() => {
    const fetchPages = async () => {
      const { data: report } = await supabase
        .from("reports")
        .select("id")
        .eq("slug", slug)
        .single();
      if (!report) return;
      const { data: pagesData } = await supabase
        .from("report_pages")
        .select("*")
        .eq("report_id", report.id)
        .eq("is_published", true)
        .order("order_index", { ascending: true });
      setPages(pagesData || []);
    };
    fetchPages();
  }, [slug]);

  // --- Fetch bookmarks ---
  useEffect(() => {
    if (!pages.length) return;
    const fetchBookmarks = async () => {
      const pageIds = pages.map((p) => p.id);
      const { data: bookmarkData } = await supabase
        .from("report_page_bookmarks")
        .select("*")
        .in("report_page_id", pageIds)
        .eq("is_published", true)
        .order("order_index", { ascending: true });
      setBookmarks(bookmarkData || []);
    };
    fetchBookmarks();
  }, [pages]);

  return (
    <>
      {/* --- Full-width Hero Section --- */}
      <section className="w-full bg-gradient-to-b from-[#0a1f44] via-[#112b5a] to-[#1a3d80] text-white py-40 px-6 md:px-20">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">
            {getBlock(`${keyPrefix}_hero`)?.title || defaultTitle}
          </h1>
          <div
            className="text-lg leading-relaxed max-w-3xl mx-auto [&_*]:text-white"
            dangerouslySetInnerHTML={{
              __html:
                getBlock(`${keyPrefix}_hero`)?.body || defaultDescription,
            }}
          />
        </div>
      </section>

      {/* --- Main Content Layout --- */}
      <ReportLayout>
        {/* --- Key Features --- */}
        <section className="w-full bg-white text-gray-900 py-16 px-6 md:px-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                {getBlock(`${keyPrefix}_features`)?.title || "Key Features"}
              </h2>
              <div
                className="prose max-w-none text-gray-800 [&_*]:text-gray-800"
                dangerouslySetInnerHTML={{
                  __html: getBlock(`${keyPrefix}_features`)?.body || "",
                }}
              />
            </div>

            <div className="flex justify-center">
              <img
                src={
                  getBlock(`${keyPrefix}_features`)?.image_url ||
                  "/src/assets/ReportOnPhone.png"
                }
                alt="Key Features"
                className="rounded-lg shadow-lg max-h-72 object-contain"
              />
            </div>
          </div>
        </section>

        {/* --- Why It Matters --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-[#0a1f44] p-8 rounded-xl shadow mt-12 text-white relative">
          <div className="flex justify-center">
            <img
              src={
                getBlock(`${keyPrefix}_why`)?.image_url ||
                "/src/assets/3PeopleOnPC.png"
              }
              alt="Why It Matters"
              className="rounded-lg shadow-lg max-h-80 object-contain bg-white/10 p-4"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white mb-4">
              {getBlock(`${keyPrefix}_why`)?.title || "Why This Matters"}
            </h2>
            <div
              className="prose max-w-none text-white leading-relaxed [&_*]:text-white [&_strong]:text-white"
              dangerouslySetInnerHTML={{
                __html: getBlock(`${keyPrefix}_why`)?.body || "",
              }}
            />
          </div>
        </div>

        {/* --- Report Pages --- */}
        <div className="bg-gray-50 p-8 rounded-xl shadow mt-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            See it in Action
          </h2>
          <div className="space-y-12">
            {pages.map((p) => {
              const pageBookmarks = bookmarks.filter(
                (bm) => bm.report_page_id === p.id
              );
              return (
                <PageCarousel
                  key={p.id}
                  page={p}
                  bookmarks={pageBookmarks}
                />
              );
            })}
          </div>
        </div>
      </ReportLayout>
    </>
  );
}

export default ReportTemplate;
