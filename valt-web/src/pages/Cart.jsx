import { Link } from "react-router-dom";
import useStore from "../store/useStore";

export default function Cart() {
  const cart = useStore((state) => state.cart);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <h1 className="text-3xl font-extrabold">Cart</h1>
      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {cart.length === 0 && <p className="text-neutral-600">Your cart is empty.</p>}
          {cart.map((item) => (
            <div key={`${item.id}-${item.size}`} className="flex items-center justify-between rounded-xl border border-neutral-200 p-4">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-neutral-500">Size {item.size}</p>
                <p className="text-sm">${item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} className="rounded bg-neutral-100 px-2 py-1">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="rounded bg-neutral-100 px-2 py-1">+</button>
                <button onClick={() => removeFromCart(item.id, item.size)} className="ml-3 text-sm text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="h-fit rounded-xl border border-neutral-200 p-5">
          <p className="text-sm text-neutral-500">Order Summary</p>
          <p className="mt-2 text-2xl font-bold">${subtotal.toFixed(2)}</p>
          <Link to="/checkout" className="mt-4 block rounded-md bg-black px-4 py-3 text-center text-sm font-semibold text-white">
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
