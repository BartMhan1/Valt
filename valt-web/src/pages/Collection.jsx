export default function Collection() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <h1 className="text-3xl font-extrabold">Collections</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-xl bg-neutral-900 p-8 text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-300">Velocity Campaign</p>
          <h2 className="mt-3 text-3xl font-bold">Built To Outpace</h2>
          <p className="mt-3 text-neutral-300">A story-led collection for runners and high-intensity athletes.</p>
        </section>
        <section className="rounded-xl bg-neutral-100 p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Urban Motion</p>
          <h2 className="mt-3 text-3xl font-bold">Everyday Performance</h2>
          <p className="mt-3 text-neutral-600">Minimal silhouettes with comfort and durability for daily movement.</p>
        </section>
      </div>
    </div>
  );
}
