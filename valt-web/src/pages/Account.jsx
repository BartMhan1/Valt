import useStore from "../store/useStore";

export default function Account() {
  const user = useStore((state) => state.user);
  const wishlist = useStore((state) => state.wishlist);
  const logout = useStore((state) => state.logout);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-8">
      <h1 className="text-3xl font-extrabold">Account</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 p-5">
          <p className="text-sm text-neutral-500">Profile</p>
          <p className="mt-2 font-semibold">{user?.name || "Guest User"}</p>
          <p className="text-sm text-neutral-600">{user?.email || "Sign in to access your orders and saved items."}</p>
          <button onClick={logout} className="mt-4 rounded bg-black px-3 py-2 text-sm font-semibold text-white">
            Logout
          </button>
        </div>
        <div className="rounded-xl border border-neutral-200 p-5">
          <p className="text-sm text-neutral-500">Wishlist</p>
          <p className="mt-2 text-2xl font-bold">{wishlist.length}</p>
          <p className="text-sm text-neutral-600">Saved products.</p>
        </div>
      </div>
    </div>
  );
}
