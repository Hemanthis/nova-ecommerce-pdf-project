import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { CartItem } from "@/data/product";

export default function CartDrawer({
  open,
  item,
  onClose,
  onUpdate,
  onRemove
}: {
  open: boolean;
  item: CartItem | null;
  onClose: () => void;
  onUpdate: (quantity: number) => void;
  onRemove: () => void;
}) {
  if (!open) return null;

  const total = item ? item.price * item.quantity : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b p-5">
          <h2 className="text-xl font-bold">Your cart</h2>
          <button type="button" onClick={onClose} aria-label="Close cart">
            <X />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5">
          {!item ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-neutral-500">
              <ShoppingBag size={40} />
              <p className="mt-3">Your cart is empty.</p>
            </div>
          ) : (
            <div className="flex gap-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-neutral-500">
                  {item.color} · Size {item.size}
                </p>
                <p className="mt-1">${item.price}</p>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdate(Math.max(1, item.quantity - 1))}
                    className="rounded border p-1"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => onUpdate(item.quantity + 1)}
                    className="rounded border p-1"
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={onRemove}
                    className="ml-auto p-1 text-red-600"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {item && (
          <footer className="border-t p-5">
            <div className="mb-4 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              type="button"
              className="w-full rounded-lg bg-black py-3 font-semibold text-white"
            >
              Checkout
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
