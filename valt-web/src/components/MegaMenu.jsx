import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const menuData = {
  Men: ["Running Shoes", "Training", "Tops", "Bottoms"],
  Women: ["Lifestyle", "Performance", "Sports Bras", "Leggings"],
  Kids: ["Sneakers", "School", "Play", "Accessories"],
};

export default function MegaMenu({ section, closeMenu }) {
  const items = menuData[section] || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="absolute left-0 top-full z-30 w-full border-t border-neutral-200 bg-white/95 backdrop-blur"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-8 md:grid-cols-3">
        <div>
          <p className="mb-3 text-xs uppercase tracking-widest text-neutral-500">{section}</p>
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item}>
                <Link
                  to={`/products?category=${section}`}
                  onClick={closeMenu}
                  className="text-sm text-neutral-800 transition hover:text-black"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-neutral-100 p-4">
          <p className="text-xs uppercase tracking-widest text-neutral-500">Featured Drop</p>
          <p className="mt-2 text-lg font-semibold">Engineered For Momentum</p>
          <p className="mt-2 text-sm text-neutral-600">Precision gear designed for speed sessions and daily movement.</p>
        </div>
        <img
          className="h-44 w-full rounded-xl object-cover"
          src="https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=1000&q=80"
          alt="Valt campaign"
          loading="lazy"
        />
      </div>
    </motion.div>
  );
}
