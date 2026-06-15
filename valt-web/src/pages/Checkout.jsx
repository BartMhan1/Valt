import { useState } from "react";
import useStore from "../store/useStore";
import { createOrder } from "../services/api";

const steps = ["Shipping", "Payment", "Review"];

export default function Checkout() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("");
  const cart = useStore((state) => state.cart);
  const clearCart = useStore((state) => state.clearCart);

  const handleSubmit = async () => {
    const result = await createOrder({ items: cart, total: cart.reduce((s, i) => s + i.price * i.quantity, 0) });
    if (result.success) {
      setStatus("Order placed successfully.");
      clearCart();
    } else {
      setStatus("Order failed.");
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-8">
      <h1 className="text-3xl font-extrabold">Checkout</h1>
      <div className="mt-5 flex gap-3">
        {steps.map((item, index) => (
          <div key={item} className={`rounded-full px-4 py-2 text-sm ${index <= step ? "bg-black text-white" : "bg-neutral-100"}`}>
            {item}
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-neutral-200 p-5">
        {step < 2 ? (
          <div>
            <p className="text-sm text-neutral-600">{steps[step]} details step.</p>
            <button onClick={() => setStep((s) => s + 1)} className="mt-4 rounded bg-black px-4 py-2 text-sm font-semibold text-white">
              Continue
            </button>
          </div>
        ) : (
          <div>
            <p className="text-sm text-neutral-600">Review your order and place it.</p>
            <button onClick={handleSubmit} className="mt-4 rounded bg-black px-4 py-2 text-sm font-semibold text-white">
              Place Order
            </button>
          </div>
        )}
        {status && <p className="mt-4 text-sm">{status}</p>}
      </div>
    </div>
  );
}
