import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

export default function ProductList() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const filtered = useMemo(() => {
    let output = [...products];
    if (category !== "All") output = output.filter((p) => p.category === category);
    if (sort === "price-asc") output.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") output.sort((a, b) => b.price - a.price);
    return output;
  }, [category, products, sort]);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <h1 className="text-3xl font-extrabold">Shop All</h1>
      <div className="mt-5 flex flex-wrap gap-3">
        {["All", "Men", "Women", "Kids"].map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`rounded-full px-4 py-2 text-sm ${category === item ? "bg-black text-white" : "bg-neutral-100"}`}
          >
            {item}
          </button>
        ))}
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-md border border-neutral-300 px-3 py-2 text-sm">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
