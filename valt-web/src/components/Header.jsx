import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import MegaMenu from "./MegaMenu";
import useStore from "../store/useStore";

const navItems = ["Men", "Women", "Kids", "Collections", "Sale"];

export default function Header() {
  const [openMenu, setOpenMenu] = useState("");
  const cart = useStore((state) => state.cart);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">
          VALT
        </Link>

        <nav className="hidden gap-6 md:flex">
          {navItems.map((item) => (
            <div
              key={item}
              className="relative"
              onMouseEnter={() => setOpenMenu(item)}
              onMouseLeave={() => setOpenMenu("")}
            >
              <NavLink to={item === "Collections" ? "/collections" : "/products"} className="text-sm font-medium">
                {item}
              </NavLink>
              {["Men", "Women", "Kids"].includes(item) && openMenu === item && (
                <MegaMenu section={item} closeMenu={() => setOpenMenu("")} />
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-sm">
          <Link to="/search">Search</Link>
          <Link to="/account">Account</Link>
          <Link to="/cart">Cart ({cartCount})</Link>
        </div>
      </div>
    </header>
  );
}
