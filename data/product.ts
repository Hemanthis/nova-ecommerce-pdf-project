export type CartItem = {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
  color: string;
  size: string;
};

export type Review = {
  id: number;
  name: string;
  rating: number;
  title: string;
  text: string;
  date: string;
};

export const product = {
  id: 101,
  title: "Nova Everyday Runner",
  description:
    "A lightweight everyday sneaker designed for comfort, movement, and clean modern style.",
  sku: "NOVA-RUN-101",
  price: 89,
  originalPrice: 119,
  discount: 25,
  availability: "In stock",
  images: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=85"
  ],
  variants: [
    { color: "Black", price: 89, available: true },
    { color: "White", price: 89, available: true },
    { color: "Sand", price: 94, available: true }
  ],
  sizes: ["7", "8", "9", "10", "11", "12"],
  rating: 4.7,
  reviewCount: 128
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Aarav",
    rating: 5,
    title: "Very comfortable",
    text: "Lightweight and comfortable for everyday use. The fit was exactly as expected.",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Maya",
    rating: 5,
    title: "Great quality",
    text: "Clean design and good cushioning. They look even better in person.",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Rohan",
    rating: 4,
    title: "Good everyday shoe",
    text: "Comfortable for long walks and easy to pair with casual clothes.",
    date: "2 months ago"
  }
];

export const relatedProducts = [
  {
    id: 201,
    title: "Nova Street Low",
    price: 79,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 202,
    title: "Nova Court Classic",
    price: 99,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 203,
    title: "Nova Motion",
    price: 109,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=80"
  }
];
