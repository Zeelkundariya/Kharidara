"use client";

export default function ProductsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
      <h2 className="text-xl font-bold text-red-900">
        Unable to load products
      </h2>
      <p className="mt-2 text-sm text-red-700">
        {error.message || "Something went wrong while connecting to the server."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-5 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
      >
        Try Again
      </button>
    </div>
  );
}
