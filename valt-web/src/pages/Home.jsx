import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";
import { products } from "../utils/data";

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="grid items-center gap-8 rounded-2xl bg-neutral-100 p-8 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">New Season</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-6xl">Move With Purpose.</h1>
            <p className="mt-4 max-w-md text-neutral-600">Premium footwear and training wear crafted for performance and style.</p>
            <Link to="/products" className="mt-6 inline-block rounded-md bg-black px-6 py-3 text-sm font-semibold text-white">
              Shop Now
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80"
            alt="Hero"
            className="h-80 w-full rounded-xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4">
        <h2 className="text-2xl font-bold">Trending Products</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4">
        <h2 className="text-2xl font-bold">Featured Collections</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {featured.map((product) => (
            <motion.div key={product.id} whileHover={{ y: -2 }} className="rounded-xl border border-neutral-200 p-5">
              <p className="text-xs uppercase tracking-wider text-neutral-500">{product.collection}</p>
              <p className="mt-1 text-lg font-semibold">{product.name}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
