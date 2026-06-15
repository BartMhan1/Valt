export default function Footer() {
  return (
    <footer className="mt-16 bg-black px-4 py-12 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold">VALT</p>
          <p className="mt-2 text-sm text-neutral-300">Performance and lifestyle essentials built for movement.</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase">Support</p>
          <p className="mt-2 text-sm text-neutral-300">Shipping, returns, sizing, and contact.</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase">Newsletter</p>
          <div className="mt-3 flex gap-2">
            <input className="w-full rounded-md border border-neutral-700 bg-black px-3 py-2 text-sm" placeholder="Email address" />
            <button className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-black">Join</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
