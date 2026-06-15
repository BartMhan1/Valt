import { create } from "zustand";
import { persist } from "zustand/middleware";

const useStore = create(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      user: null,
      token: null,
      addToCart: (product, size = "M") => {
        const cart = get().cart;
        const existing = cart.find((item) => item.id === product.id && item.size === size);

        if (existing) {
          set({
            cart: cart.map((item) =>
              item.id === product.id && item.size === size
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
          return;
        }

        set({ cart: [...cart, { ...product, quantity: 1, size }] });
      },
      updateQuantity: (id, size, quantity) =>
        set({
          cart: get()
            .cart.map((item) =>
              item.id === id && item.size === size ? { ...item, quantity: Math.max(1, quantity) } : item
            )
            .filter((item) => item.quantity > 0),
        }),
      removeFromCart: (id, size) =>
        set({ cart: get().cart.filter((item) => !(item.id === id && item.size === size)) }),
      toggleWishlist: (productId) => {
        const wishlist = get().wishlist;
        set({
          wishlist: wishlist.includes(productId)
            ? wishlist.filter((id) => id !== productId)
            : [...wishlist, productId],
        });
      },
      setUser: (user) => set({ user }),
      setAuth: ({ user, token }) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
      clearCart: () => set({ cart: [] }),
    }),
    { name: "valt-store" }
  )
);

export default useStore;
