import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { product, type CartItem } from "@/data/product";

export default function ProductInfo({
  onAdded
}: {
  onAdded: (item: CartItem) => void;
}) {
  const [color, setColor] = useState(product.variants[0].color);
  const [size, setSize] = useState(product.sizes[2]);
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  const selectedVariant = product.variants.find((v) => v.color === color);
  const price = selectedVariant?.price ?? product.price;

  return (
    <section className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-sm font-medium text-neutral-500">NOVA COLLECTION</p>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          {product.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-2xl font-semibold">${price}</span>
          <span className="text-neutral-400 line-through">
            ${product.originalPrice}
          </span>
          <span className="rounded-full bg-black px-2.5 py-1 text-xs font-semibold text-white">
            {product.discount}% OFF
          </span>
        </div>
      </div>

      <p className="leading-7 text-neutral-600">{product.description}</p>

      <div className="grid grid-cols-2 gap-3 rounded-xl bg-neutral-50 p-4 text-sm">
        <div>
          <span className="text-neutral-500">SKU</span>
          <p className="font-medium">{product.sku}</p>
        </div>
        <div>
          <span className="text-neutral-500">Availability</span>
          <p className="font-medium text-green-700">{product.availability}</p>
        </div>
      </div>

      <div>
        <div className="mb-3 flex justify-between">
          <span className="font-semibold">Color</span>
          <span className="text-sm text-neutral-500">{color}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((variant) => (
            <button
              key={variant.color}
              type="button"
              onClick={() => setColor(variant.color)}
              disabled={!variant.available}
              className={`rounded-full border px-4 py-2 text-sm ${
                color === variant.color
                  ? "border-black bg-black text-white"
                  : "border-neutral-300"
              }`}
            >
              {variant.color}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex justify-between">
          <span className="font-semibold">Size</span>
          <span className="text-sm text-neutral-500">US</span>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {product.sizes.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSize(item)}
              className={`rounded-lg border py-2.5 text-sm ${
                size === item
                  ? "border-black bg-black text-white"
                  : "border-neutral-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <div className="flex items-center rounded-lg border border-neutral-300">
          <button
            type="button"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-3"
            aria-label="Decrease quantity"
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity(quantity + 1)}
            className="p-3"
            aria-label="Increase quantity"
          >
            <Plus size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            onAdded({
              id: product.id,
              title: product.title,
              price,
              quantity,
              image: product.images[0],
              color,
              size
            })
          }
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 font-semibold text-white hover:bg-neutral-800"
        >
          <ShoppingBag size={18} />
          Add to cart
        </button>

        <button
          type="button"
          onClick={() => setWishlisted(!wishlisted)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`rounded-lg border px-4 ${wishlisted ? "bg-neutral-100" : ""}`}
        >
          <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>
    </section>
  );
}
