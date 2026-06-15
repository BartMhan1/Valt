import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById, getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import useStore from "../store/useStore";

const sizes = ["XS", "S", "M", "L", "XL"];

export default function ProductDetail() {
  const { id } = useParams();
  const addToCart = useStore((state) => state.addToCart);
  const [selectedSize, setSelectedSize] = useState("M");
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    getProductById(id).then((data) => {
      setProduct(data);
      getProducts().then((items) => setRelated(items.filter((item) => item.id !== data?.id).slice(0, 3)));
    });
  }, [id]);

  if (!product) return <p className="mx-auto max-w-6xl px-4 pt-8">Loading product...</p>;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <div className="grid gap-8 md:grid-cols-2">
        <img src={product.image} alt={product.name} className="h-96 w-full rounded-xl object-cover" />
        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-500">{product.category}</p>
          <h1 className="mt-2 text-3xl font-extrabold">{product.name}</h1>
          <p className="mt-3 text-neutral-600">{product.description}</p>
          <p className="mt-4 text-2xl font-semibold">${product.price}</p>
          <div className="mt-4 flex gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`rounded-md border px-3 py-2 text-sm ${selectedSize === size ? "border-black bg-black text-white" : "border-neutral-300"}`}
              >
                {size}
              </button>
            ))}
          </div>
          <button onClick={() => addToCart(product, selectedSize)} className="mt-6 rounded-md bg-black px-5 py-3 text-sm font-semibold text-white">
            Add To Cart
          </button>
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-bold">Related Products</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
