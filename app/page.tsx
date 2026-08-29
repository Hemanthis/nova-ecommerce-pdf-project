 "use client";

import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { product, type CartItem } from "@/data/product";
import ProductGallery from "@/components/ProductGallery";
import ProductInfo from "@/components/ProductInfo";
import Reviews from "@/components/Reviews";
import RelatedProducts from "@/components/RelatedProducts";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  const [cart, setCart] = useState<CartItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (item: CartItem) => {
    setCart((current) =>
      current &&
      current.color === item.color &&
      current.size === item.size
        ? { ...item, quantity: current.quantity + item.quantity }
        : item
    );
    setCartOpen(true);
  };

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="text-xl font-black tracking-tight">
            NOVA
          </a>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative rounded-lg border p-2"
            aria-label="Open shopping cart"
          >
            <ShoppingBag size={20} />
            {cart && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
                {cart.quantity}
              </span>
            )}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5">
        <nav
          aria-label="Breadcrumb"
          className="py-5 text-sm text-neutral-500"
        >
          Home / Shoes /{" "}
          <span className="text-neutral-900">{product.title}</span>
        </nav>

        <section className="grid gap-10 pb-16 lg:grid-cols-2 lg:items-start">
          <ProductGallery images={product.images} title={product.title} />
          <ProductInfo onAdded={addToCart} />
        </section>

        <Reviews />
        <RelatedProducts />
      </div>

      <CartDrawer
        open={cartOpen}
        item={cart}
        onClose={() => setCartOpen(false)}
        onUpdate={(quantity) =>
          setCart((current) =>
            current ? { ...current, quantity } : null
          )
        }
        onRemove={() => setCart(null)}
      />
    </main>
  );
}
