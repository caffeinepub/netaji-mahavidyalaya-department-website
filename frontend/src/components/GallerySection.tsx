import { useState } from 'react';
import { X } from 'lucide-react';

const galleryImages = [
  { src: '/assets/IMG-20260224-WA0068.jpg', alt: 'College main building entrance' },
  { src: '/assets/IMG-20260224-WA0069.jpg', alt: 'College campus front view' },
  { src: '/assets/IMG-20260224-WA0070.jpg', alt: 'College campus courtyard' },
  { src: '/assets/IMG-20260224-WA0071.jpg', alt: 'College campus aerial view' },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section className="bg-card rounded-xl card-shadow p-5 sm:p-6 mt-5">
      <h3 className="text-lg font-bold text-foreground font-serif mb-4">Gallery</h3>
      <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
        {galleryImages.map((img) => (
          <button
            key={img.src}
            onClick={() => setLightbox(img.src)}
            className="group relative overflow-hidden rounded-lg aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-200 rounded-lg" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-card text-foreground hover:bg-accent transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <img
            src={lightbox}
            alt="Gallery preview"
            className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
