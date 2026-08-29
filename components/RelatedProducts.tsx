import Image from "next/image";
import { relatedProducts } from "@/data/product";

export default function RelatedProducts() {
  return (
    <section className="border-t py-14">
      <div className="mb-6">
        <p className="text-sm font-medium text-neutral-500">YOU MAY ALSO LIKE</p>
        <h2 className="mt-1 text-3xl font-bold">Related products</h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
        {relatedProducts.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl border bg-white">
            <div className="relative aspect-square bg-neutral-100">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between p-4">
              <h3 className="font-semibold">{item.title}</h3>
              <span>${item.price}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
