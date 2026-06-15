import useStore from "../store/useStore";

export default function Admin() {
  const token = useStore((state) => state.token);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-8">
      <h1 className="text-3xl font-extrabold">Admin Route</h1>
      <p className="mt-3 text-neutral-600">
        This frontend route is protected by a JWT presence guard.
      </p>
      <p className="mt-4 break-all rounded-lg bg-neutral-100 p-3 text-xs text-neutral-700">
        Token: {token}
      </p>
      <p className="mt-4 text-sm text-neutral-600">
        Use PHP admin dashboard at <code>/backend/admin/index.php?token=YOUR_JWT</code> when deployed.
      </p>
    </div>
  );
}
