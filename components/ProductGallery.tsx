import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({
  images,
  title
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <section aria-label="Product image gallery" className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100">
        <Image
          src={images[active]}
          alt={`${title} product image ${active + 1}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="grid grid-cols-4 gap-3">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`View image ${index + 1}`}
            aria-pressed={active === index}
            className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-neutral-100 ${
              active === index ? "border-black" : "border-transparent"
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="120px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
