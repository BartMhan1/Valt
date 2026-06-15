import { useState } from "react";
import { Link } from "react-router-dom";
import useStore from "../store/useStore";

export default function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const liked = wishlist.includes(product.id);

  return (
    <div className="group rounded-xl border border-neutral-200 bg-white p-3">
      <Link
        to={`/product/${product.id}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={hovered ? product.hoverImage : product.image}
          alt={product.name}
          className="h-64 w-full rounded-lg object-cover transition duration-300 group-hover:scale-[1.01]"
          loading="lazy"
        />
      </Link>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold">{product.name}</h3>
          <p className="text-xs text-neutral-500">{product.category}</p>
          <p className="mt-1 text-sm font-medium">${product.price}</p>
        </div>
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`rounded-full px-2 py-1 text-xs ${liked ? "bg-black text-white" : "bg-neutral-100 text-neutral-700"}`}
        >
          {liked ? "Saved" : "Save"}
        </button>
      </div>
    </div>
  );
}
