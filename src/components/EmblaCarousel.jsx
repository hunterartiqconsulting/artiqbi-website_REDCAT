// src/components/EmblaCarousel.jsx
import useEmblaCarousel from "embla-carousel-react";

function EmblaCarousel({ slides }) {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container flex">
        {slides.map((s) => (
          <div
            key={s.id}
            className="embla__slide min-w-full flex-shrink-0"
          >
            <img
              src={s.image_url}
              alt={s.title}
              className="w-full h-96 object-cover rounded-lg shadow"
            />
            <div className="p-4 text-center">
              <h2 className="text-xl font-semibold">{s.title}</h2>
              {s.description && <p>{s.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmblaCarousel;
