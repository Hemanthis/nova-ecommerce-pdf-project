import { Star } from "lucide-react";
import { useMemo, useState } from "react";
import { reviews } from "@/data/product";

export default function Reviews() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? reviews
        : reviews.filter((review) => String(review.rating) === filter),
    [filter]
  );

  return (
    <section id="reviews" className="border-t py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-neutral-500">CUSTOMER FEEDBACK</p>
          <h2 className="mt-1 text-3xl font-bold">Reviews</h2>
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
          aria-label="Filter reviews"
        >
          <option value="All">All</option>
          <option value="5">5 stars</option>
          <option value="4">4 stars</option>
          <option value="3">3 stars</option>
        </select>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {filtered.map((review) => (
          <article key={review.id} className="rounded-2xl border bg-white p-5">
            <div
              className="mb-3 flex gap-1"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={16}
                  fill={index < review.rating ? "currentColor" : "none"}
                />
              ))}
            </div>
            <h3 className="font-semibold">{review.title}</h3>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              {review.text}
            </p>
            <p className="mt-4 text-xs text-neutral-500">
              {review.name} · {review.date}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
